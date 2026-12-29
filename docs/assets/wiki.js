const one = selector => document.querySelector(selector);
const header = one('header');
function syncHeader() {
  header.classList.toggle('scrolled', window.scrollY > 55);
}
syncHeader();
window.addEventListener('scroll',syncHeader,{passive:true});
const picker = one('#minecraft');
const gameFilter = one('#game-filter');
const preference='renasca.minecraft';
function savedVersion() {
  try { return localStorage.getItem(preference); } catch { return null; }
}
function remember(value) {
  try {
    if(value) localStorage.setItem(preference,value);
    else localStorage.removeItem(preference);
  } catch { /* Explicit version links still work with storage disabled. */ }
}
const inGame = (href,game) => {
  const target = new URL(href,location.href);
  if (game) target.searchParams.set('mc',game);
  else target.searchParams.delete('mc');
  return target.href;
};
let game = '';
function showGuides(value) {
  game=value;
  gameFilter.value=game;
  for(const link of document.querySelectorAll('.guide-link')){
    const choices=JSON.parse(link.dataset.choices);
    const choice=choices[game];
    link.parentElement.hidden=Boolean(game && !choice);
    link.href=inGame((choice || Object.values(choices)[0])[1],game);
    link.querySelector('small').textContent=choice?.[0] || '';
  }
}
function showGuide(option,manual) {
  const {target,version,cf,mr,jar,previous,cfPrevious}=option.dataset;
  if(target!==location.pathname) {
    const href=new URL(target,location.href);
    // Preserve search filters and item anchors when switching editions.
    href.search=location.search;
    href.searchParams.set('mc',option.value);
    href.hash=location.hash;
    if(manual) location.assign(href);
    else location.replace(href);
    return;
  }
  picker.value=option.value;
  one('.release').textContent=version;
  // An edition may be published for only one game or storefront so far.
  const links=one('.downloads');
  if(!links) return;
  links.hidden=!jar;
  for(const [key,href] of Object.entries({jar,cf,mr})){
    const link=links.querySelector('.'+key);
    if(!link) continue;
    link.hidden=!href;
    if(href) link.href=href;
    else link.removeAttribute('href');
  }
  if(jar){
    const download=links.querySelector('.jar');
    download.title='Download '+(previous || version)+' for Minecraft '+option.value;
    download.lastChild.textContent=' Download '+(previous || '.jar');
    const curse=links.querySelector('.cf');
    if(curse) curse.firstChild.textContent='CurseForge '+(cfPrevious ? cfPrevious+' ' : '');
  }
}
function updateLinks() {
  for(const anchor of document.querySelectorAll('a[href]')){
    if(anchor.origin!==location.origin || !anchor.pathname.startsWith('/wiki/') || anchor.closest('.guide-link'))continue;
    anchor.href=inGame(anchor.href,game);
  }
}
function applyVersion(){
  const explicit=new URL(location.href).searchParams.get('mc');
  const saved=savedVersion();
  const requested=explicit || saved;
  const archive=location.pathname.includes('/v/');
  if(gameFilter){
    showGuides([...gameFilter.options].some(o=>o.value===requested) ? requested : '');
  } else if(picker){
    const options=[...picker.options];
    const preferred=options.find(o=>o.value===requested);
    const selected=preferred && (!archive || explicit || preferred.dataset.target===location.pathname) ?
      preferred : options.find(o=>o.defaultSelected);
    game=(requested || archive) ? selected.value : '';
    showGuide(selected,false);
  } else {
    game=requested && one('.editions')?.dataset.games.includes(requested) ? requested : '';
  }
  updateLinks();
}
function chooseVersion(event){
  game=event.target.value;
  remember(game);
  if(picker)showGuide(picker.selectedOptions[0],true);
  else showGuides(game);
  history.replaceState(null,'',inGame(location.href,game));
  updateLinks();
}
picker?.addEventListener('change',chooseVersion);
gameFilter?.addEventListener('change',chooseVersion);
applyVersion();
window.addEventListener('pageshow',applyVersion);
const nav = one('.show-nav');
nav?.addEventListener('click', () => {
  nav.setAttribute('aria-expanded', String(nav.getAttribute('aria-expanded') !== 'true'));
});
const normalize = text => text.toLowerCase().replace(/['’]/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const dialog = one('dialog');
const query = one('.query input');
const results = one('.results');
let index;
function message(text) {
  const el = document.createElement('p');
  el.textContent = text;
  results.replaceChildren(el);
}
function renderResults() {
  if (!index) return;
  const term = normalize(query.value.trim());
  const words = term.split(/\s+/).filter(Boolean);
  const hits = [];
  for (const record of index) {
    if (game ? !record.games.includes(game) : !record.latest) continue;
    if (!term && record.group !== record.title) continue;
    const title = normalize(record.title);
    if (!words.every(word => record.key.includes(word))) continue;
    const score = title === term ? 4 : title.startsWith(term) ? 3 : title.includes(term) ? 2
      : words.every(word => normalize(record.group+' '+record.title).includes(word)) ? 1 : 0;
    hits.push({record,score});
  }
  results.replaceChildren();
  if (!hits.length) return message('No match. Try a mod, item or effect.');
  for(const {record} of hits.sort((a,b)=>b.score-a.score).slice(0,14)){
    const link = document.createElement('a');
    const img = document.createElement('img');
    const copy = document.createElement('span');
    const note = document.createElement('small');
    link.href = inGame(record.href,game);
    img.src = record.icon;
    img.alt = '';
    copy.textContent = record.title;
    note.textContent = record.group === record.title ? 'Mod guide' : record.group;
    copy.append(note);
    link.append(img,copy);
    link.addEventListener('click',()=>dialog.close());
    results.append(link);
  }
  results.scrollTop=0;
}
async function openSearch() {
  dialog.showModal();
  query.value='';
  query.focus();
  if(!index) {
    message('Loading guides…');
    try{
      const response = await fetch('/wiki/search.json');
      if(!response.ok) throw Error('Search unavailable');
      index = (await response.json()).map(record=>({
        ...record, key:normalize(record.title+' '+record.group+' '+record.text)
      }));
    }catch{
      return message('Search could not load. Close this window to browse the guides.');
    }
  }
  renderResults();
}
one('.search').addEventListener('click', openSearch);
one('.query button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog) dialog.close()});
query.addEventListener('input',renderResults);
document.addEventListener('keydown',e=>{
  if(dialog.open) {
    const links=[...results.querySelectorAll('a')];
    if(e.key==='Enter' && document.activeElement===query) {
      e.preventDefault();
      links[0]?.click();
    }
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      const next=links.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);
      (links[next] || query).focus();
    }
  } else if(e.key==='/' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.matches('input,textarea,select')){
    e.preventDefault();
    openSearch();
  }
});
if(one('.catalog')){
  const pieces=[...document.querySelectorAll('.piece')];
  const filter=one('.filters input[type=search]');
  const collection=one('#collection');
  const selected=new URL(location.href).searchParams.get('collection');
  if (selected==='afflicta'||selected==='base') collection.value=selected;
  const kind=one('#kind');
  const penalties=one('#penalties');
  penalties.checked=new URL(location.href).searchParams.get('penalties')==='1';
  const count=one('output');
  function update(){
    let n=0;
    const words = normalize(filter.value).trim().split(/\s+/);
    for (const piece of pieces){
      const text = normalize(piece.querySelector('h3').textContent+' '+piece.querySelector('p').textContent+' '+piece.dataset.collection);
      piece.hidden = (collection.value && collection.value!==piece.dataset.collection) ||
          (kind.value && kind.value!==piece.dataset.type) ||
          (penalties.checked && !piece.hasAttribute('data-penalty')) || words.some(word=>!text.includes(word));
      if(!piece.hidden) n++;
    }
    const url=new URL(location.href);
    if(collection.value) url.searchParams.set('collection',collection.value);
    else url.searchParams.delete('collection');
    if(penalties.checked) url.searchParams.set('penalties','1');
    else url.searchParams.delete('penalties');
    if(url.href!==location.href) history.replaceState(null,'',url);
    count.textContent = n ? n+(n===1?' item':' items') : 'No matching items';
  }
  function reset(){
    filter.value=kind.value=collection.value='';
    penalties.checked=false;
    update();
  }
  function reveal(){
    const target = document.getElementById(location.hash.slice(1));
    if(target?.classList.contains('piece')){
      if(target.hidden) reset();
      target.scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange',reveal);
  for(const field of [filter,kind,penalties,collection]) field.addEventListener('input',update);
  one('.count button').addEventListener('click',()=>{reset();filter.focus()});
  update();
  reveal();
}

if (one('.gear-slots')) {
  let active, tapped;
  function positionTip() {
    if (!active) return;
    const tip = active.querySelector('.gear-tip');
    const box = active.getBoundingClientRect();
    const left = box.left + (box.width - tip.offsetWidth) / 2;
    const above = box.top - tip.offsetHeight - 12;
    tip.style.left = Math.min(innerWidth - tip.offsetWidth - 16, Math.max(16, left))+'px';
    tip.style.top = (above >= header.offsetHeight + 10 ? above : box.bottom + 12)+'px';
  }
  // The pixel font can finish loading after the first hover and change line breaks.
  const tipSize = new ResizeObserver(positionTip);
  function hideTip() {
    tipSize.disconnect();
    if (active) active.querySelector('.gear-tip').hidden = true;
    active = tapped = null;
  }
  function showTip(slot) {
    if (active !== slot) hideTip();
    active = slot;
    const tip = slot.querySelector('.gear-tip');
    tip.hidden = false;
    tipSize.observe(tip);
    positionTip();
  }
  for (const slot of document.querySelectorAll('.gear-slot')) {
    slot.addEventListener('pointerenter',event=>{
      if(event.pointerType!=='touch') showTip(slot);
    });
    slot.addEventListener('pointerleave',event=>{
      if(event.pointerType!=='touch' && active===slot && !slot.matches(':focus-visible')) hideTip();
    });
    slot.addEventListener('focus',()=>showTip(slot));
    slot.addEventListener('blur',()=>{if(active===slot)hideTip()});
    // First tap reads the item. A second tap follows its catalog link.
    slot.addEventListener('click',event=>{
      if(event.pointerType==='touch' && tapped!==slot){
        event.preventDefault();
        showTip(slot);
        tapped=slot;
      }
    });
  }
  document.addEventListener('pointerdown',e=>{if(active && !active.contains(e.target))hideTip()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});
  window.addEventListener('resize',positionTip);
  window.addEventListener('scroll',positionTip,{passive:true});
}
