import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import GithubSlugger from 'github-slugger';
import {navigation} from './sections.mjs';
import {createHash} from 'node:crypto';

const read = file => fs.readFileSync(file, 'utf8');
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  if(file.endsWith('.html')) {
    text=text.replace(/<a\b[^>]*\bhref="https?:\/\/[^"]+"[^>]*>/g,tag=>{
      const href=tag.match(/href="([^"]+)"/)[1];
      if(new URL(href).origin==='https://renasca-studios.github.io') return tag;
      return tag.slice(0,-1)+' target="_blank" rel="noopener noreferrer">';
    });
  }
  fs.writeFileSync(file, text);
};
const md = new MarkdownIt({html: false, linkify: false});
const esc = md.utils.escapeHtml;
const base = '/wiki/';
const guides = [
  ['regalia', 'Regalia', 'Ring and amulet effects, loot locations and example builds.', ['Jewelry','Builds','Locations']],
  ['ascendant-armory', 'Ascendant Armory', 'How to add traits at an anvil and earn stars by using your gear.', ['Traits','Cores','Anvil-Mechanics','Practice','Trait-Synergies','Loot-Distribution','Tiers','Advancements']],
  ['afflicta', 'Afflicta', 'How to trigger chain lightning, lift a curse and brew potions.', ['Combat','Brewing','Mob-Attacks','Configuration','Developers']],
  ['player-combat-evolved', 'Player Combat Evolved', 'Weapon attacks, dodging and how armor weight affects stamina.', []],
  ['heartsight', 'Heartsight', 'How to read health bars and absorption on mobs and players.', []],
  ['warband', 'Warband', 'How mobs track you, call for help and break through defenses.', ['Squad-System','Siege-and-Repairs','Difficulty','Universal-Behaviors','Illager-War','Multiplayer']],
  ['dreambound', 'Dreambound', 'What you keep after death when you save at a bed or respawn anchor.', ['How-It-Works','Rules-and-Edge-Cases','Multiplayer']],
  ['tamekind', 'Tamekind', 'How animals react to danger and how to earn their trust.', ['How-It-Works','Datapack-Tags','Mod-Compatibility']],
  ['culltag', 'CullTag', 'When walls hide name tags and how to set the viewing distance.', ['How-It-Works','Configuration','Commands']]
].map(([id,title,summary,order]) => {
  const info = {id,title,summary,order};
  info.icon = id === 'player-combat-evolved' ? 'renasca.svg' : id + (['regalia','tamekind','afflicta','heartsight'].includes(id) ? '.png' : '.webp');
  info.download = id === 'tamekind' ? 'https://www.curseforge.com/minecraft/mc-mods/tamekind'
    : 'https://modrinth.com/mod/' + (id === 'regalia' ? 'regalia-jewelry' : id);
  return info;
});
const labels = {
  'Anvil-Mechanics':'Anvil & grindstone', 'Cores':'Core recipes', 'Practice':'Stars & practice',
  'Jewelry':'Rings & amulets', 'Builds':'Example builds', 'Locations':'Loot & trades',
  'Tiers':'Older gear', 'Trait-Synergies':'Ascendant effects', 'Datapack-Tags':'Data pack tags',
  'Illager-War':'Illager war', 'Home':'Getting started', 'How-It-Works':'How it works',
  'Rules-and-Edge-Cases':'Death rules', 'Mod-Compatibility':'Mod compatibility',
  'Universal-Behaviors':'Detection & alerts', 'Squad-System':'Squad tactics'
};
const releases = JSON.parse(read('releases.json'));
const downloads = JSON.parse(read('downloads.json'));
const revision = name=>createHash('sha256').update(read('static/'+name)).digest('hex').slice(0,10);
const cssVersion = revision('wiki.css'), scriptVersion = revision('wiki.js');
const label = (key,g) => g?.version==='1.5.1' && g.id==='ascendant-armory' &&
  ({'Anvil-Mechanics':'Anvil & salvage','Trait-Synergies':'Trait synergies','Tiers':'Tiers'})[key] ||
  labels[key] || key.replaceAll('-', ' ').replace(/ [A-Z]/g,m=>m.toLowerCase());
