# Squad System

Above difficulty 0.20, mobs can spawn as squads that share a target and split into roles. Kill the leader to break the squad. The others run for about 8 seconds before they steady themselves and attack again.

## Roles

| Role | Behavior |
|------|----------|
| **Leader** | Crowned for the first member of a squad at diff >=0.40. Its death triggers a routing window for the rest of the squad (morale collapses, ~8 seconds of running before the squad steadies and re-engages). |
| **Bruiser** | Closes distance, soaks hits, presses the assault. Default role for melee mobs. |
| **Marksman** | Anything with a ranged attack. Kites, breaks line of sight, seeks elevation. |
| **Support** | Heals or buffs squadmates (e.g. witches in illager invasions). Kites with the marksmen. |

You may see `Skirmisher` in save data. It is kept for compatibility, is no longer assigned procedurally and behaves like Marksman.

## Tiered intelligence

Warband sorts stamped mobs into two families. A mob's family tells you whether it will charge or try to outmaneuver you.

### Simple family
- Zombies (not Drowned)
- Spiders
- Slimes and Magma Cubes
- Hoglins and Zoglins

These mobs commit to the fight. They follow the squad's target, stay near squadmates, call backup when hurt and investigate where you were last seen. They do **not** kite, flank, break line of sight or retreat.

### Smart family
- Drowned
- Skeletons (and Strays)
- Piglins
- Illagers
- Endermen
- Witches
- Blazes
- Phantoms
- Most extended mobs (Guardian, Shulker, etc.)

These mobs have everything the simple family does. They can also kite, flank, break line of sight and use tactics specific to their type. Retreating at low health is part of this kit, but [Universal Behaviors](Universal-Behaviors.md) limits it to illagers, piglins and drowned.

## What a squad shares

Break line of sight to make a squad search for you. It remembers your last-known position for about 12 seconds after losing sight.

While it is active, a squad keeps track of the following.

- **Members** of the squad.
- **Visible target**, refreshed every 5 ticks from what squadmates can see.
- **Last-known position** of that target.
- **Morale**, which drops when the leader falls and recovers while a leader is alive.
- **Routing**, which begins when the leader dies.
- **Backup cooldown**, which leaves 30 seconds between calls for reinforcements.
- **Threat pressure** in multiplayer, so the squad can choose between visible players without dogpiling one forever.

This information exists only while the game is running and is not saved. Active squads can pass your last-known position to each other if they are close enough to plausibly hear or see the fight.

## Squad formation

A naturally spawned mob that is eligible must first pass the squad-chance roll. Warband then does one of two things.

- **Joins an existing squad.** The squad must be within 18 blocks and from a similar mob family. The chance is about 45% from difficulty 0.35.
- **Starts a new squad.** From difficulty 0.45, a new squad also spawns 2-5 extra members of the same type.

The squad chance climbs from `naturalSquadChanceMin` at difficulty 0.20 to `naturalSquadChanceMax` at 0.70. The defaults are 0.35 and 0.60.

## Cap

Warband limits the number of tactical mobs to prevent runaway lag.

- **In solo play, or with multiplayer features off**, the limit is `maxSmartMobsPerPlayer` near the closest player.
- **With multiplayer features on**, the limit applies to the area and grows by `multiplayerSmartMobsPerExtraPlayer` for each additional nearby active player.

Mobs over the limit still spawn, with vanilla behavior and stat changes only.
