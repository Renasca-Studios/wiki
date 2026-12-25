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
    assert(html.includes('data-games="26.3"') && html.includes('0.1.0-alpha.5'),origin);
    assert(!html.includes('class="downloads"') && !html.includes('modrinth.com/mod/heartsight'),origin);
    assert(html.includes('images/absorption.png') && html.includes('images/curse.png'),origin);
  } else if(origin.startsWith('/player-combat-evolved/')) {
    assert(html.includes('data-games="26.3"') && html.includes('0.1.0-alpha.23'),origin);
    assert(!html.includes('class="downloads"'),origin);
  } else if(origin.startsWith('/afflicta/')) {
    assert(html.includes('data-games="26.3"') && html.includes('0.1.0-alpha.12'),origin);
    assert(!html.includes('class="downloads"'),origin);
  } else if(origin.startsWith('/regalia/')) {
    assert(html.includes('class="cf" href="https://www.curseforge.com/minecraft/mc-mods/regalia/files/10605551"'),origin);
    assert(html.includes('class="jar" href="https://edge.forgecdn.net/') && !html.includes('class="mr"'),origin);
  } else if(origin!=='/') {
    assert(html.includes('class="cf" href="https://www.curseforge.com/'),origin);
    assert(html.includes('class="jar" href="https://'),origin);
    assert.equal(html.includes('class="mr" href="https://modrinth.com/'),!origin.startsWith('/tamekind/'),origin);
  }
  for(const [a,href] of html.matchAll(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>/g)) {
    const external = new URL(href).origin !== 'https://renasca-studios.github.io';
    assert.equal(a.includes('target="_blank" rel="noopener noreferrer"'),external,a);
  }
  if (origin!=='/')assert.equal((html.match(/aria-current="page"/g)||[]).length,1,origin);
  assert(!/D:\\|C:\\Users\\|127\.0\.0\.1|localhost:|\.work\/|WIKILINK|BUILDSLINK|LISTLINK/i.test(html),origin);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length,new Set(ids).size,origin+' duplicate ids');
}
for(const item of entries) { verify(item.href,'/');verify(item.icon,'/'); }
assert.equal(pages.size,145);
assert.equal(entries.filter(x=>x.latest && !x.href.includes('#')).length,67);
assert(entries.every(x=>x.games.length));
for(const versions of Object.values(JSON.parse(read('releases.json')))){
  const games=versions.flatMap(([,files])=>Object.keys(files));
  assert.equal(games.length,new Set(games).size);
}
const jewelry=entries.filter(item=>item.href.includes('/jewelry/#'));
assert.equal(jewelry.length,JSON.parse(read('items.json')).length);
const optional=jewelry.filter(item=>item.text.includes('Requires Afflicta'));
assert.equal(jewelry.length-optional.length,121);
assert.equal(optional.filter(item=>item.title.endsWith(' Ring')).length,10);
assert.equal(optional.filter(item=>item.title.endsWith(' Amulet')).length,2);
console.log(pages.size+' pages, '+links+' internal links, images and search destinations. External hosts:', [...external].sort());
