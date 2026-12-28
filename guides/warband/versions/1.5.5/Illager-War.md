# The Illager War

Run **`/warband intel`** to see which factions are hunting you.

- **Heat** measures how much attention you've drawn from a faction.
- **A grudge** belongs to one particular survivor.

After a faction sends a war patrol or crusade, nearby players get a 12-minute break from its assaults. A crusade also delays the next crusade for 30 minutes. Personal bounties and heat stay separate from these breaks.

## Factions

Knowing the faction tells you how its squad will fight.

| Faction | In a fight | Rival |
| --- | --- | --- |
| Black Horn | Closes quickly on distant targets | Pale Axe |
| Pale Axe | Sends bruisers straight at the front line | Black Horn |
| Red Ledger | Keeps marksmen and ranged leaders in a firing line | Ash Banner |
| Ash Banner | Brings marksmen and support closer and uses fire in raids | Red Ledger |
| Iron Choir | Sends attackers wide around the flank | None |

### How do I lose heat?

Stay online and stop adding to it. Five minutes after your last gain, that faction's heat starts falling by one point per minute. Logging out pauses the timer.

Killing named members of a rival faction can also help. Kills in a faction's own territory draw more heat.

Rivals sometimes do the fighting for you. A rival patrol can intercept a revenge party or join a raid against the raiders.

## Vindicators

Be ready for melee. A Vindicator with an axe comes straight at you, even when its faction orders a flank or a firing line. A captain can still mark you with Glowing and give nearby allies Speed and Strength while closing in.

During a raid, a Vindicator already attacking you keeps swinging while you're in sight and within axe range. If you step out of reach, it can turn toward a villager or iron golem.

## Mansions and outposts

| Place | Faction role | Leader | Default minimum [difficulty](Difficulty.md) |
| --- | --- | --- | --- |
| Woodland mansion | Seat | Warmarshal | 1.0 |
| Pillager outpost | Camp with a garrison | No Warmarshal | 0.50 |

**In a mansion, look for the Warmarshal.** Defeating it breaks the seat. Further cleanup kills there won't create fresh heat or grudges, and the seat stays broken after a restart.

Even a resident already in a squad can become the Warmarshal. An equipped evoker can lead in place, and a resident you named keeps its name.

Illager recruits keep custom weapons and their existing weapon drop chances. Warband can still fill an empty hand or enchant an ordinary matching weapon.

## Survivors and revenge

A named illager that escapes can lead a patrol back to the site of the fight. Check its scar with `/warband intel`.

How you killed its allies can change the gear or resistance it brings next time. Consider switching your attack for the rematch.

| Attack | Possible adaptation |
| --- | --- |
| Fire | Fire immunity |
| Arrows | Projectile Protection helmet |
| Melee | Knockback resistance |
| Explosions | Blast Protection chestplate |

Nearby participants can share the consequences, and dying doesn't clear a grudge. A Game Master can [clear a faction's records](Commands.md) for one player.

## Bounty hunters

High heat can bring a hunter carrying a crossbow and a sword. Watch for these moves.

- It swaps weapons at close range.
- It can revive once.
- It pauses around corners.
- It can reach high ground with wind charges or temporary pillars. The pillars expire.

Hunters drop emeralds and XP bottles, with a chance at a golden apple, diamond or ominous bottle. Patrol captains and Warmarshals can leave faction banners.

High-omen raids can also bring a bounty hunter on the final wave.

## Protecting animals during a raid

Move pets and livestock away from the fight. Raiders that can't find nearby villagers or iron golems can attack animals, including named, leashed and tamed ones.

Server owners can disable this with `raidPredationEnabled=false`.

For more help, see [Goat horns and golems](Iron-Golems.md), [Faction settings](Configuration.md#illager-war) or [Modded illagers and structures](Compatibility.md).
