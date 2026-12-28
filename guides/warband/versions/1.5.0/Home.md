# Warband

Warband makes hostile mobs fight as groups. They can share targets, flank you and retreat. Local difficulty decides which tactics they use, so the same mob can fight very differently in two parts of your world.

If you are new, read [Difficulty](Difficulty.md) and then [Squad System](Squad-System.md). To check the area you are standing in, run `/warband difficulty`.

## Core systems
- [Difficulty](Difficulty.md) explains why an area is getting harder and what the 0.0 to 1.0 scale changes.
- [Squad System](Squad-System.md) covers roles, leaders, morale and which mobs are smarter than others.
- [Universal Behaviors](Universal-Behaviors.md) covers what many mobs can do, including retreating, regrouping, investigating, calling backup, reacting to missed arrows and sheltering from the sun.
- [Multiplayer](Multiplayer.md) explains who mobs target in a group, how many get tactical AI, how squads share information and what happens after a death.
- [Commands](Commands.md) lists the inspection, admin and debug commands.
- [Configuration](Configuration.md) lists important config keys and tuning presets.
- [Compatibility](Compatibility.md) covers supported mods and structure tags.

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
- [Extended Mobs](Extended-Mobs.md) (guardian, shulker, ghast, ravager, warden)

## Faction war
- [Illager War](Illager-War.md) covers the five factions, their doctrines and strongholds, grudges, bounty hunters and rivalries.

## Bosses and allies
- [Bosses](Bosses.md) covers the Wither and Ender Dragon phase abilities.
- [Iron Golems and Snow Golems](Iron-Golems.md) covers the upgrades your defenders receive.

## Reading the tables
Each mob page lists the tactics that mob can receive. The threshold is the difficulty at which a tactic becomes available, on a scale where `0.0` is vanilla calm and `1.0` is the maximum. The tables shorten difficulty to `diff`.

A mob may carry several tactics at once and picks one to suit the situation.

To turn a tactic off, add its name to `disabledTactics`. To log tactics as they run for balance testing, set `debugTacticLogs=true`.
