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
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) verify(link, origin);
  assert(!/D:\\|C:\\Users\\|127\.0\.0\.1|localhost:|\.work\/|WIKILINK|BUILDSLINK|LISTLINK/i.test(html),origin);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length,new Set(ids).size,origin+' duplicate ids');
}
for(const item of entries) { verify(item.href,'/');verify(item.icon,'/'); }
assert.equal(pages.size,61);
assert.equal(entries.filter(item=>item.href.includes('/jewelry/#')).length,102);
console.log(pages.size+' pages, '+links+' internal links, images and search destinations. External hosts:', [...external].sort());
