# Warband

Mobs can share targets, flank you and retreat. Local difficulty changes which tactics they use.

## Core systems
- [Difficulty](Difficulty.md) - how the 0.0..1.0 scalar is derived and what it scales
- [Squad System](Squad-System.md) - roles, leadership, morale, tiered intelligence
- [Universal Behaviors](Universal-Behaviors.md) - things every stamped smart mob can do: retreat, regroup, investigate, call backup, arrow-miss perception, sun shelter
- [Multiplayer](Multiplayer.md) - threat memory, area smart budgets, death mercy, shared squad intel
- [Commands](Commands.md) - debug and admin inspection commands
- [Configuration](Configuration.md) - important config keys and tuning presets
- [Compatibility](Compatibility.md) - supported integrations and structure tags

## Mob families
- [Zombies and Drowned](Zombies-and-Drowned.md) (includes zombified piglins and husks)
- [Skeletons](Skeletons.md) (skeleton, stray, wither skeleton)
- [Spiders](Spiders.md) (spider, cave spider)
- [Creepers](Creepers.md)
- [Endermen](Endermen.md)
- [Piglins](Piglins.md)
- [Hoglins](Hoglins.md) (hoglin, zoglin)
- [Slimes](Slimes.md) (slime, magma cube)
- [Blazes and Witches](Blazes-and-Witches.md)
- [Phantoms](Phantoms.md)
- [Extended Mobs](Extended-Mobs.md) - guardian, shulker, ghast, ravager, warden

## Faction war
- [Illager War](Illager-War.md) - five factions, doctrines, strongholds, grudges, bounty hunters, rivalries

## Bosses and allies
- [Bosses](Bosses.md) - Wither and Ender Dragon phase abilities
- [Iron Golems and Snow Golems](Iron-Golems.md)

## Reading the tables
Each mob page lists the tactics that mob can receive, with the difficulty threshold at which the tactic is rolled in. A mob may carry several tactics at once and chooses which to act on per situation. All numbers refer to the normalized difficulty scalar (`0.0 = vanilla calm`, `1.0 = maximum`).

Tactics can be disabled by name with `disabledTactics`, and `debugTacticLogs=true` logs executions for balance testing.
