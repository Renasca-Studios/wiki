const one = selector => document.querySelector(selector);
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
    link.href = record.href;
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
  const filter=one('.filters input');
  const kind=one('#kind');
  const tag=one('#tag');
  const count=one('output');
  function update(){
    let n=0;
    const words = normalize(filter.value).trim().split(/\s+/);
    for (const piece of pieces){
      const text = normalize(piece.querySelector('h3').textContent+' '+piece.querySelector('p').textContent);
      piece.hidden = (kind.value && kind.value!==piece.dataset.type) ||
          (tag.value && tag.value!==piece.dataset.tag) || words.some(word=>!text.includes(word));
      if(!piece.hidden) n++;
    }
    count.textContent = n ? n+(n===1?' item':' items') : 'No matching items';
  }
  function reset(){
    filter.value=kind.value=tag.value='';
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
  for(const field of [filter,kind,tag]) field.addEventListener('input',update);
  one('.count button').addEventListener('click',()=>{reset();filter.focus()});
  update();
  reveal();
}
