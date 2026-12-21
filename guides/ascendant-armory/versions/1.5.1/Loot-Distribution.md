# Loot and drop rates

## Where to look

These are the [default settings](Configuration.md) for new loot. Core drops and gear upgrades roll separately.

| Source | Ascension Cores | Chaos Core | Chance each eligible item has a tier |
| --- | --- | --- | --- |
| Standard loot | 25% for 1–2 | None | 40% |
| Treasure loot | 50% for 1–4 | 10% for one | 60% |

**Treasure loot** means ancient city chests, bastion treasure chests and end city treasure. Buried treasure and shipwreck treasure use standard rates.

**Standard loot** includes Abandoned Camp barrels and both chest types, dungeons, mineshafts, strongholds, temples, outposts, village smithies and trial chambers. Regular and ominous vault rewards each get one core roll per reward. Items already left in a container keep their original stats.

## Hostile mobs

- An enemy has a **1.5% chance per occupied hand or armor slot** to drop 1–2 Ascension Cores. A sword and helmet give a single 3% chance.
- Even an unarmed enemy has a separate **0.4% chance** to drop one Chaos Core. Mob drops must be enabled.
- With Warband, mobs at or above difficulty 0.45 can give an Ascension bonus. Squad members add another 0.4 percentage points. Leaders can also give a Chaos bonus. Farm suppression removes the Warband bonus.

## How rare is Divine gear?

These odds apply to **one eligible piece of gear** from the tables above. A chest with no gear cannot produce a Divine item.

| Result | Standard | Treasure |
| --- | ---: | ---: |
| No tier | 60.00% | 40.00% |
| Honed | 26.14% | 30.97% |
| Empowered | 9.15% | 15.48% |
| Ascendant | 3.20% | 7.74% |
| Mythic | 1.12% | 3.87% |
| Divine | 0.39% | 1.94% |

The game first decides whether the item has a tier. It then picks from the available tiers with weights `1, q, q², q³, q⁴`. Each higher tier is 35% as common as the one below it in standard loot and 50% as common in treasure. Lowering the maximum tier redistributes those odds across the remaining tiers.