const url = (g,key='Home') => (g.root || base + g.id + '/') + (key === 'Home' ? '' : key.toLowerCase() + '/');
const icons = {
  arrow:'M4 12h16m-7-7 7 7-7 7',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  external:'M14 4h6v6m0-6L10 14m0-9H5v14h14v-5',
  menu:'M4 6h16M4 12h16M4 18h16',
  close:'m6 6 12 12m0-12L6 18',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const art = (g) => `<img class="mod-icon" src="${base}assets/${g.icon}" alt="">`;
const searchButton = `<button type="button" class="search" aria-label="Search the wiki" aria-haspopup="dialog" aria-keyshortcuts="/">${icon('search')}<span>Search guides and items</span><kbd>/</kbd></button>`;
const homeHeader = `<header><nav class="top" aria-label="Main">
  <a href="https://renasca-studios.github.io/">Studio</a>
  <a href="${base}" aria-label="Renasca Wiki home"><img width="52" height="52" alt="" src="${base}assets/renasca.svg"></a>
  <a class="discord" href="https://discord.gg/rJez3V6mTR">Discord ${icon('external')}</a>
</nav></header>`;
const header = `<header><div class="top">
  <a class="brand" href="${base}"><img width="34" height="34" alt="" src="${base}assets/renasca.svg">Renasca <span>Wiki</span></a>
  ${searchButton}
  <nav aria-label="Community"><a href="https://discord.gg/rJez3V6mTR">Discord ${icon('external')}</a><a href="https://github.com/Renasca-Studios/wiki">GitHub ${icon('external')}</a></nav>
</div></header>`;
const search = `<dialog aria-label="Search guides and items"><div class="query">${icon('search')}<input type="search" placeholder="Search guides and items" autocomplete="off" aria-label="Search" autofocus><button aria-label="Close search">${icon('close')}</button></div><div class="results"></div></dialog>`;
function layout(title, description, body, home=false) {
  // A public guide can span several game versions while a server preview only runs on one.
  const previews = new Set([...body.matchAll(/data-preview-mc="([\d.]+)"/g)].map(match=>match[1]));
  const styles = [...previews].map(game=>`main:not(:has(#minecraft option[value="${game}"]:checked)) [data-preview-mc="${game}"]{display:none}`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)} | Renasca Wiki</title><meta name="description" content="${esc(description)}">
    <link rel="icon" href="${base}assets/renasca.svg"><link rel="stylesheet" href="${base}assets/wiki.css?v=${cssVersion}">${styles ? '<style>'+styles+'</style>' : ''}
    <script defer src="${base}assets/wiki.js?v=${scriptVersion}"></script>
    </head><body${home ? ' class="landing"' : ''}><a class="skip" href="#content">Skip to content</a>${home ? homeHeader : header}${search}${body}
    <footer><span>Renasca Studios</span><a href="https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0">Modpack license ${icon('external')}</a></footer></body></html>`;
}
const index = [];
const entries = JSON.parse(read('items.json'));
function jewelryRows(text) {
  return text.split('\n').filter(line=>line.startsWith('| **')).map(line=>{
    const [,raw,desc,time] = line.split('|').map(s=>s.trim());
    return {name:raw.replaceAll('**',''),desc,time};
  });
}
function catalog(text) {
  const byName = new Map(entries.map(x=>[x.name,x]));
  const locations = new Map(read('guides/regalia/Locations.md').split('\n').map(line=>line.split('|').slice(1,3).map(s=>s.trim())));
  let count = 0;
  const rows = [];
  for(const {name,desc,time} of jewelryRows(text)) {
    const {image,tag,requires,penalty=false} = byName.get(name);
    if (!byName.delete(name)) throw Error('Duplicate item '+name);
    const collection = requires ? requires.toLowerCase() : 'base';
    const requirement = requires ? 'Requires '+requires : '';
    const type = name.endsWith(' Ring') ? 'Ring' : 'Amulet';
    if (penalty !== desc.includes('**')) throw Error('Jewelry penalty mismatch: '+name);
    const id = image.slice(0,-4).replaceAll('_','-');
    const img = base+'assets/jewelry/'+image;
    if (!locations.has(name)) throw Error('Missing source for '+name);
    index.push({title:name, group:'Regalia', text:[desc.replaceAll('**',''),requirement].filter(Boolean).join(' '), icon:img, href:base+'regalia/jewelry/#'+id, games:Object.keys(releases.regalia[0][1]),latest:true});
    rows.push(`<li class="piece" id="${id}" data-type="${type}"${penalty?' data-penalty':''} data-collection="${esc(collection)}">
      <img src="${img}" alt="" width="48" height="48" loading="lazy">
      <div><h3><a href="#${id}">${esc(name)}</a></h3><p>${md.renderInline(desc)}</p>
      <div class="meta">${requires?`<strong>${esc(requirement)}</strong>`:''}<span>${esc(tag)}</span>${time==='-'?'':`<span>Cooldown ${esc(time)}</span>`}</div>
      <details><summary>Where to find it</summary>${esc(locations.get(name))}</details></div></li>`);
    count++;
  }
  if(byName.size || count!==entries.length) throw Error('Incomplete catalog: '+[...byName.keys()].join(', '));
  return `<h1>Rings &amp; amulets</h1><p>Wear up to three different rings and one amulet. Open a location only when you want a hint.</p>
    <div class="filters"><input aria-label="Filter by name or effect" type="search" placeholder="Find a name or effect">
    <select aria-label="Collection" id="collection"><option value="">All collections</option><option value="base">Regalia only</option><option value="afflicta">Requires Afflicta</option></select>
    <select aria-label="Jewelry type" id="kind"><option value="">All jewelry</option><option value="Ring">Rings</option><option value="Amulet">Amulets</option></select>
    <label><input type="checkbox" id="penalties"> Penalties</label></div>
    <div class="count"><output aria-live="polite">${count} items</output><button type="button">Reset filters</button></div><ul class="catalog">${rows.join('')}</ul>`;
}

// Keep the GitHub wiki's plain text and sprites usable without JavaScript.
// On the site, each illustrated section becomes a row of four equipment slots.
function exampleBuilds(g,tokens) {
  const art = new Map(entries.map(item=>[item.name,item]));
  const jewelry = new Map(jewelryRows(read(g.sources.get('Jewelry'))).map(item=>[item.name,item]));
  const starts = tokens.flatMap((t,i)=>t.type==='heading_open'?[i]:[]);
  return starts.map((start,i)=>{
    const section=tokens.slice(start,starts[i+1]);
    const pieces=section.flatMap(t=>t.children?.filter(c=>c.type==='image')||[]);
    if(!pieces.length) return md.renderer.render(section,md.options,{});
    const name=section[1].content;
    const tag=section[0].tag;
    const id=section[0].attrGet('id');
    const phrase=section.find(t=>t.type==='inline' && t!==section[1]);
    if(pieces.length!==4 || new Set(pieces.map(p=>p.content)).size!==4)
      throw Error('Expected four different items for '+name);
    const slots=pieces.map((piece,n)=>{
      const item=art.get(piece.content);
      const type=n?'Ring':'Amulet';
      if(!item?.name.endsWith(' '+type) || !piece.attrGet('src').endsWith('/'+item.image))
        throw Error('Wrong '+type+' or sprite for '+name+': '+piece.content);
      const {desc,time}=jewelry.get(item.name);
      const href=url(g,'Jewelry')+'#'+item.image.slice(0,-4).replaceAll('_','-');
      const tip='tooltip-'+id+'-'+n;
      return `<a class="gear-slot" href="${esc(href)}" aria-label="${esc(item.name)}" aria-describedby="${tip}">
        <img src="${base}assets/jewelry/${item.image}" width="48" height="48" alt="">
        <span id="${tip}" class="gear-tip" role="tooltip" hidden>
          <b>${esc(item.name)}</b><span>${md.renderInline(desc)}</span>${time==='-'?'':'<span class="recharge">Cooldown '+esc(time)+'</span>'}
        </span></a>`;
    }).join('');
    const addon=pieces.some(p=>art.get(p.content).requires);
    return `<section class="gear-build" id="${id}">
      <div class="gear-copy"><${tag}>${esc(name)}</${tag}>${addon?'<small>Requires Afflicta</small>':''}
        <p>${md.renderInline(phrase.content)}</p></div>
      <div role="group" class="gear-slots" aria-label="${esc(name)}">${slots}</div></section>`;
  }).join('\n');
}

function render(g, file, raw) {
  const slugs = new GithubSlugger();
  const tokens = md.parse(raw,{});
  const previews = [];
  for (let i=0;i<tokens.length;i++){
    if(tokens[i].type==='blockquote_open'){
      const preview=/^\*\*Private preview for Minecraft ([\d.]+) /.exec(tokens[i+2]?.content || '');
      if(preview){
        if(!g.games.includes(preview[1]))throw Error('Unknown preview game in '+g.id+'/'+file);
        tokens[i].attrSet('data-preview-mc',preview[1]);
        const [from,to] = tokens[i].map;
        previews.push({game:preview[1],from,to});
      }
    }
    if(tokens[i].type==='heading_open') tokens[i].attrSet('id',slugs.slug(tokens[i+1].content.replace(/[*`]/g,'')));
    for (const t of tokens[i].children || []) {
      if (t.type==='link_open'){
        const link=t.attrGet('href');
        if(!link || /^(#|https?:|mailto:|\/)/.test(link))continue;
        const [target,hash] = link.split('#');
        if (/^(images|assets)\//.test(target)) {
          t.attrSet('href',url(g)+link);
          continue;
        }
        t.attrSet('href',url(g,target.replace(/^\.\//,'').replace(/\.md$/i,''))+(hash?'#'+hash:''));
      }
      if(t.type==='image'){
        const src=t.attrGet('src');
        if(!src.startsWith('https://'))t.attrSet('src',url(g)+src.replace(/^\.\//,''));
        if (g.id==='afflicta' && src.endsWith('.png')) {
          t.attrSet('width','24');
          t.attrSet('height','24');
          t.attrSet('style','image-rendering:pixelated;display:inline-block;vertical-align:middle;margin:0 4px 0 0;border-radius:0');
        }
        t.attrSet('loading','lazy');
      }
    }
  }
  const title = file==='Home' ? g.title : label(file,g);
  // Search only the paragraphs visible for the selected game. All versions opens the default guide.
  const byText = new Map();
  const lines = raw.split('\n');
  for (const game of g.games) {
    const visible = previews.length ? lines.filter((_,line)=>!previews.some(p=>
      p.game!==game && line>=p.from && line<p.to)).join('\n') : raw;
    if (!byText.has(visible)) byText.set(visible,[]);
    byText.get(visible).push(game);
  }
  for (const [visible,games] of byText) {
    const text = file==='Locations' ? 'Loot and trades. Contains spoilers.' : visible.replace(/!\[.*?\]\(.*?\)|https?:\/\/\S+|[|`*#]/g,' ').replace(/\s+/g,' ').trim();
    index.push({title,group:g.title,text,icon:base+'assets/'+g.icon,href:url(g,file),games,latest:g.latest && games.includes(g.games[0])});
  }
  if(file==='Jewelry')return catalog(raw);
  if(g.id==='regalia' && file==='Builds')return exampleBuilds(g,tokens);
  return md.renderer.render(tokens,md.options,{});
}

fs.mkdirSync('docs',{recursive:true});
write('docs/.nojekyll','');
write('docs/lifelines/index.html', '<!doctype html><meta charset="utf-8"><title>Heartsight</title>' +
  '<meta http-equiv="refresh" content="0;url=../heartsight/">' +
  '<script>location.replace("../heartsight/"+location.search+location.hash)</script>' +
  '<a href="../heartsight/">Read the Heartsight guide</a>');
fs.cpSync('static','docs/assets',{recursive:true});
const font = 'node_modules/@fontsource-variable/pixelify-sans/';
fs.copyFileSync(font+'files/pixelify-sans-latin-wght-normal.woff2','docs/assets/pixelify.woff2');
fs.copyFileSync(font+'LICENSE','docs/assets/pixelify-LICENSE.txt');
function editions(guide) {
  const root='guides/'+guide.id;
  return releases[guide.id].map(([version,downloads,shared],i) => {
    const parts = shared ? [root+'/versions/'+shared] : [];
    parts.push(i===0 ? root : root+'/versions/'+version);
    const sources = new Map();
    const dest = url(guide)+(i===0 ? '' : 'v/'+version+'/');
    for(const dir of parts) {
      for(const name of fs.readdirSync(dir)) {
        if(name.endsWith('.md') && !name.startsWith('_')) sources.set(name.slice(0,-3), dir+'/'+name);
      }
      for(const sub of ['images','assets']) {
        if(fs.existsSync(dir+'/'+sub)) fs.cpSync(dir+'/'+sub,'docs/'+dest.slice(base.length)+sub,{recursive:true});
      }
    }
    if(!sources.has('Home'))throw Error('Missing overview '+dest);
    const order = ['Home', ...guide.order];
    const files = [...order.filter(f=>sources.has(f)), ...[...sources.keys()].filter(f=>!order.includes(f)).sort()];
    return {...guide,root:dest,version,downloads,games:Object.keys(downloads),latest:i===0,sources,files};
  });
}

function versionPicker(g,all,file) {
  const choices = all.flatMap(edition=>edition.games.map(game=>{
    const id = edition.downloads[game];
    const item = downloads[id];
    const cf = id ? 'https://www.curseforge.com/minecraft/mc-mods/'+g.id+(item.curseforge ? '/files/'+item.curseforge : '/files/all') : '';
    const mr = id && id!==String(item.curseforge) ? g.download+'/version/'+id : '';
    const target = url(edition,edition.sources.has(file)?file:'Home');
    return {game,version:edition.version,cf,mr,jar:item?.jar||'',target,selected:game===g.games[0]};
  }));
  const current=choices.find(c=>c.selected);
  const options = choices.map(c=>`<option value="${c.game}" data-target="${c.target}" data-cf="${c.cf}" data-mr="${c.mr}" data-jar="${c.jar}" data-version="${c.version}"${c.selected?' selected':''}>${c.game}</option>`);
  const control=choices.length===1 ? `<strong>${current.game}</strong>` :
    `<select aria-label="Minecraft version" id="minecraft">${options.join('')}</select>`;
  const platform=(id,label)=>current[id] ? `<a class="${id}" href="${current[id]}">${label} ${icon('external')}</a>` : '';
  const links=current.jar ? `<div class="downloads">
    <a class="jar" href="${current.jar}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg> Download ${esc(downloads[g.downloads[current.game]]?.previous || ".jar")}</a>
    <div>${platform('mr','Modrinth')}${platform('cf','CurseForge')}</div></div>` : '';
  return `<div class="editions" data-games="${g.games.join(',')}"><label>Minecraft ${control}</label><span class="release">${g.version}</span>${links}</div>`;
}

for(const guide of guides) {
  const all=editions(guide);
  for(const g of all) {
    for(const file of g.files) {
      const page=render(g,file,read(g.sources.get(file)));
      const links=navigation(g,file,f=>`<a ${f===file?'aria-current="page"':''} href="${url(g,f)}">${esc(label(f,g))}</a>`);
      const side=`<aside><a class="back" href="${base}">← All mods</a><div class="guide-name">${art(g)}<a href="${url(g)}">${g.title}</a></div>
        ${versionPicker(g,all,file)}
        <button type="button" class="show-nav" aria-expanded="false" aria-controls="sections">${icon('menu')} Guide pages</button>
        <nav id="sections" aria-label="${g.title} guide">${links}</nav></aside>`;
      const title=(file==='Home'?g.title:label(file,g)+' | '+g.title)+(g.latest?'':' '+g.version);
      const inner=`<main class="guide" id="content">${side}<article>${page}</article></main>`;
      write('docs/'+url(g,file).slice(base.length)+'index.html',layout(title,g.latest?g.summary:`${g.title} ${g.version} for Minecraft ${g.games.join(', ')}`,inner));
    }
  }
}
const games=new Set();
const guideList=[...guides].sort((a,b)=>a.title.localeCompare(b.title,"en")).map(g=>{
  const choices={};
  releases[g.id].forEach(([version,downloads],i)=>{
    for(const game of Object.keys(downloads)){
      games.add(game);
      choices[game]=[version,url(g)+(i?'v/'+version+'/':'')];
    }
  });
  return `<li><a class="guide-link" href="${url(g)}" data-choices="${esc(JSON.stringify(choices))}">
    <span class="guide-title">${g.title}<small></small></span><span>${esc(g.summary)}</span>${icon('arrow')}
  </a></li>`;
}).join('');
const gameOptions=[...games].sort((a,b)=>b.localeCompare(a,'en',{numeric:true})).map(v=>`<option>${v}</option>`).join('');
const home=`<main class="home" id="content">
  <section class="hero">
    <img src="${base}assets/market.webp" alt="" fetchpriority="high">
    <h1>Renasca Wiki</h1>
    ${searchButton}
  </section>
  <section class="directory" aria-labelledby="guides">
    <div class="filter-games">
      <h2 id="guides">Mod guides</h2>
      <label>Minecraft <select id="game-filter"><option value="">All versions</option>${gameOptions}</select></label>
    </div>
    <ul>${guideList}</ul>
  </section>
</main>`;
write('docs/index.html',layout('Minecraft mod guides','Guides, recipes and builds for Minecraft mods from Renasca Studios.',home,true));
write('docs/search.json',JSON.stringify(index));
console.log(guides.length+' mods, '+index.length+' search results');
