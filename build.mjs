import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import GithubSlugger from 'github-slugger';

const read = file => fs.readFileSync(file, 'utf8');
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, text);
};
const md = new MarkdownIt({html: false, linkify: false});
const esc = md.utils.escapeHtml;
const base = '/wiki/';
const guides = [
  ['regalia', 'Regalia', 'Mix rings and amulets for your next trip, from a mining run to a raid.', ['Jewelry','Builds','Locations']],
  ['ascendant-armory', 'Ascendant Armory', 'Choose traits at the anvil and earn stars by using your gear.', ['Traits','Cores','Anvil-Mechanics','Practice','Trait-Synergies','Loot-Distribution','Tiers','Advancements']],
  ['warband', 'Warband', 'Learn how mobs track you, call for help and break through defenses.', ['Squad-System','Siege-and-Repairs','Difficulty','Universal-Behaviors','Illager-War','Multiplayer']],
  ['dreambound', 'Dreambound', 'See what sleeping saves and what drops when you die.', ['How-It-Works','Rules-and-Edge-Cases','Multiplayer']],
  ['tamekind', 'Tamekind', 'Read herd behavior, approach animals and build trust.', ['How-It-Works','Datapack-Tags','Mod-Compatibility']],
  ['culltag', 'CullTag', 'Find out when walls hide a name tag and how to set up your server.', ['How-It-Works','Configuration','Commands']]
].map(([id,title,summary,order]) => {
  const info = {id,title,summary,order};
  info.icon = id + (['regalia','tamekind'].includes(id) ? '.png' : '.webp');
  info.download = id === 'tamekind' ? 'https://www.curseforge.com/minecraft/mc-mods/tamekind'
    : 'https://modrinth.com/mod/' + (id === 'regalia' ? 'regalia-jewelry' : id);
  return info;
});
const labels = {
  'Anvil-Mechanics':'Anvil & salvage', 'Cores':'Core recipes', 'Practice':'Stars & practice',
  'Jewelry':'Rings & amulets', 'Builds':'Example builds', 'Locations':'Loot & trades',
  'Tiers':'Older gear', 'Trait-Synergies':'Ascendant effects', 'Datapack-Tags':'Data pack tags',
  'Illager-War':'Illager war', 'Home':'Getting started', 'How-It-Works':'How it works',
  'Rules-and-Edge-Cases':'Death rules', 'Mod-Compatibility':'Mod compatibility',
  'Universal-Behaviors':'Detection & alerts', 'Squad-System':'Squad tactics'
};
const label = key => labels[key] || key.replaceAll('-', ' ').replace(/ [A-Z]/g,m=>m.toLowerCase());
const url = (g,key='Home') => base + g.id + '/' + (key === 'Home' ? '' : key.toLowerCase() + '/');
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
const header = `<header><div class="top">
  <a class="brand" href="${base}"><img width="34" height="34" alt="" src="${base}assets/renasca.webp">Renasca <span>Wiki</span></a>
  <button type="button" class="search" aria-label="Search the wiki">${icon('search')}<span>Search guides and items</span><kbd>/</kbd></button>
  <nav aria-label="Community"><a href="https://discord.gg/rJez3V6mTR">Discord ${icon('external')}</a><a href="https://github.com/Renasca-Studios/wiki">GitHub ${icon('external')}</a></nav>
</div></header>`;
const search = `<dialog aria-label="Search guides and items"><div class="query">${icon('search')}<input type="search" placeholder="Search guides and items" autocomplete="off" aria-label="Search" autofocus><button aria-label="Close search">${icon('close')}</button></div><div class="results"></div></dialog>`;
function layout(title, description, body, home=false) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)} | Renasca Wiki</title><meta name="description" content="${esc(description)}">
    <link rel="icon" href="${base}assets/renasca.webp"><link rel="stylesheet" href="${base}assets/wiki.css">
    <script defer src="${base}assets/wiki.js"></script>${home ? '<script defer src="/wiki/assets/landscape.js"></script>' : ''}
    </head><body><a class="skip" href="#content">Skip to content</a>${header}${search}${body}
    <footer><span>Renasca Studios</span><a href="https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0">Modpack license ${icon('external')}</a></footer></body></html>`;
}
const index = [];
const entries = JSON.parse(read('items.json'));
function catalog(text) {
  const byName = new Map(entries.map(x=>[x.name,x]));
  const locations = new Map(read('guides/regalia/Locations.md').split('\n').map(line=>line.split('|').slice(1,3).map(s=>s.trim())));
  let count = 0;
  const rows = [];
  for(const row of text.split('\n')) {
    if (!row.startsWith('| **')) continue;
    const [,raw,desc,time] = row.split('|').map(s=>s.trim());
    const name = raw.replaceAll('**','');
    const {image,tag} = byName.get(name);
    const type = name.endsWith(' Ring') ? 'Ring' : 'Amulet';
    const id = image.slice(0,-4).replaceAll('_','-');
    const img = base+'assets/jewelry/'+image;
    if (!locations.has(name)) throw Error('Missing source for '+name);
    index.push({title:name, group:'Regalia', text:desc.replaceAll('**',''), icon:img, href:base+'regalia/jewelry/#'+id});
    rows.push(`<li class="piece" id="${id}" data-type="${type}" data-tag="${tag}">
      <img src="${img}" alt="" width="48" height="48" loading="lazy">
      <div><h3><a href="#${id}">${esc(name)}</a></h3><p>${md.renderInline(desc)}</p>
      <div class="meta"><span>${esc(tag)}</span>${time==='-'?'':`<span>Cooldown ${esc(time)}</span>`}</div>
      <details><summary>Where to find it</summary>${esc(locations.get(name))}</details></div></li>`);
    count++;
  }
  if(count!==102) throw Error('Unexpected catalog size');
  const options=[...new Set(entries.map(e=>e.tag))].sort().map(s=>`<option>${esc(s)}</option>`).join('');
  return `<h1>Rings &amp; amulets</h1><p>Wear up to three different rings and one amulet. Open a location only when you want a hint.</p>
    <div class="filters"><input aria-label="Filter by name or effect" type="search" placeholder="Find a name or effect">
    <select aria-label="Jewelry type" id="kind"><option value="">All jewelry</option><option value="Ring">Rings</option><option value="Amulet">Amulets</option></select>
    <select aria-label="Playstyle" id="tag"><option value="">All playstyles</option>${options}</select></div>
    <div class="count"><output aria-live="polite">102 items</output><button type="button">Reset filters</button></div><ul class="catalog">${rows.join('')}</ul>`;
}

function render(g, file, raw) {
  const slugs = new GithubSlugger();
  const tokens = md.parse(raw,{});
  for (let i=0;i<tokens.length;i++){
    if(tokens[i].type==='heading_open') tokens[i].attrSet('id',slugs.slug(tokens[i+1].content.replace(/[*`]/g,'')));
    for (const t of tokens[i].children || []) {
      if (t.type==='link_open'){
        const link=t.attrGet('href');
        if(!link || /^(#|https?:|mailto:|\/)/.test(link))continue;
        const [target,hash] = link.split('#');
        t.attrSet('href',url(g,target.replace(/^\.\//,'').replace(/\.md$/i,''))+(hash?'#'+hash:''));
      }
      if(t.type==='image'){
        const src=t.attrGet('src');
        if(!src.startsWith('https://'))t.attrSet('src',base+g.id+'/'+src.replace(/^\.\//,''));
        t.attrSet('loading','lazy');
      }
    }
  }
  const title = file==='Home' ? g.title : label(file);
  const text = file==='Locations' ? 'Loot and trades. Contains spoilers.' : raw.replace(/!\[.*?\]\(.*?\)|https?:\/\/\S+|[|`*#]/g,' ').replace(/\s+/g,' ').trim();
  index.push({title,group:g.title,text,icon:base+'assets/'+g.icon,href:url(g,file)});
  if(file==='Jewelry')return catalog(raw);
  return md.renderer.render(tokens,md.options,{});
}

fs.mkdirSync('docs',{recursive:true});
write('docs/.nojekyll','');
fs.cpSync('static','docs/assets',{recursive:true});
for(const g of guides) {
  const dir='guides/'+g.id;
  if(!fs.existsSync(dir))throw Error('Missing '+dir);
  const files=fs.readdirSync(dir).filter(f=>f.endsWith('.md')&&!f.startsWith('_')).map(f=>f.slice(0,-3));
  const order=['Home',...g.order,...files.filter(f=>!g.order.includes(f)&&f!=='Home').sort()];
  g.files=order.filter(f=>files.includes(f));
  for(const sub of ['images','assets'])if(fs.existsSync(dir+'/'+sub))fs.cpSync(dir+'/'+sub,'docs/'+g.id+'/'+sub,{recursive:true});
  for(const file of g.files) {
    const page=render(g,file,read(dir+'/'+file+'.md'));
    const links=g.files.map(f=>`<a ${f===file?'aria-current="page"':''} href="${url(g,f)}">${esc(label(f))}</a>`).join('');
    const side=`<aside><a class="back" href="${base}">← All mods</a><div class="guide-name">${art(g)}<a href="${url(g)}">${g.title}</a></div>
      <button type="button" class="show-nav" aria-expanded="false" aria-controls="sections">${icon('menu')} Guide pages</button>
      <nav id="sections" aria-label="${g.title} guide">${links}</nav><a class="download" href="${g.download}">${g.id==='tamekind'?'CurseForge':'Modrinth'} ${icon('external')}</a></aside>`;
    const title=file==='Home'?g.title:label(file)+' | '+g.title;
    const inner=`<main class="guide" id="content">${side}<article>${page}</article></main>`;
    write('docs/'+url(g,file).slice(base.length)+'index.html',layout(title,g.summary,inner));
  }
}
const cards = guides.map(g=>`<a class="card" href="${url(g)}">${art(g)}<div><h2>${g.title}</h2><p>${esc(g.summary)}</p></div>${icon('arrow')}</a>`).join('');
const home=`<main class="home" id="content"><section class="hero"><canvas aria-hidden="true"></canvas><div><h1>Renasca Wiki</h1><p>Player guides for our Minecraft mods.</p></div></section><section class="cards" aria-label="Mod guides">${cards}</section></main>`;
write('docs/index.html',layout('Minecraft mod guides','Guides, recipes and builds for six Minecraft mods from Renasca Studios.',home,true));
write('docs/search.json',JSON.stringify(index));
console.log(guides.map(g=>g.title+' '+g.files.length).join(', '),index.length+' search results');
