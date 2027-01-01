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
      if(href.startsWith('https://renasca-studios.github.io/wiki/')) return tag;
      return tag.slice(0,-1)+' target="_blank" rel="noopener noreferrer">';
    });
  }
  fs.writeFileSync(file, text);
};
const md = new MarkdownIt({html: false, linkify: false});
const esc = md.utils.escapeHtml;
const base = '/wiki/';
const guides = [
  ['neofactum', 'Neofactum', 'First night, saved gear, controls and recent changes in the Neofactum preview.', []],
  ['regalia', 'Regalia: Rings & Amulets', 'Look up what each ring and amulet does, where to find it and which ones to wear together.', ['Jewelry','Builds','Locations']],
  ['ascendant-armory', 'Ascendant Armory', 'Add traits to your gear at an anvil, then earn stars by using it.', ['Traits','Cores','Anvil-Mechanics','Practice','Trait-Synergies','Loot-Distribution','Tiers','Advancements']],
  ['afflicta', 'Boons & Blights', 'Look up any status effect, what causes it and how to clear it.', ['Combat','Brewing','Mob-Attacks','Configuration','Developers']],
  ['traits-and-tomes', 'Traits & Tomes', 'Earn points, unlock traits and reset your ranks to try another build.', ['Leveling','Starting-Traits','Discoveries','Tomes','Configuration','Add-ons']],
  ['player-combat-evolved', 'Players Evolved', 'Learn each weapon attack, how bow accuracy works and what armor weight does to your dodge.', []],
  ['heartsight', 'Heartwatch', 'See health, absorption and cursed hearts above players and mobs.', []],
  ['warband', 'Warband', 'Mobs track you, call for help and break through your defenses. Learn what to expect from each one.', ['Squad-System','Siege-and-Repairs','Difficulty','Universal-Behaviors','Illager-War','Multiplayer']],
  ['dreambound', 'Dreambound', 'Save at a bed or respawn anchor and find out what you keep when you die.', ['How-It-Works','Rules-and-Edge-Cases','Multiplayer']],
  ['tamekind', 'Tamekind', 'See how animals react to danger and what it takes to earn their trust.', ['How-It-Works','Datapack-Tags','Mod-Compatibility']],
  ['culltag', 'CullTag', 'Find out when walls hide name tags and set how far away you can see them.', ['How-It-Works','Configuration','Commands']]
].map(([id,title,summary,order]) => {
  const info = {id,title,summary,order};
  info.icon = id === 'player-combat-evolved' ? 'combat.svg' : id === 'traits-and-tomes' ? 'tome.png' : id + (['regalia','tamekind','afflicta','heartsight','dreambound','culltag','ascendant-armory'].includes(id) ? '.png' : '.webp');
  info.download = id === 'tamekind' ? 'https://www.curseforge.com/minecraft/mc-mods/tamekind'
    : 'https://modrinth.com/mod/' + (id === 'regalia' ? 'regalia-jewelry' : id);
  return info;
});
const labels = {
  'Starting-Traits':'Starting traits', 'Leveling':'Leveling and XP',
  'Anvil-Mechanics':'Anvil & grindstone', 'Cores':'Core recipes', 'Practice':'Stars & practice',
  'Jewelry':'Rings & amulets', 'Builds':'Example builds', 'Locations':'Loot & trades',
  'Tiers':'Older gear', 'Trait-Synergies':'Ascendant effects', 'Datapack-Tags':'Data pack tags',
  'Illager-War':'Illager war', 'Home':'Getting started', 'How-It-Works':'How it works',
  'Rules-and-Edge-Cases':'Death rules', 'Mod-Compatibility':'Mod compatibility',
  'Universal-Behaviors':'Detection & alerts', 'Squad-System':'Squad tactics'
};
const releases = JSON.parse(read('releases.json'));
// Older builds for a game that already has a newer guide remain directly linkable.
// Keep them out of search and the Minecraft version picker.
const archivedBuilds = {
  heartsight: [['0.1.0-alpha.11', {'26.4':'10703954'}], ['0.1.0-alpha.10', {'26.4.1':null}]],
  'traits-and-tomes': [['0.1.0-alpha.11', {'26.4':null}]]
};
const downloads = JSON.parse(read('downloads.json'));
const revision = name=>createHash('sha256').update(read('static/'+name)).digest('hex').slice(0,10);
const cssVersion = revision('wiki.css'), scriptVersion = revision('wiki.js');
const label = (key,g) => g?.version==='1.5.1' && g.id==='ascendant-armory' &&
  ({'Anvil-Mechanics':'Anvil & salvage','Trait-Synergies':'Trait synergies','Tiers':'Tiers'})[key] ||
  labels[key] || key.replaceAll('-', ' ').replace(/ [A-Z]/g,m=>m.toLowerCase());
