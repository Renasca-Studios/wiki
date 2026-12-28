# Playing together

Only the server needs Warband and Fabric API. Guests can join without either mod.

Raid warnings and faction reports appear in English by default. To read them in Spanish (Spain), your client needs Warband's language files.

## Splitting a squad's attention

If a squad is focused on your teammate, hit one of its members. The squad remembers damage for a while and favors attackers it can see. A player already targeted by several members gets a lower score, so you can pull some of them away.

[Search and detection cues](Universal-Behaviors.md) are personal. Your teammate may have lost their pursuers while you're still being chased.

Squads can also share a sighting if their centers are within 48 blocks of each other in the same dimension. The report can travel once and expires 12 seconds after the original observation.

## Fighting near a teammate

### More players, more tactical mobs

By default, the local limit is 24 mobs with tactical AI for one player. Each extra living player outside spectator mode adds eight, so two players allow 32 and three allow 40.

The count covers a box reaching 64 blocks from the encounter in each horizontal direction and 32 blocks vertically. Ordinary spawns can still appear above the limit.

Each extra player also increases the chance of an enhanced encounter once. Creative players and spectators don't count. The chance caps at 90% during buildup and 50% during rest.

### After someone dies

For 45 seconds, enhanced encounters are less likely within 48 blocks of the death site. This reduction applies after the caps above.

Take care when you return for your items. The regional difficulty stays in place and surviving mobs can still attack.

### Sharing faction heat

Killing an illager gives faction heat to the killer and anyone who hurt it in the last 30 seconds. Run `/warband intel` to check your own standing, and see [Illager War](Illager-War.md) for how to lose heat.

### Mob farms

A farm check counts each trapped or crowded mob once per scan, however many people are nearby. Mobs keep their normal loot and XP. Warband's bonuses return after two clear scans, or as soon as farm checks are turned off.

Server owners can adjust group fights in the [multiplayer settings](Configuration.md#multiplayer).
