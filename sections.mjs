const admin = ['Developers','Commands','Configuration','Compatibility','Mod-Compatibility','Datapack-Tags','Troubleshooting'];
const sections = {
  afflicta: [['Survival','Combat','Brewing','Mob-Attacks']],
  warband: [
    ['Combat & tactics', 'Difficulty','Squad-System','Universal-Behaviors','Siege-and-Repairs','Multiplayer'],
    ['Overworld mobs', 'Zombies-and-Drowned','Skeletons','Creepers','Spiders','Slimes','Phantoms','Iron-Golems'],
    ['Raids & bosses', 'Illager-War','Bosses'],
    ['Other mobs', 'Blazes-and-Witches','Hoglins','Piglins','Endermen','Extended-Mobs']
  ],
  'ascendant-armory': [
    ['Upgrading gear','Cores','Anvil-Mechanics','Loot-Distribution','Tiers'],
    ['Traits & training','Traits','Practice','Trait-Synergies','Advancements']
  ],
  dreambound: [['Saving gear','How-It-Works','Rules-and-Edge-Cases','Multiplayer']],
  tamekind: [['Animal behavior','How-It-Works']],
  culltag: [['Visibility','How-It-Works']]
};

export function navigation(guide, file, link) {
  const groups = sections[guide.id];
  if (!groups) return guide.files.map(link).join('');
  const unused = new Set(guide.files);
  unused.delete('Home');
  const items = [link('Home')];
  for (const [heading,...keys] of [...groups,['Setup & commands',...admin]]) {
    const members = keys.filter(key=>unused.delete(key));
    if (!members.length) continue;
    if (members.length===1) {
      items.push(link(members[0]));
      continue;
    }
    const open = members.includes(file) || (file==='Home' && items.length===1);
    items.push(`<details${open?' open':''}><summary>${heading.replaceAll('&','&amp;')}</summary>${members.map(link).join('')}</details>`);
  }
  if (unused.size) throw Error('Uncategorized pages in '+guide.id+': '+[...unused].join(', '));
  return items.join('');
}
