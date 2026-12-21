const {chromium}=require('playwright-core');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const doc=path.resolve('docs');
const srv=http.createServer((req,res)=>{
 let name=decodeURIComponent(req.url.split('?')[0]).slice(6);
 if(!name || name.endsWith('/')) name+='index.html';
 const file=path.resolve(doc,name);
 if(!req.url.startsWith('/wiki/')||!file.startsWith(doc+path.sep)||!fs.existsSync(file)){res.writeHead(404);res.end();return}
 const mime=({'.woff2':'font/woff2','.css':'text/css','.js':'text/javascript','.json':'application/json','.html':'text/html; charset=utf-8','.png':'image/png','.webp':'image/webp'})[path.extname(file)];
 if(!mime){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',mime);
 res.end(fs.readFileSync(file));
});
srv.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
 try{
 const root=process.argv[2]||'http://127.0.0.1:'+srv.address().port+'/wiki/';
 for(const width of [1366,390]){
  const page=await browser.newPage({viewport:{width,height:920}});
  page.setDefaultTimeout(15000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await page.goto(root);
  const shot=async k=>{await page.waitForTimeout(280);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth))};
  await shot('main');
  assert.equal(await page.locator('.card').count(),6);
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('Exile');
  await page.waitForSelector('.results a');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/regalia/jewelry/#exile');
  await shot('result');
  assert.equal(await page.locator('.piece').count(),120);
  await page.locator('#kind').selectOption('Amulet');
  assert.equal(await page.locator('.piece:visible').count(),20);
  await page.locator('#tag').selectOption('Building');
  assert.equal(await page.locator('.piece:visible').count(),1);
  await page.locator('.count button').click();
  await page.locator('.filters input').fill('sprint 15%');
  await page.locator('.piece:visible summary').first().click();
  await shot('filter');
  await page.goto(root+'ascendant-armory/');
  await shot('armory');
  if(width<500)await page.locator('.show-nav').click();
  await page.locator('#sections details:has(a[href$="/traits/"]) summary').click();
  await page.locator('#sections a[href$="/traits/"]').click();
  await page.waitForURL('**/ascendant-armory/traits/');
  await shot('traits');
  async function selectVersion(id,value,pathname){
    await Promise.all([page.waitForURL(u=>u.searchParams.get('mc')===value && u.pathname.endsWith(pathname)),page.locator(id).selectOption(value)]);
    await page.waitForLoadState('load');
  }
  await page.goto(root);
  assert(await page.evaluate(()=>document.fonts.check('650 24px "Pixelify Sans"')));
  assert.equal(await page.locator('.top nav a').first().getAttribute('target'),'_blank');
  await selectVersion('#game-filter','26.2','/wiki/');
  assert.equal(await page.locator('.card:visible').count(),5);
  await page.locator('a.card:has-text("Ascendant Armory")').click();
  await page.waitForURL('**/ascendant-armory/v/1.5.1/?mc=26.2');
  assert.equal(await page.locator('.release').innerText(),'1.5.1');
  assert((await page.locator('.mr').getAttribute('href')).endsWith('vk4nCWeq'));
  assert((await page.locator('article').innerText()).includes('two XP levels'));
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('Armory');
  await page.waitForSelector('dialog .results a');
  for(const href of await page.locator('dialog .results a').evaluateAll(nodes=>nodes.map(n=>n.href))) assert(href.includes('mc=26.2') && !href.includes('/ascendant-armory/traits/'));
  await page.keyboard.press('Escape');
  await selectVersion('#minecraft','26.3','/ascendant-armory/');
  assert.equal(await page.locator('.release').innerText(),'1.6.1');
  await page.goto(root+'warband/');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.3');
  assert((await page.locator('.cf').getAttribute('href')).endsWith('10499435'));
  assert((await page.locator('.jar').getAttribute('href')).includes('HnrKtUSw'));
  await page.locator('#minecraft').selectOption('26.4.1');
  assert((await page.locator('.cf').getAttribute('href')).endsWith('10499367'));
  await page.locator('#minecraft').selectOption('26.3');
  await page.reload();
  assert.equal(await page.locator('#minecraft').inputValue(),'26.3');
  if(width<500)await page.locator('.show-nav').click();
  assert.equal(await page.locator('#sections details').count(),5);
  await page.locator('#sections summary:has-text("Overworld mobs")').click();
  await page.locator('#sections a[href*="/creepers/"]').click();
  await page.waitForURL('**/warband/creepers/?mc=26.3');
  if(width<500)await page.locator('.show-nav').click();
  assert.equal(await page.locator('details[open] [aria-current]').count(),1);
  await shot('warband');
  await selectVersion('#minecraft','26.1.2','/warband/v/1.4.0/creepers/');
  assert.equal(await page.locator('.release').innerText(),'1.4.0');
  await selectVersion('#minecraft','26.2','/warband/v/1.5.0/creepers/');
  assert.equal(await page.locator('.release').innerText(),'1.5.0');
  await page.goto(root+'tamekind/?mc=26.3');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.3');
  assert((await page.locator('.cf').getAttribute('href')).endsWith('10494998'));
  await selectVersion('#minecraft','26.4.1','/tamekind/');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.4.1');
  assert((await page.locator('.cf').getAttribute('href')).endsWith('10495008'));
  await page.goto(root+'dreambound/?mc=26.1');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.1');
  assert((await page.locator('.mr').getAttribute('href')).endsWith('m1SihnzA'));
  await page.goto(root+'culltag/?mc=26.2');
  await page.waitForURL('**/culltag/v/1.1.2/?mc=26.2');
  assert.equal(await page.locator('.release').innerText(),'1.1.2');
  await page.goto(root+'regalia/');
  assert.equal(await page.locator('.editions strong').innerText(),'26.3');
  await page.goto(root+'warband/siege-and-repairs/?mc=26.3');
  await selectVersion('#minecraft','26.1','/warband/v/1.4.0/');
  await page.goto(root);
  assert.equal(await page.locator('#game-filter').inputValue(),'26.1');
  await page.locator('#game-filter').selectOption('');
  assert.equal(await page.locator('.card:visible').count(),6);
  await page.reload();
  assert.equal(await page.locator('#game-filter').inputValue(),'');
  assert.deepEqual(errors,[]);
  console.log(width,'passed');
 }
 }finally{await browser.close();srv.close()}
})
