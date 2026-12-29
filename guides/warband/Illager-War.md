# The Illager War

Run **`/warband intel`** to see which factions are hunting you. The report shows two things.

- **Heat** is how much attention you've drawn from a faction.
- **A grudge** belongs to one particular survivor who remembers you.

## Factions

| Faction | In a fight | Rival |
| --- | --- | --- |
| Black Horn | Closes quickly on distant targets | Pale Axe |
| Pale Axe | Sends bruisers straight at the front line | Black Horn |
| Red Ledger | Keeps marksmen and ranged leaders in a firing line | Ash Banner |
| Ash Banner | Brings marksmen and support closer and uses fire in raids | Red Ledger |
| Iron Choir | Sends attackers wide around the flank | None |

### Who gets the blame?

Killing an illager adds heat for the killer and anyone who damaged it in the previous 30 seconds. Kills in a faction's own territory draw more.

Witnesses remember the killer. Even a first kill counts if a notable illager or a group of three saw it.

### Losing heat

Stay out of trouble with that faction for five minutes. Its heat then falls by one point per minute, and each new gain starts the five minutes again. The timer pauses while you're logged out.

Killing named members of a rival faction can also help. Killing a Warmarshal gives a faction reset to the killer and anyone who damaged it in the previous 30 seconds.

### Rival factions

A rival patrol can intercept a revenge party, or join a raid to fight the raiders. When rivals turn on each other, both melee hits and arrows can hurt their opponent. Squadmates and bystanders still have friendly-fire protection.

Ash Banner raiders can set you on fire only when they deal damage.

## Encounters

Your group can face one new encounter every ten seconds. If several are possible, Warband picks in this order.

1. Crusades
2. Revenge parties
3. Bounty hunters
4. Patrols

A crusade with more than eight attackers splits into two squads that approach from different directions. The total number stays the same. Each squad waits six seconds between orders.

### How long is the break between attacks?

After a faction sends a war patrol or crusade, your group gets a 12-minute break from its assaults. This applies to solo players too. A crusade also delays the next crusade for 30 minutes. Personal bounties and heat are separate from these breaks.

## Vindicators

Expect a Vindicator with an axe to come straight at you, even when its faction orders a flank or a firing line. A captain can mark you with Glowing and give nearby allies Speed and Strength while it closes in.

During a raid, a Vindicator already attacking you keeps swinging while you're in sight and within axe range. Step out of reach and it can turn toward a villager or iron golem.

## Mansions and outposts

A **woodland mansion** is a faction seat, led by a **Warmarshal**. Even a resident already in a squad can become the leader. An equipped evoker can lead in place, and a resident you named keeps its name.

Kill the Warmarshal to break the seat. Clearing out the remaining illagers there won't create fresh heat or grudges, and the seat stays broken after a restart.

A **pillager outpost** is a camp. It has a garrison but no Warmarshal.

By default, the minimum [difficulty](Difficulty.md) is 1.0 at seats and 0.50 at camps. Illager recruits keep custom weapons and their existing weapon drop chances. Warband can still fill an empty hand or enchant an ordinary matching weapon.

## Survivors and revenge

A named illager that escapes can lead a patrol back to the site of the fight. Run `/warband intel` to check its scar. The way you killed its allies can change the gear or resistance it brings next time, so consider switching weapons.

| Attack | Possible adaptation |
| --- | --- |
| Fire | Fire immunity |
| Arrows | Projectile Protection helmet |
| Melee | Knockback resistance |
| Explosions | Blast Protection chestplate |

Dying doesn't clear a grudge. A Game Master can [clear a faction's records](Commands.md) for one player.

## Bounty hunters

High heat can bring a bounty hunter carrying a crossbow and a sword.

- It can switch to melee at close range and pause at corners.
- It reaches high ground with wind charges or temporary pillars.
- It can survive one killing blow and gain **Strength I for eight seconds**, so stay on guard after the finishing hit.

**Private preview 1.5.8-dev.5 for Fabric 26.4.1.**

Hunters drop emeralds and Bottles o' Enchanting, with a chance at a golden apple or diamond. Patrol captains and Warmarshals can leave faction banners.

## Protecting animals during a raid

Move pets and livestock away from the fight. When raiders can't find nearby villagers or iron golems, they can attack animals, including named, leashed and tamed ones. Servers can turn this off with `raidPredationEnabled=false`.

High-omen raids can also bring a bounty hunter on the final wave.

## Related guides

- [Goat horns and golems](Iron-Golems.md)
- [Faction settings](Configuration.md#illager-war)
- [Modded illagers and structures](Compatibility.md)