const url = (g,key='Home') => (g.root || base + g.id + '/') + (key === 'Home' ? '' : key.toLowerCase() + '/');
const icons = {
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  external:'M3 21 21 3M4.5 3H21v16.5',
  menu:'M4 6h16M4 12h16M4 18h16',
  close:'m6 6 12 12m0-12L6 18',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const art = (g) => `<img class="mod-icon" src="${base}assets/${g.icon}" alt="">`;
const searchButton = `<button type="button" class="search" aria-label="Search the wiki" aria-haspopup="dialog" aria-keyshortcuts="/">${icon('search')}<span>Search guides and items</span><kbd>/</kbd></button>`;
const studio = 'https://renasca-studios.github.io/';
const discord = 'https://discord.gg/rJez3V6mTR';
function header(home) {
  return `<header><nav class="top" aria-label="Main">
    <a class="studio" href="${studio}"><span>Renasca Studios</span>${icon('external')}</a>
    <a class="mark" href="${base}" aria-label="Renasca Wiki home"><img width="58" height="58" alt="" src="${base}assets/renasca.svg"></a>
    <div>${home ? '' : searchButton}<a class="discord" href="${discord}">Discord ${icon('external')}</a></div>
  </nav></header>`;
}
const footer = `<footer><div class="measure">
  <a class="signature" href="${studio}"><img width="47" height="47" alt="" src="${base}assets/renasca.svg"> Renasca Studios</a>
  <div>
    <a href="${base}">Wiki</a>
    <a href="${discord}">Discord</a>
    <a href="https://modrinth.com/organization/renasca">Modrinth</a>
    <a href="https://github.com/Renasca-Studios/wiki">GitHub</a>
    <a href="https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0">Modpack license</a>
  </div>
  <p>© 2026 Renasca Studios. Buried Kingdom scenes captured with Complementary Reimagined.</p>
  <p>Independent Minecraft mods. Unaffiliated with Mojang or Microsoft.</p>
</div></footer>`;
const search = `<dialog aria-label="Search guides and items"><div class="query">${icon('search')}<input type="search" placeholder="Search guides and items" autocomplete="off" aria-label="Search" autofocus><button aria-label="Close search">${icon('close')}</button></div><div class="results"></div></dialog>`;
const canonicalPages = new Set();
function metadata(title, description, guide, file) {
  const absolute = path => new URL(path, studio).href;
  const canonical = absolute(guide ? url(guide, file) : base);
  if (canonicalPages.has(canonical)) throw Error('Duplicate canonical ' + canonical);
  canonicalPages.add(canonical);
  const image = absolute(base+'assets/market.webp');
  const schema = {
    '@context':'https://schema.org',
    '@type':guide ? 'TechArticle' : 'CollectionPage',
    '@id':canonical+'#page', url:canonical, name:title, headline:title, description, inLanguage:'en',
    publisher:{'@type':'Organization','@id':studio+'#organization',name:'Renasca Studios',url:studio},
    isPartOf:{'@type':'WebSite','@id':studio+'#website',name:'Renasca Studios',url:studio}
  };
  if (guide) {
    const trail = [['Renasca Wiki',base],[guide.title+(guide.latest?'':' '+guide.version),url(guide)]];
    if(file!=='Home') trail.push([label(file,guide),url(guide,file)]);
    schema.breadcrumb = {'@type':'BreadcrumbList',itemListElement:trail.map(([name,link],i)=>({
      '@type':'ListItem', position:i+1, name, item:absolute(link)
    }))};
    schema.about = {'@type':'SoftwareApplication', name:guide.title,
      softwareVersion:guide.version, applicationCategory:'GameApplication',
      softwareRequirements:'Minecraft '+guide.games.join(', ')};
  }
  return `<link rel="canonical" href="${esc(canonical)}">
    <meta property="og:type" content="${guide?'article':'website'}">
    <meta property="og:url" content="${esc(canonical)}">
    <meta property="og:site_name" content="Renasca Wiki">
    <meta property="og:title" content="${esc(title)} | Renasca Wiki">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="The market in Buried Kingdom">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`;
}
function layout(title, description, body, home=false, guide=null, file='Home', missing=false) {
  // A public guide can span several game versions while a server preview only runs on one.
  const previews = new Set([...body.matchAll(/data-preview-mc="([\d.]+)"/g)].map(match=>match[1]));
  const styles = [...previews].map(game=>`main:not(:has(#minecraft option[value="${game}"]:checked)) [data-preview-mc="${game}"]{display:none}`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)} | Renasca Wiki</title><meta name="description" content="${esc(description)}">
    ${missing ? '<meta name="robots" content="noindex">' : metadata(title,description,guide,file)}
    <link rel="icon" href="${base}assets/renasca.svg"><link rel="stylesheet" href="${base}assets/wiki.css?v=${cssVersion}">${styles ? '<style>'+styles+'</style>' : ''}
    <script defer src="${base}assets/wiki.js?v=${scriptVersion}"></script>
    </head><body${home ? ' class="landing"' : ''}><a class="skip" href="#content">Skip to content</a>${header(home)}${search}${body}
    ${footer}</body></html>`;
}
const index = [];
const entries = JSON.parse(read('items.json'));
function jewelryIndex(version) {
  // The item ID and sprite stay the same when Surefoot becomes Springheel.
  return new Map(entries.map(item=>{
    const name=version==='1.0.1' && item.image==='surefoot.png' ? 'Surefoot Ring' : item.name;
    return [name,{...item,name}];
  }));
}
const itemId = image=>image.slice(0,-4).replaceAll('_','-');

function jewelryRows(text) {
  return text.split('\n').filter(line=>line.startsWith('| **')).map(line=>{
    const [,raw,desc,time] = line.split('|').map(s=>s.trim());
    return {name:raw.replaceAll('**',''),desc,time};
  });
}
function catalog(g,text) {
  const byName=g.items;
  const unused = new Map(byName);
  const locations = new Map(read(g.sources.get('Locations')).split('\n').map(line=>line.split('|').slice(1,3).map(s=>s.trim())));
  let count = 0;
  const rows = [];
  for(const {name,desc,time} of jewelryRows(text)) {
    const {image,tag,requires,penalty=false} = byName.get(name);
    if (!unused.delete(name)) throw Error('Duplicate item '+name);
    // Collection URLs are stable when a mod changes its display name.
    const collection = requires === 'Boons & Blights' ? 'afflicta' : requires?.toLowerCase() ?? 'base';
    const requirement = requires ? 'Requires '+requires : '';
    const type = name.endsWith(' Ring') ? 'Ring' : 'Amulet';
    if (penalty !== desc.includes('**')) throw Error('Jewelry penalty mismatch: '+name);
    const id = itemId(image);
    const img = base+'assets/jewelry/'+image;
    if (!locations.has(name)) throw Error('Missing source for '+name);
    index.push({title:name, group:'Regalia', text:[desc.replaceAll('**',''),requirement].filter(Boolean).join(' '), icon:img, href:url(g,'Jewelry')+'#'+id, games:g.games,latest:g.latest});
    rows.push(`<li class="piece" id="${id}" data-type="${type}"${penalty?' data-penalty':''} data-collection="${esc(collection)}">
      <img src="${img}" alt="" width="48" height="48" loading="lazy">
      <div><h3><a href="#${id}">${esc(name)}</a></h3><p>${md.renderInline(desc)}</p>
      <div class="meta">${requires?`<strong>${esc(requirement)}</strong>`:''}<span>${esc(tag)}</span>${time==='-'?'':`<span>Cooldown ${esc(time)}</span>`}</div>
      <details><summary>Where to find it</summary>${esc(locations.get(name))}</details></div></li>`);
    count++;
  }
  if(unused.size || count!==entries.length) throw Error('Incomplete catalog: '+[...unused.keys()].join(', '));
  return `<h1>Rings &amp; amulets</h1><p>Wear up to three different rings and one amulet. Open a location only when you want a hint.</p>
    <div class="filters"><input aria-label="Filter by name or effect" type="search" placeholder="Find a name or effect">
    <select aria-label="Collection" id="collection"><option value="">All collections</option><option value="base">Regalia only</option><option value="afflicta">Requires Boons &amp; Blights</option></select>
    <select aria-label="Jewelry type" id="kind"><option value="">All jewelry</option><option value="Ring">Rings</option><option value="Amulet">Amulets</option></select>
    <label><input type="checkbox" id="penalties"> Penalties</label></div>
    <div class="count"><output aria-live="polite">${count} items</output><button type="button">Reset filters</button></div><ul class="catalog">${rows.join('')}</ul>`;
}

// Keep the GitHub wiki's plain text and sprites usable without JavaScript.
// On the site, each illustrated section becomes a row of four equipment slots.
function exampleBuilds(g,tokens) {
  const byName=g.items;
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
      const item=byName.get(piece.content);
      const type=n?'Ring':'Amulet';
      if(!item?.name.endsWith(' '+type) || !piece.attrGet('src').endsWith('/'+item.image))
        throw Error('Wrong '+type+' or sprite for '+name+': '+piece.content);
      const {desc,time}=jewelry.get(item.name);
      const href=url(g,'Jewelry')+'#'+itemId(item.image);
      const tip='tooltip-'+id+'-'+n;
      return `<a class="gear-slot" href="${esc(href)}" aria-label="${esc(item.name)}" aria-describedby="${tip}">
        <img src="${base}assets/jewelry/${item.image}" width="48" height="48" alt="">
        <span id="${tip}" class="gear-tip" role="tooltip" hidden>
          <b>${esc(item.name)}</b><span>${md.renderInline(desc)}</span>${time==='-'?'':'<span class="recharge">Cooldown '+esc(time)+'</span>'}
        </span></a>`;
    }).join('');
    const addon=pieces.some(p=>byName.get(p.content).requires);
    return `<section class="gear-build" id="${id}">
      <div class="gear-copy"><${tag}>${esc(name)}</${tag}>${addon?'<small>Requires Boons &amp; Blights</small>':''}
        <p>${md.renderInline(phrase.content)}</p></div>
      <div role="group" class="gear-slots" aria-label="${esc(name)}">${slots}</div></section>`;
  }).join('\n');
}

// Wide tables keep real headers. In narrow columns, the website repeats the
// heading beside each value so a player can follow a row without scrolling.
function prepareTable(g, file, table) {
  const byName=g.items;
  const headings=[];
  let cell=0;
  for (let i=0;i<table.length;i++) {
    const token=table[i];
    if (token.type==='th_open') {
      token.attrSet('scope','col');
      headings.push(table[i+1].content);
    }
    if (token.type==='tr_open') cell=0;
    if (token.type!=='td_open') continue;
    token.attrSet('data-field',headings[cell]);
    const value=table[i+1];
    if (cell===0 && g.id==='regalia' && file==='Locations' && byName.has(value.content)) {
      const {image}=byName.get(value.content);
      const href=url(g,'Jewelry')+'#'+itemId(image);
      const src=base+'assets/jewelry/'+image;
      value.children=md.parseInline(`[![](${src}) ${value.content}](${href})`,{})[0].children;
      value.children[0].attrSet('class','item-link');
      value.children[1].attrSet('width','32');
      value.children[1].attrSet('height','32');
    }
    cell++;
  }
  if (headings.length>2) table[0].attrSet('class','wide');
}
function render(g, file, raw) {
  const slugs = new GithubSlugger();
  const tokens = md.parse(raw,{});
  const previews = [];
  for (let i=0;i<tokens.length;i++){
    if(tokens[i].type==='table_open'){
      const end=tokens.findIndex((token,n)=>n>i && token.type==='table_close');
      prepareTable(g,file,tokens.slice(i,end));
    }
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
      if (t.type==='text') {
        // Keep archived Markdown intact and style link groups like the studio site.
        if (/^ [|·] $/.test(t.content) && tokens[i].children.some(c=>c.type==='link_open')) {
          t.content=' ';
          if (tokens[i-1].type==='paragraph_open') tokens[i-1].attrSet('class','related');
        }
        t.content=t.content.replaceAll(' — ', ', ');
      }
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
        if(src.startsWith(studio+'wiki/')) t.attrSet('src',src.slice(studio.length-1));
        else if(!src.startsWith('/') && !src.startsWith('https://'))t.attrSet('src',url(g)+src.replace(/^\.\//,''));
        if ((g.id==='afflicta' && src.endsWith('.png')) || (g.id==='traits-and-tomes' && src.startsWith('images/icon-'))) {
          t.attrSet('width','24');
          t.attrSet('height','24');
          t.attrSet('class','effect-icon');
        }
        t.attrSet('loading','lazy');
      }
    }
  }
  const title = file==='Home' ? g.title : label(file,g);
  // Search only the paragraphs visible for the selected game. All versions opens the default guide.
  const byText = new Map();
  const lines = raw.split('\n');
  for (const game of g.archived ? [] : g.games) {
    const visible = previews.length ? lines.filter((_,line)=>!previews.some(p=>
      p.game!==game && line>=p.from && line<p.to)).join('\n') : raw;
    if (!byText.has(visible)) byText.set(visible,[]);
    byText.get(visible).push(game);
  }
  for (const [visible,games] of byText) {
    const text = file==='Locations' ? 'Loot and trades. Contains spoilers.' : visible.replace(/!\[.*?\]\(.*?\)|https?:\/\/\S+|[|`*#]/g,' ').replace(/\s+/g,' ').trim();
    index.push({title,group:g.title,text,icon:base+'assets/'+g.icon,href:url(g,file),games,latest:g.latest && games.includes(g.games[0])});
  }
  if(file==='Jewelry')return catalog(g,raw);
  if(g.id==='regalia' && file==='Builds')return exampleBuilds(g,tokens);
  return md.renderer.render(tokens,md.options,{});
}

