# Playing together

Only the server needs Warband and Fabric API. Guests can join without either mod.

Players whose client has Warband's language files can read raid warnings and faction reports in Spanish (Spain). Everyone else gets English from the server.

## Splitting a squad's attention

**If a teammate is being chased, hit a squad member and stay visible.** The squad remembers damage for a while and favors attackers it can see. A player already targeted by several members gets a lower score, so you can pull some of them away.

**If you've escaped, check on your team.** [Search and detection cues](Universal-Behaviors.md) are personal. You can lose your pursuers while a teammate is still being chased, or the other way around.

**Watch for a second squad.** Two squads in the same dimension can share a sighting when their centers are within 48 blocks of one another. The report can travel once and expires 12 seconds after the original observation.

## Fighting near a teammate

More players nearby means more mobs can use tactical AI. These are the default limits.

| Players nearby | Tactical mob limit |
| --- | --- |
| One | 24 |
| Two | 32 |
| Three | 40 |

Each extra player adds eight. Only living players outside spectator mode count. The area is a box extending 64 blocks horizontally in each direction and 32 vertically from the encounter.

Ordinary spawns can still appear above this limit.

### After someone dies

Warband reduces the chance of enhanced encounters within 48 blocks of the death site for 45 seconds. Be careful when you go back for items. Surviving mobs can still attack, and the regional difficulty stays in place.

### Shared grudges

Nearby participants in an illager fight can share faction heat and grudges. Each player can check their own standing with `/warband intel`.

See [Illager War](Illager-War.md) for faction rules or [server settings](Configuration.md#multiplayer) to change these defaults.
