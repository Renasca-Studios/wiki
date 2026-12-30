const {chromium}=require('playwright-core');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const doc=path.resolve('docs');
const releases=require('./releases.json');
const downloads=require('./downloads.json');
const srv=http.createServer((req,res)=>{
 let name=decodeURIComponent(req.url.split('?')[0]).slice(6);
 if(!name || name.endsWith('/')) name+='index.html';
 const file=path.resolve(doc,name);
 if(!req.url.startsWith('/wiki/')||!file.startsWith(doc+path.sep)||!fs.existsSync(file)){res.writeHead(404);res.end();return}
 const mime=({'.woff2':'font/woff2','.ttf':'font/ttf','.svg':'image/svg+xml','.css':'text/css','.js':'text/javascript','.json':'application/json','.html':'text/html; charset=utf-8','.gif':'image/gif','.png':'image/png','.webp':'image/webp'})[path.extname(file)];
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
  const shot=async k=>{
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(280);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), k+' overflows at '+width);
    assert(await page.locator('.top').evaluate(header=>{
      const [studio,mark,controls]=[...header.children].map(el=>el.getBoundingClientRect());
      return Math.abs((mark.left+mark.right-innerWidth)/2)<1 && studio.right<=mark.left && controls.left>=mark.right;
    }), k+' header at '+width);
    assert(await page.locator('.top a.discord').isVisible());
    if(process.env.WIKI_SCREENSHOTS && k!=='main') await page.screenshot({path:`.preview/${k}-${width}.png`});
  };
  await page.evaluate(()=>document.fonts.ready);
  await shot('main');
  assert(await page.evaluate(()=>document.fonts.check('550 24px Cinzel') && document.fonts.check('500 16px Manrope')));
  assert.equal(await page.locator('.top a').first().getAttribute('href'),'https://renasca-studios.github.io/');
  assert(await page.locator('.top a.discord').isVisible());
  assert(await page.locator('.hero img').evaluate(img=>img.naturalWidth>0));
  if(process.env.WIKI_SCREENSHOTS) await page.screenshot({path:`.preview/wiki-${width}.png`,fullPage:true});
  await page.locator('.hero .search').click();
  assert(await page.locator('dialog input').evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Escape');
  assert(await page.locator('dialog').isHidden());
  assert.equal(await page.locator('.guide-link').count(),11);
  assert.equal(await page.locator('#older .guide-link').count(),2);
  assert.equal(await page.locator('#packs .guide-link[href*=neofactum]').count(),1);
  await page.waitForFunction(()=>[...document.querySelectorAll('.guide-icon')].every(i=>i.naturalWidth>0));
  assert.equal(await page.locator('a.guide-link:has-text("Heartwatch")').count(),1);
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('Exile');
  await page.waitForSelector('.results a');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/regalia/jewelry/#exile');
  await shot('result');
  assert.equal(await page.locator('.piece').count(),JSON.parse(fs.readFileSync('items.json','utf8')).length);
  await page.goto(root+'neofactum/');
  await shot('pack');
  assert.equal(await page.locator('article h1').textContent(),'Neofactum');
  assert.equal(await page.locator('.release').textContent(),'1.0.0-beta.19');
  assert.equal(await page.locator('article table').count(),7);
  assert.equal(await page.locator('article table').filter({hasText:'Whistle for your last mount'}).locator('tbody tr').count(),5);
  await page.goto(root+'regalia/jewelry/?collection=afflicta');
  await shot('catalog');
  await page.locator('.top .search').click();
  assert(await page.locator('dialog input').evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.piece:visible').count(),20);
  await page.locator('#kind').selectOption('Ring');
  assert.equal(await page.locator('.piece:visible').count(),15);
  assert(await page.locator('#rampart').isVisible());
  assert(await page.locator('#enamel').isVisible());
  assert(await page.locator('#antivenom').isHidden());
  await page.locator('#kind').selectOption('Amulet');
  assert.equal(await page.locator('.piece:visible').count(),5);
  await page.locator('#collection').selectOption('base');
  assert.equal(await page.locator('.piece:visible').count(),25);
  assert.equal(await page.locator('#tag').count(),0);
  const penalties=page.getByRole('checkbox',{name:'Penalties', exact:true});
  await penalties.check();
  assert.equal(await page.locator('#kind').inputValue(),'Amulet');
  assert.equal(await page.locator('.piece:visible').count(),13);
  for (const id of ['forgeheart','iron-debt','unbroken-seal','glass-heart','quarry-heart','mirror-shard','witchglass',
                    'nullstone','outrider','sun-idol','salvage-bell','harpoon','palimpsest']) {
    assert(await page.locator('#'+id+' p strong').isVisible(),id);
  }
  for (const name of ['Blood Pact','Iron Debt','Unbroken Seal']) {
    const trade=page.locator('.piece:visible').filter({hasText:name});
    assert((await trade.innerText()).includes('Replace each ring penalty'));
  }
  assert(await page.locator('#forgeheart').isVisible());
  assert(await page.locator('#iron-vow').isHidden());
  await page.locator('#kind').selectOption('Ring');
  assert.equal(await page.locator('.piece:visible').count(),14);
  assert(await page.locator('#kiln').isVisible());
  assert((await page.locator('#quickstring').innerText()).includes('0.5s'));
  assert(await page.locator('#salt').isHidden());
  await page.locator('#kind').selectOption('');
  await page.locator('#collection').selectOption('');
  assert.equal(await page.locator('.piece:visible').count(),32);
  assert.equal(await page.locator('.piece[data-type="Amulet"]:visible').count(),16);
  await page.locator('#collection').selectOption('afflicta');
  assert.equal(await page.locator('.piece:visible').count(),5);
  for (const id of ['arc-gap','fulminate','conduit','iron-choir','iron-scales']) {
    assert(await page.locator('#'+id+' p strong').isVisible(),id);
  }
  await page.reload();
  assert(await penalties.isChecked());
  assert.equal(await page.locator('.piece:visible').count(),5);
  await page.locator('#kind').selectOption('Amulet');
  assert(await penalties.isChecked());
  assert.equal(await page.locator('.piece:visible').count(),3);
  await page.locator('.count button').click();
  await page.locator('.filters input[type=search]').fill('sprint 15%');
  await page.locator('.piece:visible summary').first().click();
  await shot('filter');
  await page.goto(root+'regalia/builds/?mc=26.3');
  const loadouts=page.locator('.gear-build');
  assert.equal(await loadouts.count(),11);
  assert(await loadouts.evaluateAll(rows=>rows.every(row=>{
    const slots=[...row.querySelectorAll('.gear-slot')];
    return slots.length===4 && slots.every((s,i)=>s.ariaLabel.endsWith(i?' Ring':' Amulet')
      && s.querySelector('img').naturalWidth>0 && s.getAttribute('aria-describedby')===s.querySelector('[role=tooltip]').id);
  })));
  const mirror=page.getByRole('link',{name:'Mirror Shard Amulet',exact:true});
  const visibleTip=page.locator('.gear-tip:visible');
  await mirror.hover();
  assert.equal(await visibleTip.locator('b').innerText(),'Mirror Shard Amulet');
  assert.match(await visibleTip.locator('strong').innerText(),/32 extra shield durability/);
  assert.equal(await visibleTip.locator('.recharge').innerText(),'Cooldown 12s');
  await shot('builds');
  const tooltip=await visibleTip.boundingBox(), slot=await mirror.boundingBox();
  assert(tooltip.y+tooltip.height<slot.y || tooltip.y>slot.y+slot.height,'Item tooltip covers its slot');
  await page.keyboard.press('Escape');
  assert.equal(await visibleTip.count(),0);
  await page.mouse.move(4,4);
  await mirror.focus();
  await page.keyboard.press('Tab');
  assert.equal(await visibleTip.locator('b').innerText(),'Gilded Rim Ring');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/regalia/v/1.0.1/jewelry/?mc=26.3#gilded-rim');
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
  assert.equal(await page.locator('.top a.discord').getAttribute('target'),'_blank');
  assert.equal(await page.locator('.top .studio').getAttribute('target'),'_blank');
  await selectVersion('#game-filter','26.2','/wiki/');
  assert.equal(await page.locator('.guide-link:visible').count(),5);
  assert.equal(await page.locator('#packs').isVisible(),false);
  await page.locator('a.guide-link:has-text("Ascendant Armory")').click();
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
  const preview=page.locator('blockquote[data-preview-mc="26.3"]');
  const guideText=()=>page.locator('article').innerText();
  async function fileLinks(version,file,cf){
    assert.equal(await page.locator('.release').innerText(),version);
    assert.equal(await preview.count(),0);
    assert((await page.locator('.jar').getAttribute('href')).includes(file));
    assert((await page.locator('.cf').getAttribute('href')).endsWith('/files/'+cf));
    assert.equal((await page.locator('.cf').innerText()).trim(),'CurseForge');
    assert(!(await guideText()).includes('CurseForge is reviewing'));
  }
  async function checkPort(id){
    const mc=await page.locator('#minecraft').inputValue();
    const [version,files]=releases[id].find(([,d])=>mc in d);
    assert(['26.4','26.4.1'].includes(mc),id);
    assert.equal(await page.locator('.release').innerText(),version);
    const file=downloads[files[mc]];
    if(!file){
      assert(await page.locator('.downloads').isHidden(),id);
      assert.equal(await page.locator('.downloads a[href]').count(),0,id);
      return;
    }
    assert.equal(await page.locator('.jar').getAttribute('href'),file.jar,id);
    assert((await page.locator('.jar').getAttribute('title')).endsWith('Minecraft '+mc),id);
    assert((await page.locator('.cf').getAttribute('href')).endsWith('/files/'+(file.curseforge||'all')),id);
    assert.equal((await page.locator('.cf').innerText()).trim(),('CurseForge '+(file.curseforgePrevious||file.previous||'')).trim(),id);
    if(files[mc]===String(file.curseforge)) assert.equal(await page.locator('.mr:visible').count(),0,id);
    else assert((await page.locator('.mr').getAttribute('href')).endsWith('/version/'+files[mc]),id);
  }
  await fileLinks('1.6.6','t35UrohY',10620880);
  await selectVersion('#minecraft','26.4','/ascendant-armory/');
  await checkPort('ascendant-armory');
  await selectVersion('#minecraft','26.3','/ascendant-armory/');
  await fileLinks('1.6.6','t35UrohY',10620880);
  await page.goto(root+'ascendant-armory/compatibility/?mc=26.3');
  assert((await guideText()).includes('Artifacts support ended'));
  await selectVersion('#minecraft','26.4.1','/ascendant-armory/compatibility/');
  assert((await page.locator('article tr:has-text("26.4 and 26.4.1")').innerText()).includes('1.6.6'));
  assert((await guideText()).includes('Remove the separate 26.3 Attributes jar'));
  await checkPort('ascendant-armory');
  await page.goto(root+'ascendant-armory/traits/?mc=26.3');
  const armoryText=await guideText();
  for(const term of ['100/100','31.5%','5%, 10%, 15% or 20%','Emergency Healing']) assert(armoryText.includes(term),term);
  assert.equal(await page.locator('td:text-is("Emergency Healing")').count(),0);
  await selectVersion('#minecraft','26.4.1','/ascendant-armory/traits/');
  assert.equal(await page.locator('td:text-is("Emergency Healing")').count(),0);
  assert((await guideText()).includes('Searing'));
  await page.goto(root+'ascendant-armory/v/1.6.5/anvil-mechanics/?mc=26.4#salvage');
  await page.waitForURL('**/ascendant-armory/anvil-mechanics/?mc=26.4#disenchant-your-gear');
  assert((await guideText()).includes('removes the Salvage button'));
  await selectVersion('#minecraft','26.3','/ascendant-armory/anvil-mechanics/');
  await page.goto(root+'warband/');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.3');
  await fileLinks('1.5.6','Z29Xq4Rd',10620901);
  assert((await guideText()).includes('equally likely'));
  await selectVersion('#minecraft','26.4.1','/warband/');
  await checkPort('warband');
  assert((await guideText()).includes('equally likely'));
  await page.goto(root+'warband/v/1.5.5/zombies-and-drowned/?mc=26.4#what-to-expect');
  await page.waitForURL('**/warband/v/1.5.6/zombies-and-drowned/?mc=26.4#what-to-expect');
  assert((await guideText()).includes('Frostbite with an ice ball'));
  assert((await guideText()).includes('50% chance of a sword'));
  await page.goto(root+'warband/?mc=26.4.1');
  await selectVersion('#minecraft','26.3','/warband/v/1.5.6/');
  await page.reload();
  assert.equal(await page.locator('#minecraft').inputValue(),'26.3');
  if(width<500)await page.locator('.show-nav').click();
  assert.equal(await page.locator('#sections details').count(),5);
  await page.locator('#sections summary:has-text("Overworld mobs")').click();
  await page.locator('#sections a[href*="/creepers/"]').click();
  await page.waitForURL('**/warband/v/1.5.6/creepers/?mc=26.3');
  if(width<500)await page.locator('.show-nav').click();
  assert.equal(await page.locator('details[open] [aria-current]').count(),1);
  await shot('warband');
  await selectVersion('#minecraft','26.1.2','/warband/v/1.4.0/creepers/');
  assert.equal(await page.locator('.release').innerText(),'1.4.0');
  await selectVersion('#minecraft','26.2','/warband/v/1.5.0/creepers/');
  assert.equal(await page.locator('.release').innerText(),'1.5.0');
  await page.goto(root+'tamekind/?mc=26.3');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.3');
  await fileLinks('1.1.1','tamekind-1.1.1-26.3.jar',10658763);
  assert((await page.locator('.jar').innerText()).includes('Download .jar'));
  await selectVersion('#minecraft','26.4.1','/tamekind/');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.4.1');
  await checkPort('tamekind');
  await page.goto(root+'tamekind/how-it-works/?mc=26.3');
  assert.equal(await page.locator('article table').first().locator('tbody tr').count(),9);
  assert(!(await guideText()).includes('Teach a dinner bell'));
  await shot('tamekind');
  await selectVersion('#minecraft','26.4','/tamekind/how-it-works/');
  assert(!(await guideText()).includes('Teach a dinner bell'));
  assert((await guideText()).includes('brittle ice and icicles'));
  await checkPort('tamekind');
  await page.goto(root+'dreambound/?mc=26.3');
  await fileLinks('1.2.4','E6OfGqdA',10620930);
  assert((await page.locator('.mr').getAttribute('href')).endsWith('E6OfGqdA'));
  await page.locator('article a[href*="#xp"]').click();
  await page.waitForURL('**/dreambound/v/1.2.4/rules-and-edge-cases/?mc=26.3#xp');
  const deathRules=await guideText();
  for(const term of ['Curse of Binding','level 0','offline players']) assert(deathRules.includes(term),term);
  await page.locator('article a:has-text("destroyExperienceOnDeath")').click();
  await page.waitForURL('**/dreambound/v/1.2.4/configuration/?mc=26.3');
  assert((await guideText()).includes('destroyExperienceOnDeath'));
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('destroyExperienceOnDeath');
  await page.waitForSelector('.results a[href*="dreambound/v/1.2.4/configuration"]');
  await page.keyboard.press('Escape');
  await selectVersion('#minecraft','26.4.1','/dreambound/configuration/');
  assert((await guideText()).includes('destroyExperienceOnDeath'));
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('destroyExperienceOnDeath');
  await page.waitForSelector('.results a[href*="dreambound/configuration/?mc=26.4.1"]');
  await page.keyboard.press('Escape');
  await checkPort('dreambound');
  await page.goto(root+'dreambound/?mc=26.1');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.1');
  assert((await page.locator('.mr').getAttribute('href')).endsWith('m1SihnzA'));
  await page.goto(root+'dreambound/v/1.2.3/rules-and-edge-cases/?mc=26.4.1#xp');
  await page.waitForURL('**/dreambound/rules-and-edge-cases/?mc=26.4.1#xp');
  assert.equal(await page.locator('#minecraft').inputValue(),'26.4.1');
  assert((await guideText()).includes('level 0'));
  await page.goto(root+'culltag/configuration/?mc=26.3');
  assert((await preview.innerText()).includes('check_interval_ticks=3'));
  await page.locator('#minecraft').selectOption('26.4.1');
  assert(await preview.isHidden());
  await page.goto(root+'culltag/?mc=26.2');
  await page.waitForURL('**/culltag/v/1.1.2/?mc=26.2');
  assert.equal(await page.locator('.release').innerText(),'1.1.2');
  await page.goto(root+'regalia/?mc=26.3');
  assert.equal(await page.locator('.release').innerText(),'1.0.1');
  assert((await page.locator('article').innerText()).includes('Found in'));
  for (const word of ['100 rings and 25 amulets','15 rings and 5 amulets','config/regalia.properties','disabledItems','afflictaJewelryEnabled']) {
    assert((await page.locator('article').innerText()).includes(word),word);
  }
  await fileLinks('1.0.1','regalia-1.0.1-26.3.jar',10658709);
  for(const mc of ['26.4','26.4.1']) {
    await selectVersion('#minecraft',mc,mc==='26.4'?'/regalia/v/1.0.1/':'/regalia/');
    await checkPort('regalia');
  }
  await page.goto(root+'regalia/jewelry/?mc=26.4.1');
  assert((await page.locator('#surefoot').innerText()).includes('Springheel Ring'));
  await page.locator('#trailhead summary').click();
  assert((await page.locator('#trailhead').innerText()).includes('Novice cartographer, 5 emeralds'));
  await selectVersion('#minecraft','26.3','/regalia/v/1.0.1/jewelry/');
  assert((await page.locator('#surefoot').innerText()).includes('Surefoot Ring'));
  for (const [id,words] of Object.entries({
    'long-toss': 'Pestilence Ring',
    hemlock: '10% more damage per distinct harmful effect',
    'pale-thorn': 'more than half your max health in one hit',
    forgeheart: 'below half durability',
    caustic: 'Corroded II'
  })) assert((await page.locator('#'+id).innerText()).includes(words),id);
  for (const [id, words] of Object.entries({'blood-price':'Natural healing stops',kiln:'normal yield','mirror-shard':'32 extra shield durability','hollow-crown':'cap of 5','arc-gap':'2 extra shield durability'})) {
    assert((await page.locator('#'+id).innerText()).includes(words),id);
  }
  assert.equal(await page.locator('#keel').count(),0);
  for (const [id,effect,source] of [
    ['salt','Mining Fatigue','Buried treasure'],
    ['marrow','Wither','Ruined portal'],
    ['antivenom','Poison','Desert pyramid'],
    ['snowdrop','Slowness','Snowy village house chest'],
    ['enamel','Corroded','Expert armorer, 20 emeralds'],
    ['skimmer','run across water','Drowned (2%'],
    ['webshot','cobweb','Cave spider (1%'],
    ['glint','12 blocks','Village cartographer chest'],
    ['trailhead','respawn bed','village cartographer chest'],
    ['confluence','within 6 blocks','Elder Guardian'],
    ['iron-scales','Corroded','suspicious gravel in trail ruins'],
    ['conduit','4 additional targets','suspicious sand in a desert well']
  ]) {
    const item=page.locator('#'+id), description=await item.innerText();
    assert(description.includes(effect) && !description.includes('Cooldown'),id);
    assert(!await item.locator('details').evaluate(el=>el.open));
    await item.locator('summary').click();
    assert((await item.innerText()).includes(source),id);
    await item.locator('img').evaluate(img=>img.decode());
  }
  assert.equal(await page.locator('#split-reed,#deep-pockets,#voltmeter,#keystone,#bracer,#firefly,#flashpoint,#glazier,#honey-veil,#mosaic,#pocket-lever,#orchard').count(),0);
  assert((await page.locator('#second-wind').innerText()).includes('20% of your maximum health'));
  assert((await page.locator('#glass-heart').innerText()).includes('Blood Pact Amulet'));
  const bastion=await page.locator('#last-bastion').innerText();
  assert(bastion.includes('Bulwark III') && !bastion.includes('Cooldown'));
  await page.goto(root+'regalia/jewelry/?penalties=1&mc=26.3');
  assert.equal(await page.locator('.piece:visible').count(),32);
  await page.locator('.count button').click();
  assert.equal(new URL(page.url()).searchParams.get('mc'),'26.3');
  assert(!new URL(page.url()).searchParams.has('penalties'));
  await page.goto(root+'regalia/locations/?mc=26.3');
  await shot('locations');
  assert.equal(await page.locator('.item-link img').count(),145);
  const firstItem=new URL(await page.locator('.item-link').first().getAttribute('href'));
  assert.equal(firstItem.hash,'#adders-heart');
  assert.equal(firstItem.searchParams.get('mc'),'26.3');
  await page.evaluate(()=>window.scrollTo(0,1500));
  assert.equal((await page.locator('header').boundingBox()).y,0);
  assert(await page.locator('.top a.discord').isVisible());
  assert((await page.locator('article').innerText()).includes('Expert armorer, 20 emeralds'));
  await selectVersion('#minecraft','26.4.1','/regalia/locations/');
  assert((await page.locator('article').innerText()).includes('Journeyman armorer, 12 emeralds'));
  assert((await page.locator('article').innerText()).includes('Pottery sherds and smithing templates are always kept'));
  assert((await page.locator('article').innerText()).includes('With Boons & Blights, Iron Vow joins the pool (20% each)'));
  await page.goto(root+'regalia/jewelry/?collection=afflicta&mc=26.4#enamel');
  await page.waitForURL('**/regalia/v/1.0.1/jewelry/?collection=afflicta&mc=26.4#enamel');
  assert.equal(await page.locator('#collection').inputValue(),'afflicta');
  await selectVersion('#minecraft','26.4.1','/regalia/jewelry/');
  assert.equal(new URL(page.url()).hash,'#enamel');
  assert.equal(await page.locator('#collection').inputValue(),'afflicta');
  await page.goto(root+'warband/siege-and-repairs/?mc=26.3');
  await selectVersion('#minecraft','26.1','/warband/v/1.4.0/');
  await page.goto(root);
  assert.equal(await page.locator('#game-filter').inputValue(),'26.1');
  await page.locator('#game-filter').selectOption('');
  assert.equal(await page.locator('.guide-link:visible').count(),11);
  await page.reload();
  assert.equal(await page.locator('#game-filter').inputValue(),'');
  await page.locator('#game-filter').selectOption('26.3');
  await page.locator('a.guide-link:has-text("Traits & Tomes")').click();
  await page.waitForURL('**/traits-and-tomes/v/0.1.0-alpha.6/?mc=26.3');
  await page.waitForSelector('article img[src*="traits-menu.png"]');
  await shot('traits-and-tomes');
  for (const [name, slug, counts, icons] of [
    ['Starting traits','starting-traits',[8],8],
    ['Discoveries','discoveries',[8,6],14],
    ['Tomes','tomes',[2,5],2],
    ['Leveling and XP','leveling',[10,4,5],0],
    ['Configuration','configuration',[20],0]
  ]) {
    await page.getByRole('article').getByRole('link',{name,exact:true}).first().click();
    await page.waitForURL('**/traits-and-tomes/v/0.1.0-alpha.6/'+slug+'/?mc=26.3');
    const tables = page.locator('article table');
    assert.equal(await tables.count(),counts.length);
    for(const [i, count] of counts.entries())
      assert.equal(await tables.nth(i).locator('tbody tr').count(),count);
    assert.equal(await page.locator('article img.effect-icon').count(),icons);
    await shot('traits-'+slug);
    await page.goto(root+'traits-and-tomes/v/0.1.0-alpha.6/?mc=26.3');
  }
  await page.goto(root);
  await page.locator('a.guide-link:has-text("Players Evolved")').click();
  await page.waitForURL('**/player-combat-evolved/v/0.1.0-alpha.35/?mc=26.3');
  assert.equal(await page.locator('.downloads').count(),0);
  assert.equal(await page.locator('.release').innerText(),'0.1.0-alpha.35');
  assert((await page.locator('article').innerText()).includes('Jab through lined-up targets'));
  const combatArticle = await page.locator('article').innerText();
  assert(!/stamina/i.test(combatArticle));
  for (const text of ['low opening', 'Keen Edge', 'empty offhand', 'Crouching alone']) assert(combatArticle.includes(text),text);
  for (const text of ['0.6 seconds', '0.8 seconds', '1.2 seconds', '1.6 seconds', 'An arrow refills', 'even if you hold crouch']) assert(combatArticle.includes(text),text);
  assert((await page.locator('article').innerText()).includes('Early hits'));
  assert((await page.locator('article').innerText()).includes('Multishot keeps its usual fan'));
  await page.goto(root+'?mc=26.3');
  await page.locator('a.guide-link:has-text("Heartwatch")').click();
  await page.waitForURL('**/heartsight/v/0.1.0-alpha.8/?mc=26.3');
  await shot('heartsight');
  await page.goto(root+'lifelines/?mc=26.3#multiplayer');
  await page.waitForURL('**/heartsight/v/0.1.0-alpha.8/?mc=26.3#multiplayer');
  await page.evaluate(()=>window.scrollTo(0,0));
  assert.equal(await page.locator('.release').innerText(),'0.1.0-alpha.8');
  assert((await page.locator('article').innerText()).includes('same tick'));
  assert.equal(await page.locator('.downloads').count(),0);
  assert.equal(await page.locator('article img:not(.mod-icon)').count(),2);
  for(const image of await page.locator('article img').all()) await image.evaluate(img=>img.decode());
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('absorption');
  await page.waitForSelector('.results a[href*="heartsight/"]');
  await page.keyboard.press('Escape');
  await page.goto(root+'?mc=26.3');
  await page.locator('a.guide-link:has-text("Boons & Blights")').click();
  await page.waitForURL('**/afflicta/v/0.1.0-beta.6/?mc=26.3');
  await shot('afflicta');
  assert.equal(await page.locator('.release').innerText(),'0.1.0-beta.6');
  assert((await page.locator('article').innerText()).includes('25%, 50% or 75%'));
  assert.equal(await page.locator('.downloads').count(),0);
  const effects = page.locator('article table').first();
  assert.equal(await effects.locator('tbody tr').count(),7);
  assert.equal(await effects.locator('tbody img').count(),7);
  assert.equal(await effects.locator('thead th').last().innerText(),'How to remove');
  assert((await effects.innerText()).includes('Locks missing health after damage.'));
  assert((await effects.innerText()).includes('Milk unlocks all hearts.'));
  assert((await effects.innerText()).includes('No cure.'));
  assert((await effects.innerText()).includes('Overloaded'));
  assert.doesNotMatch(await effects.innerText(),/\b(?:Regalia|jewelry|rings?|amulets?|Iron Vow|Bodkin)\b/i);
  assert.equal(await effects.locator('a[href*="regalia"]').count(),0);
  assert.equal(await page.locator('article a[href*="regalia/jewelry/"][href*="collection=afflicta"]').count(),1);
  await effects.locator('img').evaluateAll(images=>images.forEach(image=>{image.loading='eager'}));
  await page.waitForFunction(() => [...document.querySelectorAll('article table img')].every(img => img.complete));
  assert(await effects.locator('img').evaluateAll(images=>images.every(image=>image.complete && image.naturalWidth>0)));
  await page.locator('article a[href*="brewing"]').first().click();
  await page.waitForURL('**/afflicta/v/0.1.0-beta.6/brewing/?mc=26.3');
  await shot('brewing');
  assert((await page.locator('article').innerText()).includes('Turtle scute'));
  await page.keyboard.press('/');
  await page.locator('dialog input').fill('Spore Sickness');
  await page.waitForSelector('.results a[href*="afflicta/v/0.1.0-beta.6/mob-attacks"]');
  await page.keyboard.press('Escape');
  await page.goto(root+'?mc=26.4.1');
  assert.equal(await page.locator('a.guide-link:visible:has-text("Boons & Blights")').count(),1);
  assert.equal(await page.locator('a.guide-link:visible:has-text("Regalia")').count(),1);
  assert.equal(await page.locator('a.guide-link:visible:has-text("Heartwatch")').count(),1);
  async function checkLinksForCurrentGuide(slug,mc){
    const id = releases[slug].find(([,games])=>mc in games)[1][mc];
    const panel = page.locator('.downloads');
    assert.equal(await panel.isVisible(),!!id,slug);
    if(id) {
      assert.equal(await panel.locator('.jar').getAttribute('href'),downloads[id].jar);
      assert((await panel.locator('.cf').getAttribute('href')).endsWith('/files/'+downloads[id].curseforge));
    }
  }
  for(const [slug,release,term] of [
    ['player-combat-evolved','0.1.0-alpha.51.3','splash or lingering potion'],
    ['heartsight','0.1.0-beta.1','health.frozen'],
    ['traits-and-tomes','0.1.0-alpha.12','26.4.1'],
    ['afflicta','0.1.0-beta.7','26.4.1']
  ]) {
    await page.goto(root+slug+'/?mc=26.4.1');
    assert.equal(await page.locator('.release').innerText(),release);
    assert.equal(await page.locator('#minecraft').inputValue(),'26.4.1');
    assert((await page.locator('article').innerText()).includes(term),slug);
    await checkLinksForCurrentGuide(slug,'26.4.1');
  }
  for(const route of ['heartsight/','afflicta/configuration/']) {
    await page.goto(root+route+'?mc=26.4');
    if(route==='heartsight/') await page.waitForURL('**/heartsight/v/0.1.0-alpha.11/?mc=26.4');
    await shot('mod-menu');
    assert.equal(await page.locator('#minecraft').inputValue(),'26.4');
    assert.equal(await page.locator('article a[href*="/mod/yacl"]').count(),1);
    await checkLinksForCurrentGuide(route.split('/')[0],'26.4');
  }
  await page.goto(root+'heartsight/?mc=26.4.1');
  await page.locator('.editions a:has-text("alpha.10")').click();
  await page.waitForURL('**/heartsight/v/0.1.0-alpha.10/?mc=26.4.1');
  assert.equal(await page.locator('.release').innerText(),'0.1.0-alpha.10');
  await page.locator('.editions a:has-text("beta.1")').click();
  await page.waitForURL('**/heartsight/?mc=26.4.1');
  assert.deepEqual(errors,[]);
  console.log(width,'passed');
 }
 }finally{await browser.close();srv.close()}
})