fs.mkdirSync('docs',{recursive:true});
write('docs/.nojekyll','');
write('docs/lifelines/index.html', '<!doctype html><meta charset="utf-8"><title>Heartwatch</title>' +
  '<meta http-equiv="refresh" content="0;url=../heartsight/">' +
  '<script>location.replace("../heartsight/"+location.search+location.hash)</script>' +
  '<a href="../heartsight/">Read the Heartwatch guide</a>');
fs.cpSync('static','docs/assets',{recursive:true});
const font = 'node_modules/@fontsource-variable/pixelify-sans/';
fs.copyFileSync(font+'files/pixelify-sans-latin-wght-normal.woff2','docs/assets/pixelify.woff2');
fs.copyFileSync(font+'LICENSE','docs/assets/pixelify-LICENSE.txt');
function editions(guide) {
  const root='guides/'+guide.id;
  const current = releases[guide.id];
  return current.concat(archivedBuilds[guide.id] || []).map(([version,downloads,shared],i) => {
    const archived = i >= current.length;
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
    const items=guide.id==='regalia' ? jewelryIndex(version) : null;
    return {...guide,root:dest,version,downloads,games:Object.keys(downloads),latest:i===0,archived,sources,files,items};
  });
}

function versionPicker(g,all,file) {
  const initial=g.games.find(game=>g.downloads[game]) || g.games[0];
  const versions = g.archived ? [g] : all.filter(edition=>!edition.archived);
  const choices = versions.flatMap(edition=>edition.games.map(game=>{
    const id = edition.downloads[game];
    const item = downloads[id];
    const cfSlug = {afflicta:'boons-blights', heartsight:'heartwatch', 'traits-and-tomes':'traits-tomes'}[g.id] || g.id;
    const cf = id ? 'https://www.curseforge.com/minecraft/mc-mods/'+cfSlug+(item.curseforge ? '/files/'+item.curseforge : '/files/all') : '';
    const mr = id && id!==String(item.curseforge) ? g.download+'/version/'+id : '';
    const target = url(edition,edition.sources.has(file)?file:'Home');
    return {game,version:edition.version,cf,mr,jar:item?.jar||'',previous:item?.previous,
      cfPrevious:item?.curseforgePrevious || item?.previous,target,selected:game===initial};
  }));
  const current=choices.find(c=>c.selected);
  const fallback = (key, value)=>value ? ' data-'+key+'="'+esc(value)+'"' : '';
  const options = choices.map(c=>`<option value="${c.game}" data-target="${c.target}" data-cf="${c.cf}" data-mr="${c.mr}" data-jar="${c.jar}" data-version="${c.version}"${fallback("previous",c.previous)}${fallback("cf-previous",c.cfPrevious)}${c.selected?' selected':''}>${c.game}</option>`);
  const control=choices.length===1 ? `<strong>${current.game}</strong>` :
    `<select aria-label="Minecraft version" id="minecraft">${options.join('')}</select>`;
  const platform=(id,label)=>choices.some(c=>c[id]) ?
    `<a class="${id}" ${current[id] ? 'href="'+current[id]+'"' : 'hidden target="_blank" rel="noopener noreferrer"'}>${label} ${icon('external')}</a>` : '';
  const links=current.jar ? `<div class="downloads">
    <a class="jar" href="${current.jar}"${current.previous ? ' data-previous="'+esc(current.previous)+'"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg> Download ${esc(current.previous || ".jar")}</a>
    <div>${platform('mr','Modrinth')}${platform('cf', current.cfPrevious ? 'CurseForge '+esc(current.cfPrevious) : 'CurseForge')}</div></div>` : '';
  const related = all.filter(edition=>edition !== g && (edition.archived || g.archived)
    && edition.games.some(game=>g.games.includes(game)));
  const history = related.map(edition=>
    `<div class="version">${edition.archived?'Archived versions':'Mod version'} <a href="${url(edition,edition.sources.has(file)?file:'Home')}">${edition.version}</a></div>`).join('');
  return `<div class="editions" data-games="${g.games.join(',')}"><label>Minecraft ${control}</label><div class="version">${g.id==='neofactum'?'Pack version':'Mod version'} <span class="release">${g.version}</span></div>${links}${history}</div>`;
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
      const inner=`<main class="guide measure">${side}<article id="content" tabindex="-1">${page}</article></main>`;
      const intro = page.match(/<p>(.*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim();
      const topic = file==='Home' ? g.title : `${label(file,g)} in ${g.title}`;
      const summary = file!=='Home' && intro?.length>=40 && intro.length<130 && !intro.includes('http') ? intro : g.summary;
      const description = `${topic} for Minecraft ${g.games.join(', ')}. ${summary}`;
      write('docs/'+url(g,file).slice(base.length)+'index.html', layout(title,description,inner,false,g,file));
    }
  }
}
// A shared guide takes over the old 26.4 pages. Keep existing bookmarks and section links working.
const formerGuides = {'ascendant-armory':'1.6.5',dreambound:'1.2.3',warband:'1.5.5',tamekind:'1.1.0'};
const movedSections = {
  'ascendant-armory/Anvil-Mechanics': {'#salvage':'#disenchant-your-gear','#disenchant-without-losing-the-item':'#disenchant-your-gear'},
  'ascendant-armory/Tiers': {'#upgrading-to-165':'#moving-from-165'},
  'warband/Home': {'#install-155':'#install-warband-1510'},
  'tamekind/How-It-Works': {'#find-the-new-interactions':'#try-it-in-game','#teach-a-dinner-bell':'#farm-routines'}
};
for(const [id,version] of Object.entries(formerGuides)) {
  const old = 'guides/'+id+'/versions/'+version;
  for(const name of fs.readdirSync(old).filter(name=>name.endsWith('.md') && !name.startsWith('_'))) {
    const key=name.slice(0,-3);
    const target=url({id},key);
    const moved=movedSections[id+'/'+key];
    const anchor=moved ? '('+JSON.stringify(moved)+'[location.hash] || location.hash)' : 'location.hash';
    const source=url({root:base+id+'/v/'+version+'/'},key);
    write('docs/'+source.slice(base.length)+'index.html',`<!doctype html><meta charset="utf-8"><title>Renasca Wiki</title>
<link rel="canonical" href="${target}">
<script>location.replace("${target}"+(location.search||"?mc=26.4.1")+${anchor})</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}?mc=26.4.1"></noscript>
<a href="${target}?mc=26.4.1">Open the current guide</a>`);
  }
}
const games=new Set();
const older=new Set(['ascendant-armory', 'tamekind']);
const guideList=(archived,packs=false)=>guides.filter(g=>older.has(g.id)===archived && (g.id==='neofactum')===packs).sort((a,b)=>a.title.localeCompare(b.title,"en")).map(g=>{
  const choices={};
  releases[g.id].forEach(([version,downloads],i)=>{
    for(const game of Object.keys(downloads)){
      games.add(game);
      choices[game]=[version,url(g)+(i?'v/'+version+'/':'')];
    }
  });
  return `<li><a class="guide-link" href="${url(g)}" data-choices="${esc(JSON.stringify(choices))}">
    <img class="guide-icon" src="${base}assets/${g.icon}" alt="" width="52" height="52">
    <span class="guide-title">${esc(g.title)}<small></small></span><span>${esc(g.summary)}</span>${icon('arrow')}
  </a></li>`;
}).join('');
const activeList=guideList(false), olderList=guideList(true), packList=guideList(false,true);
const gameOptions=[...games].sort((a,b)=>b.localeCompare(a,'en',{numeric:true})).map(v=>`<option>${v}</option>`).join('');
const home=`<main class="home" id="content">
  <section class="hero">
    <img src="${base}assets/market.webp" alt="" fetchpriority="high">
    <h1>Renasca Wiki</h1>
    ${searchButton}
  </section>
  <section class="directory measure" aria-labelledby="guides">
    <div class="filter-games">
      <h2 id="guides">Mod guides</h2>
      <label>Minecraft <select id="game-filter"><option value="">All versions</option>${gameOptions}</select></label>
    </div>
    <ul>${activeList}</ul>
    <section id="packs" aria-labelledby="pack-guides">
      <h2 id="pack-guides">Modpack guides</h2>
      <ul>${packList}</ul>
    </section>
    <section id="older" aria-labelledby="old-guides">
      <h2 id="old-guides">Older mods</h2>
      <ul>${olderList}</ul>
    </section>
  </section>
</main>`;
write('docs/index.html',layout('Minecraft mod guides','Player guides for every Renasca Studios mod, with item effects, recipes, builds and settings.',home,true));
write('docs/404.html',layout('Page not found','Search the Renasca Studios mod guides.',`
  <main class="home" id="content">
    <section class="hero">
      <img src="${base}assets/market.webp" alt="">
      <h1>Page not found</h1>
      ${searchButton}
    </section>
    <section class="directory measure">
      <h2>Find a guide</h2>
      <p>That link led to a missing page. <a href="${base}">Browse all mods</a> or choose a guide below.</p>
      <ul>${activeList}${packList}</ul>
    </section>
  </main>`,true,null,'Home',true));
write('docs/sitemap.xml',[
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...canonicalPages].sort().map(link=>`  <url><loc>${esc(link)}</loc></url>`),
  '</urlset>', ''
].join('\n'));
write('docs/search.json',JSON.stringify(index));
console.log(guides.length+' guides, '+index.length+' search results');
