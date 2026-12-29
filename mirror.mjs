// Publish only the player pages. Keep one source of truth in guides/.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const root=path.resolve(process.argv[2]||'../wiki.wiki');
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
assert.equal(git('remote','get-url','origin'),'https://github.com/Renasca-Studios/wiki.wiki.git');
assert.equal(git('status','--porcelain'),'','Review existing wiki edits first.');
const site='https://renasca-studios.github.io/wiki/';
const wiki='https://github.com/Renasca-Studios/wiki/wiki/';
const mods=['regalia','afflicta','traits-and-tomes','player-combat-evolved','heartsight','warband','dreambound','culltag','neofactum','ascendant-armory','tamekind'];
const home=['# Renasca Wiki','',`[Search the website](${site}) | [Browse every ring and amulet](${site}regalia/jewelry/)`,''];
const sidebar=[`[All guides](${wiki})`,''];
for(const mod of mods){
  if(mod==='ascendant-armory'){
    home.push('## Older mods','');
    sidebar.push('','**Older mods**','');
  }
  const dir=path.join('guides',mod);
  const read=name=>fs.readFileSync(path.join(dir,name),'utf8').replaceAll('\r\n','\n').trim();
  const title=read('Home.md').split('\n')[0].replace(/^# /,'').trim();
  const slug=file=>mod+(file==='Home.md'?'':'-'+file.slice(0,-3).toLowerCase());
  sidebar.push(`- [${title}](${wiki}${mod})`);
  const heading=['ascendant-armory','tamekind'].includes(mod)?'###':'##';
  home.push(`${heading} [${title}](${wiki}${mod})`,'');
  const pageList=[];
  for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.md'))){
    const content=read(file).replace(/\]\(([^)\n]+)\)/g,(_,target)=>{
      if(target.startsWith('https:')||target.startsWith('#'))return ']('+target+')';
      const [name,hash]=target.split('#');
      assert(fs.existsSync(path.join(dir,name)),target);
      const url=name.endsWith('.md')?wiki+slug(name):site+mod+'/'+name;
      return ']('+url+(hash?'#'+hash:'')+')';
    });
    const section=content.split('\n')[0].replace(/^# /,'').trim();
    if(file!=='Home.md')pageList.push(`[${section}](${wiki}${slug(file)})`);
    const link=site+mod+'/'+(file==='Home.md'?'':file.slice(0,-3).toLowerCase()+'/');
    fs.writeFileSync(path.join(root,slug(file)+'.md'),content+`\n\n[View on the website](${link}) | [${title}](${wiki}${mod})\n`);
  }
  if (pageList.length) home.push(pageList.join(' | '),'');
  else home.push(read('Home.md').split('\n\n')[1],'');
}
for(const [file,lines] of [['Home',home],['_Sidebar',sidebar]])fs.writeFileSync(path.join(root,file+'.md'),lines.join('\n').trim()+'\n');

fs.writeFileSync(path.join(root,'lifelines.md'),'# Heartwatch\n\n[Open the Heartwatch guide]('+wiki+'heartsight).\n');
