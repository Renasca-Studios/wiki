import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('docs');
const entries = JSON.parse(fs.readFileSync('docs/search.json','utf8'));
const pages = new Set(['/',...entries.map(item => item.href.slice(5).split('#')[0])]);
pages.add('/heartsight/v/0.1.0-alpha.10/');
pages.add('/heartsight/v/0.1.0-alpha.11/');
for(const page of ['', 'add-ons/', 'configuration/', 'discoveries/', 'leveling/', 'starting-traits/', 'tomes/'])
  pages.add('/traits-and-tomes/v/0.1.0-alpha.11/'+page);
const external = new Set();
let links=0;
const read = file => fs.readFileSync(file, 'utf8');
function verify(href, origin) {
  const u = new URL(href,'https://renasca-studios.github.io/wiki'+origin);
  if(u.hostname !== 'renasca-studios.github.io') {
    assert.equal(u.protocol,'https:');
    assert(!u.href.includes('Renasca-Studios/') || u.href==='https://github.com/Renasca-Studios/wiki',u.href);
    external.add(u.hostname);
    return;
  }
  if (href==='https://renasca-studios.github.io/') return;
  assert(u.pathname.startsWith('/wiki/'),href);
  const file=path.join(root,decodeURIComponent(u.pathname.slice(6)),u.pathname.endsWith('/')?'index.html':'');
  assert(fs.existsSync(file),origin+' missing '+file);
  if (u.hash) assert(read(file).includes('id="'+decodeURIComponent(u.hash.slice(1))+'"'),origin+' missing '+href);
  links++;
}
const sitemap = new Set([...read('docs/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
assert.equal(sitemap.size,pages.size);
assert(read('docs/404.html').includes('name="robots" content="noindex"'));
for(const origin of pages) {
  const html=read(path.join(root,origin,'index.html'));
  assert(!/goobers|\.ply\.gg/i.test(html),origin);
  const canonical = 'https://renasca-studios.github.io/wiki'+origin;
  assert(sitemap.has(canonical) && html.includes(`rel="canonical" href="${canonical}"`),origin);
  const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(data.url,canonical);
  if(origin!=='/') assert.equal(data.breadcrumb.itemListElement.at(-1).item,canonical);
  for(const [,link] of html.matchAll(/(?:href|src|data-target|data-mr|data-cf|data-jar)="([^"]+)"/g)) verify(link, origin);
  if(origin.startsWith('/heartsight/')) {
    const prior=origin.match(/\/v\/([^/]+)\//)?.[1];
    const games=prior==='0.1.0-alpha.8' ? '26.3' : prior==='0.1.0-alpha.11' ? '26.4' : prior ? '26.4.1' : '26.4.1,26.4';
    assert(html.includes('data-games="'+games+'"'),origin);
    assert(html.includes('class="release">'+(prior || '0.1.0-beta.1')+'<'),origin);
    if(!prior) assert(html.includes('config/heartwatch.properties') && html.includes('Mod Menu') && html.includes('YetAnotherConfigLib'),origin);
    assert.equal(html.includes('class="downloads"'),!prior || prior==='0.1.0-alpha.11',origin);
    if(prior==='0.1.0-alpha.11') assert(html.includes('/heartwatch/files/10703954'),origin);
    if(!prior) assert(html.includes('/heartwatch/files/10734591') && html.includes('text.critical'),origin);
    assert(html.includes('images/absorption.png') && html.includes('images/curse.png'),origin);
  } else if(origin.startsWith('/traits-and-tomes/')) {
    const old=origin.includes('/v/0.1.0-alpha.6/');
    const previous=origin.includes('/v/0.1.0-alpha.11/');
    assert(html.includes(old ? 'data-games="26.3"' : previous ? 'data-games="26.4"' : 'data-games="26.4.1,26.4"'),origin);
    assert(html.includes(old ? '0.1.0-alpha.6' : previous ? '0.1.0-alpha.11' : '0.1.0-beta.1'),origin);
    assert.equal(html.includes('class="downloads"'),!old && !previous,origin);
    assert(!html.includes('modrinth.com/mod/traits-and-tomes'),origin);
    if(!old && !previous) assert(html.includes('/traits-tomes/files/10786439'),origin);
    const pages = {
      'starting-traits': ['Vitality', 'Reach', old ? 'Deadeye' : 'Block reach', 'icon-vitality.png', 'Vaulting'],
      'discoveries': ['Kinship', 'Breach', 'Keen Edge', 'Aegis', 'icon-aegis.png'],
      'tomes': ['icon-trait_tome.png', 'icon-reset_tome.png'],
      'leveling': ['35,625', 'XP'],
      'configuration': ['maxLevel','resetTomeChance']
    };
    const page = origin.split('/')[old || previous ? 4 : 2];
    if(!old) pages.discoveries.push('Deep Pockets','Conditioning','Deadeye','Breed a pet');
    if(!old) pages['add-ons']=['traits_and_tomes.json','TraitRegistry','starter'];
    for(const term of pages[page] || ['traits-menu.png', ...Object.keys(pages)])
      assert(html.includes(term), origin+' missing '+term);
  } else if(origin.startsWith('/neofactum/')) {
    assert(html.includes('1.0.0-beta.20') && html.includes('Whistle for your last mount') && html.includes('fifth night') && html.includes('256 blocks') && !html.includes('Shoulder Surfing'),origin);
    assert(!html.includes('class="downloads"') && !/goobers/i.test(html),origin);
  } else if(origin.startsWith('/player-combat-evolved/')) {
    const previous=origin.includes('/v/');
    assert(html.includes(previous ? 'data-games="26.3"' : 'data-games="26.4.1"'),origin);
    assert(html.includes('class="release">'+(previous ? '0.1.0-alpha.35' : '0.1.0-alpha.51.3')+'<'),origin);
    assert(html.includes('Keen Edge') && html.includes(previous ? 'empty offhand' : 'idle shield') && !html.includes('cueOffset'),origin);
    assert(!html.includes('class="downloads"'),origin);
  } else if(origin.startsWith('/afflicta/')) {
    const prior=origin.includes('/v/');
    assert(html.includes(prior ? 'data-games="26.3"' : 'data-games="26.4.1,26.4"'),origin);
    assert(html.includes('class="release">'+(prior ? '0.1.0-beta.6' : '0.1.0-beta.7')+'<'),origin);
    if(origin==='/afflicta/configuration/') assert(html.includes('particleDensity=100') && html.includes('Mod Menu') && html.includes('YetAnotherConfigLib'),origin);
    assert(!/wet targets|dry ground|wet mob/i.test(html),origin);
    assert.equal(html.includes('class="downloads"'),!prior,origin);
    if(!prior) assert(html.includes('/boons-blights/files/10704105'),origin);
  } else if(origin.startsWith('/regalia/')) {
    const prior=origin.includes('/v/');
    const version=prior?'1.0.1':'1.0.3';
    const id=prior?10658709:10734581;
    assert(html.includes(prior?'data-games="26.3"':'data-games="26.4.1,26.4"'),origin);
    assert(html.includes('class="release">'+version+'<') && html.includes('Download .jar'),origin);
    assert(html.includes('class="cf" href="https://www.curseforge.com/minecraft/mc-mods/regalia/files/'+id+'"'),origin);
    assert(!html.includes('jEO5cBMn') && !html.includes('springheel.4'),origin);
    assert(html.includes('class="jar" href="https://edge.forgecdn.net/') && !html.includes('class="mr"'),origin);
  } else if(origin!=='/') {
    assert(html.includes('class="cf" href="https://www.curseforge.com/'),origin);
    assert(html.includes('class="jar" href="https://'),origin);
    assert.equal(html.includes('class="mr" href="https://modrinth.com/'),!origin.startsWith('/tamekind/'),origin);
  }
  for(const [a,href] of html.matchAll(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>/g)) {
    const external = !href.startsWith('https://renasca-studios.github.io/wiki/');
    assert.equal(a.includes('target="_blank" rel="noopener noreferrer"'),external,a);
  }
  assert(html.includes('class="studio" href="https://renasca-studios.github.io/"'),origin);
  assert(html.includes('class="signature"') && html.includes('Modpack license'),origin);
  if (origin!=='/')assert.equal((html.match(/aria-current="page"/g)||[]).length,1,origin);
  assert(!/D:\\|C:\\Users\\|127\.0\.0\.1|localhost:|\.work\/|WIKILINK|BUILDSLINK|LISTLINK/i.test(html),origin);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length,new Set(ids).size,origin+' duplicate ids');
}
for(const item of entries) { verify(item.href,'/');verify(item.icon,'/'); }
assert.equal(pages.size,212);
assert.equal(entries.filter(x=>x.latest && !x.href.includes('#')).length,76);
assert(entries.every(x=>x.games.length));
const xpRules=entries.filter(x=>x.text.includes('destroyExperienceOnDeath'));
assert(xpRules.length>=2);
const currentGames=['26.4.1','26.4','26.3'];
for(const result of xpRules) assert.deepEqual(result.games,result.latest?['26.4.1','26.4']:['26.3']);
const releases=JSON.parse(read('releases.json'));
const downloads=JSON.parse(read('downloads.json'));
assert.deepEqual(releases.regalia,[['1.0.3',{'26.4.1':'10734581','26.4':'10734581'}],['1.0.1',{'26.3':'10658709'}]]);
assert.equal(downloads['10658709'].curseforge,10658709);
let redirects=0;
for(const [id,version,file,approved,older,port,cfPort,latestVersion=version,latestFile=port,latestCf=cfPort] of [
  ['ascendant-armory','1.6.6','t35UrohY',10620880,'1.6.5','UdocGdiC',10638193],
  ['dreambound','1.2.4','E6OfGqdA',10620930,'1.2.3','V4C9XL1e',10786857,'1.2.5','pnPNklEn',10704251],
  ['warband','1.5.6','Z29Xq4Rd',10620901,'1.5.5','GXE0yL29',10786421,'1.5.10','GXE0yL29',10786421],
  ['tamekind','1.1.1','10658763',10658763,'1.1.0','10658757',10658757]
]) {
  const [latest,latestDownloads]=releases[id][0];
  const files=Object.fromEntries(currentGames.map(game=>[game,releases[id].find(([,d])=>d[game])[1][game]]));
  assert.equal(latest,latestVersion,id);
  assert.equal(latestDownloads['26.4.1'],latestFile,id);
  assert.equal(downloads[latestFile].curseforge,latestCf,id);
  assert.deepEqual(Object.keys(files),currentGames,id);
  assert.equal(files['26.3'],file,id);
  assert.equal(downloads[file].curseforge,approved,id);
  assert.equal(files['26.4.1'],latestFile,id);
  assert.notEqual(files['26.4'],file,id);
  assert.equal(files['26.4'],port,id);
  assert.equal(downloads[port].curseforge,cfPort,id);
  const install=read('docs/'+id+'/'+(id==='ascendant-armory'?'compatibility/':'')+'index.html').split('<article').at(-1);
  for(const number of [approved,cfPort,latestCf]) assert(install.includes('/files/'+number+'"'),id);
  for(const key of [file,port,latestFile]){
    assert(!downloads[key].previous,id);
    assert.equal(downloads[key].curseforgePrevious,undefined,id);
    if(id!=='tamekind') assert(install.includes('/version/'+key+'"'),id);
  }
  for(const route of pages) {
    if(!route.startsWith('/'+id+'/') || route.includes('/v/')) continue;
    const page=read('docs'+route+'index.html');
    assert(page.includes('data-games="'+Object.keys(latestDownloads).join(',')+'"') && page.includes('class="release">'+latestVersion+'<'),route);
    assert(page.includes('Download '+(downloads[latestFile].previous || '.jar')) && !page.includes('data-preview-mc'),route);
    assert(!page.includes('in private testing') && !page.includes('submitted build'),route);
    const defaults=downloads[latestFile];
    assert(page.includes('class="jar" href="'+defaults.jar+'"'),route);
    for(const game of currentGames) {
      const selected=files[game];
      const option=page.split('<option value="'+game+'"')[1]?.split('>')[0];
      const target=latestDownloads[game] ? route : route.replace('/'+id+'/', '/'+id+'/v/'+version+'/');
      assert(option?.includes('data-target="/wiki'+target+'"'),target);
      const targetPage=read('docs'+target+'index.html');
      assert(targetPage.includes('class="release">'+(latestDownloads[game] ? latestVersion : version)+'<'),target);
      const item=downloads[selected];
      assert(item && item.jar.includes(game==='26.3' ? '26.3' : '26.4'),id);
      assert(decodeURIComponent(item.jar).includes(item.previous || (latestDownloads[game] ? latestVersion : version)),item.jar);
      assert(option.includes('data-jar="'+item.jar+'"'),route);
      const cf='https://www.curseforge.com/minecraft/mc-mods/'+id+'/files/'+(item.curseforge||'all');
      assert(option.includes('data-cf="'+cf+'"'),route);
      if(id==='tamekind' || selected===String(item.curseforge)) assert(option.includes('data-mr=""'),route);
      else assert(option.includes('/version/'+selected+'"'),route);
    }
    if(older) {
      const archive=route.replace('/'+id+'/', '/'+id+'/v/'+older+'/');
      const redirect=read('docs'+archive+'index.html');
      assert(redirect.includes('rel="canonical" href="/wiki'+route+'"') && redirect.includes('location.hash'),archive);
      for(const [,anchor] of redirect.matchAll(/":"#([^"]+)"/g)) assert(page.includes('id="'+anchor+'"'),archive);
      redirects++;
    }
  }
}
assert.equal(redirects,50);
for(const result of entries.filter(x=>x.text.includes('Private preview for Minecraft 26.3'))) {
  assert.deepEqual(result.games,['26.3'],result.href);
}
for(const versions of Object.values(releases)){
  const games=versions.flatMap(([,files])=>Object.keys(files));
  assert.equal(games.length,new Set(games).size);
}
const jewelry=entries.filter(item=>item.latest && item.href.includes('/jewelry/#'));
const classic=entries.filter(item=>item.href.includes('/regalia/v/1.0.1/jewelry/#'));
assert.equal(classic.length,145);
assert(classic.every(item=>item.games.join(',')==='26.3'));
assert(classic.some(item=>item.title==='Surefoot Ring') && jewelry.some(item=>item.title==='Springheel Ring'));
assert(!classic.some(item=>item.title==='Springheel Ring') && !jewelry.some(item=>item.title==='Surefoot Ring'));
const catalog=JSON.parse(read('items.json'));
assert.deepEqual(jewelry.map(i=>i.title).sort(),catalog.map(i=>i.name).sort());
assert.equal(catalog.length,145);
assert.equal(catalog.filter(i=>i.penalty && i.name.endsWith(' Ring')).length,16);
assert.equal(catalog.filter(i=>i.penalty && i.name.endsWith(' Amulet')).length,16);
const regaliaSources=read('guides/regalia/Locations.md').split('\n')
  .filter(line=>/^\| .+ (?:Ring|Amulet) \| /.test(line)).map(line=>line.split('|')[1].trim());
assert.deepEqual(regaliaSources.sort(),catalog.map(i=>i.name).sort());
for(const name of ['Deep Pockets Ring','Split Reed Ring','Voltmeter Ring','Blind Spot Ring','High Tide Amulet','Ore Press Ring','Ratchet Ring','Salvager Ring',
                   'Scaffold Ring','Second Thoughts Ring','Soft Step Ring','Spare String Ring','Updraft Ring','Long Toss Ring']) {
  assert(!jewelry.some(piece=>piece.title===name),name);
}
assert(jewelry.some(piece=>piece.title==='Pestilence Ring' && piece.href.endsWith('#long-toss')));
assert(!jewelry.some(item=>item.title==="Keystone Amulet"));
const grindstone=read('docs/ascendant-armory/anvil-mechanics/index.html');
assert(!/id="salvage"|Destroy item|refundPercent/.test(grindstone));
assert(grindstone.includes('removes ordinary enchantments') && grindstone.includes('keep the item, its Armory traits and their progress'));
const optional=jewelry.filter(item=>item.text.includes('Requires Boons & Blights'));
const baseItems=jewelry.filter(item=>!item.text.includes('Requires Boons & Blights'));
const ringCount=baseItems.filter(item=>item.title.endsWith(' Ring')).length;
assert.equal(ringCount,100);
for(const item of baseItems) assert.deepEqual(item.games,['26.4.1','26.4'],item.title);
for(const item of optional) assert.deepEqual(item.games,['26.4.1','26.4'],item.title);
assert.equal(baseItems.length-ringCount,25);
assert(read('docs/regalia/index.html').includes(ringCount+' rings and 25 amulets'));
assert.equal(optional.filter(item=>item.title.endsWith(' Ring')).length,15);
assert.equal(optional.filter(item=>item.title.endsWith(' Amulet')).length,5);
console.log(pages.size+' pages, '+links+' internal links, images and search destinations. External hosts:', [...external].sort());
