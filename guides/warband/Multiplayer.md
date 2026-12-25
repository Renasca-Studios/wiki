# Playing together

Install Warband and Fabric API on the server. Guests can join without either mod. If your client has Warband's language files, you can read raid warnings and faction reports in Spanish (Spain). Otherwise the server supplies English.

## Splitting a squad's attention

Hit a squad member to draw attention away from a teammate. The squad remembers damage for a while and favors visible attackers. A player already targeted by several members gets a lower score, so another attacker can pull some of them away.

[Search and detection cues](Universal-Behaviors.md) are personal. A teammate can lose their pursuers while you're still being chased. Squads with centers within 48 blocks of one another can share a sighting in the same dimension. The report can travel once and expires 12 seconds after the original observation.

## Fighting near a teammate

With the default settings, the local limit starts at 24 mobs with tactical AI. Each extra living player outside spectator mode adds eight slots. The count covers a box extending 64 blocks horizontally in each direction and 32 vertically from the encounter. Two players allow 32, three allow 40. Ordinary spawns can still appear above this limit.

After a death, Warband reduces the chance of enhanced encounters within 48 blocks of the death site for 45 seconds. The regional difficulty stays in place and surviving mobs can still attack.

> **Private preview for Minecraft 26.3 (1.5.6)**
>
> Each extra player increases the chance of an enhanced encounter once. Creative players and spectators don’t count. The chance caps at 90% during buildup and 50% during rest. The reduction after a death applies after these caps.
>
> A farm check counts each trapped or crowded mob once per scan, even with several people nearby. Mobs still drop their normal loot and XP. Warband’s bonuses return after two clear scans or as soon as you turn off farm checks.

Nearby participants in illager fights can share faction heat and grudges. Each player can check their own standing with `/warband intel`. See [Illager War](Illager-War.md) and [server settings](Configuration.md#multiplayer).
