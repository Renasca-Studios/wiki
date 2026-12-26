# The Illager War

Run **`/warband intel`** to see which factions are hunting you. Heat measures how much attention you've drawn. A grudge belongs to a particular survivor.

When a faction sends a war patrol or crusade, nearby players get a 12-minute break from its assaults. A crusade also delays the next crusade for 30 minutes. Personal bounties and heat stay separate.

## Factions

| Faction | In a fight | Rival |
| --- | --- | --- |
| Black Horn | Closes quickly on distant targets | Pale Axe |
| Pale Axe | Sends bruisers straight at the front line | Black Horn |
| Red Ledger | Keeps marksmen and ranged leaders in a firing line | Ash Banner |
| Ash Banner | Brings marksmen and support closer and uses fire in raids | Red Ledger |
| Iron Choir | Sends attackers wide around the flank | None |

Kills in a faction's own territory draw more heat. Each gain gives you five minutes before that faction's heat starts falling by one point per minute. Logging out pauses the timer. Killing named members of a rival faction can also help. A rival patrol can intercept a revenge party or join a raid against the raiders.

> **Private preview for Minecraft 26.3 (1.5.6)**
>
> When rival illagers turn on each other, both melee hits and arrows can hurt their opponent. Squadmates and bystanders still have friendly-fire protection. Ash Banner raiders can set you on fire only when they deal damage.
>
> Faction heat goes to the killer and anyone who damaged that illager in the previous 30 seconds. Those same players share the faction reset for killing a Warmarshal. Witnesses remember the killer, even on the first kill if a notable illager or a group of three saw it.
>
> Every ten seconds, your group can face one new encounter. Crusades take priority, followed by revenge parties, bounty hunters and patrols. Even solo, a patrol gives you 12 minutes before the same faction can send a crusade.
>
> A crusade with more than eight attackers splits into two squads approaching from different directions. The total number stays the same. Each squad waits six seconds between orders.
>
> When a bounty hunter survives a killing blow, it gains Strength I for eight seconds.

## Vindicators

A Vindicator with an axe comes straight at you, even when its faction orders a flank or a firing line. A captain can still mark you with Glowing and give nearby allies Speed and Strength while closing in.

During a raid, a Vindicator already attacking you keeps swinging while you’re in sight and within axe range. If you step out of reach, it can turn toward a villager or iron golem.

## Mansions and outposts

A woodland mansion is a faction seat. Look for its **Warmarshal**. Even a resident already in a squad can become the leader. An equipped evoker can lead in place, and a resident you named keeps its name. Defeating the Warmarshal breaks the seat. Further cleanup kills there won't create fresh heat or grudges. The defeated seat stays broken after a restart.

A pillager outpost is a camp. It has a garrison but no Warmarshal. By default the minimum [difficulty](Difficulty.md) is 1.0 at seats and 0.50 at camps. Illager recruits keep custom weapons and their existing weapon drop chances. Warband can still fill an empty hand or enchant an ordinary matching weapon.

## Survivors and revenge

If a named illager escapes, it can lead a patrol back to the site of the fight. Check its scar with `/warband intel`. How you killed its allies can change the gear or resistance it brings next time.

| Attack | Possible adaptation |
| --- | --- |
| Fire | Fire immunity |
| Arrows | Projectile Protection helmet |
| Melee | Knockback resistance |
| Explosions | Blast Protection chestplate |

Nearby participants can share the consequences. Grudges survive player death. A Game Master can [clear a faction's records](Commands.md) for one player.

## Bounty hunters

High heat can bring a hunter carrying a crossbow and a sword. Watch for a weapon swap at close range, one revival, and a pause around corners. Hunters can reach high ground with wind charges or temporary pillars. The pillars expire.

Hunters drop emeralds and XP bottles, with a chance at a golden apple, diamond or ominous bottle. Patrol captains and Warmarshals can leave faction banners.

## Protecting animals during a raid

Move pets and livestock away from the fight. If raiders can't find nearby villagers or iron golems, they can attack animals, including named, leashed and tamed ones. Set `raidPredationEnabled=false` to disable this behavior. High-omen raids can also bring a bounty hunter on the final wave.

[Goat horns and golems](Iron-Golems.md) | [Faction settings](Configuration.md#illager-war) | [Modded illagers and structures](Compatibility.md)
