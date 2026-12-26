import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('docs');
const entries = JSON.parse(fs.readFileSync('docs/search.json','utf8'));
const pages = new Set(['/',...entries.map(item => item.href.slice(5).split('#')[0])]);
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
for(const origin of pages) {
  const html=read(path.join(root,origin,'index.html'));
  for(const [,link] of html.matchAll(/(?:href|src|data-target|data-mr|data-cf|data-jar)="([^"]+)"/g)) verify(link, origin);
  if(origin.startsWith('/heartsight/')) {
    assert(html.includes('data-games="26.3"') && html.includes('0.1.0-alpha.8'),origin);
    assert(!html.includes('class="downloads"') && !html.includes('modrinth.com/mod/heartsight'),origin);
    assert(html.includes('images/absorption.png') && html.includes('images/curse.png'),origin);
  } else if(origin.startsWith('/player-combat-evolved/')) {
    assert(html.includes('data-games="26.3"') && html.includes('0.1.0-alpha.33'),origin);
    assert(html.includes('cueOffset=23') && html.includes('config/footwork-client.properties'),origin);
    assert(!html.includes('class="downloads"'),origin);
  } else if(origin.startsWith('/afflicta/')) {
    assert(html.includes('data-games="26.3"') && html.includes('0.1.0-beta.4'),origin);
    assert(!/wet targets|dry ground|wet mob/i.test(html),origin);
    assert(!html.includes('class="downloads"'),origin);
  } else if(origin.startsWith('/regalia/')) {
    assert(html.includes('data-games="26.3"') && html.includes('class="release">1.0.0<'),origin);
    assert(html.includes('/regalia-1.0.0-26.3.jar') && html.includes('Download .jar'),origin);
    assert(html.includes('class="cf" href="https://www.curseforge.com/minecraft/mc-mods/regalia/files/10620974"'),origin);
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
assert.equal(pages.size,196);
assert.equal(entries.filter(x=>x.latest && !x.href.includes('#')).length,68);
assert(entries.every(x=>x.games.length));
const xpRules=entries.filter(x=>x.text.includes('destroyExperienceOnDeath'));
assert(xpRules.length>=2);
for(const result of xpRules) assert.deepEqual(result.games,['26.3']);
const releases=JSON.parse(read('releases.json'));
const downloads=JSON.parse(read('downloads.json'));
for(const [id,version,file,approved,older,file4] of [
  ['ascendant-armory','1.6.6','t35UrohY',10620880,'1.6.5','Z4wWHEdJ'],
  ['dreambound','1.2.4','E6OfGqdA',10620930,'1.2.3','t2Ertoe6'],
  ['warband','1.5.6','Z29Xq4Rd',10620901,'1.5.5','DPrZXRlj'],
  ['tamekind','1.1.1-alpha.2','10620965',10620965,'1.1.0','10495008'],
  ['regalia','1.0.0','10620974',10620974,'beta.15']
]) {
  assert.deepEqual(releases[id][0],[version,{'26.3':file}],id);
  const current=downloads[file];
  assert.equal(current.curseforge,approved,id);
  assert(!current.curseforgePrevious && !current.previous,id);
  const home=read('docs/'+id+'/index.html');
  assert(!home.includes('CurseForge is reviewing') && !home.includes('submitted build'),id);
  const fileUrl='https://www.curseforge.com/minecraft/mc-mods/'+id+'/files/'+approved;
  assert(home.split('<article').at(-1).includes('href="'+fileUrl+'"'),id+' article');
  for(const route of pages) {
    if(!route.startsWith('/'+id+'/') || route.includes('/v/')) continue;
    const page=read('docs'+route+'index.html');
    assert(page.includes('data-games="26.3"') && page.includes('class="release">'+version+'<'),route);
    assert(page.includes('class="jar" href="'+current.jar+'"'),route);
    assert(page.includes('class="cf" href="'+fileUrl+'"'),route);
    assert(page.includes('Download .jar') && !page.includes('data-previous='),route);
    assert(!page.includes('data-preview-mc') && !page.includes('in private testing'),route);
  }
  if(file4){
    assert.deepEqual(releases[id][1],[older,{'26.4.1':file4,'26.4':file4}],id);
    const archive=read('docs/'+id+'/v/'+older+'/index.html');
    assert(archive.includes('class="jar" href="'+downloads[file4].jar+'"'),id);
    assert(!archive.includes('data-preview-mc') && !archive.includes('CurseForge is reviewing'),id);
  }
}
for(const result of entries.filter(x=>x.text.includes('Private preview for Minecraft 26.3'))) {
  assert.deepEqual(result.games,['26.3'],result.href);
}
for(const versions of Object.values(releases)){
  const games=versions.flatMap(([,files])=>Object.keys(files));
  assert.equal(games.length,new Set(games).size);
}
const jewelry=entries.filter(item=>item.href.includes('/jewelry/#'));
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
assert(grindstone.includes('ordinary enchantments') && grindstone.includes('keeps your Armory traits'));
const optional=jewelry.filter(item=>item.text.includes('Requires Afflicta'));
const baseItems=jewelry.filter(item=>!item.text.includes('Requires Afflicta'));
const ringCount=baseItems.filter(item=>item.title.endsWith(' Ring')).length;
assert.equal(ringCount,100);
assert.equal(baseItems.length-ringCount,25);
assert(read('docs/regalia/index.html').includes(ringCount+' rings and 25 amulets'));
assert.equal(optional.filter(item=>item.title.endsWith(' Ring')).length,15);
assert.equal(optional.filter(item=>item.title.endsWith(' Amulet')).length,5);
console.log(pages.size+' pages, '+links+' internal links, images and search destinations. External hosts:', [...external].sort());
