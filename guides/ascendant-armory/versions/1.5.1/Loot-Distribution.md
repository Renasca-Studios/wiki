# Loot and drop rates

Ancient cities, bastion treasure and end cities have the best odds for cores and tiered gear. They are also the only loot locations listed here that give Chaos Cores.

## Where to look

These are the [default settings](Configuration.md#loot) for new loot. Core drops and gear upgrades roll separately. Items already left in a container keep their original stats.

| Source | Ascension Cores | Chaos Core | Chance each eligible item has a tier |
| --- | --- | --- | --- |
| Standard loot | 25% for 1–2 | None | 40% |
| Treasure loot | 50% for 1–4 | 10% for one | 60% |

**Treasure loot** comes from three places.

- Ancient city chests
- Bastion treasure chests
- End city treasure

**Standard loot** includes these places.

- Abandoned Camp barrels and both chest types
- Dungeons, mineshafts, strongholds, temples and outposts
- Village smithies
- Trial chambers
- Buried treasure and shipwreck treasure, despite their names

Regular and ominous vault rewards each get one core roll per reward.

## Hostile mobs

Mob drops must be enabled.

- **Ascension Cores** depend on equipment. Each occupied hand or armor slot adds a **1.5% chance** to drop 1–2 cores. A mob with a sword and helmet has a single 3% chance.
- **Chaos Cores** have a separate **0.4% chance** to drop one, even from an unarmed enemy.

### Warband mobs

With Warband, mobs at or above difficulty 0.45 can give an Ascension bonus. Squad members add another 0.4 percentage points. Leaders can also give a Chaos bonus. Farm suppression removes the Warband bonus.

## How rare is Divine gear?

About 0.39% of eligible items in standard loot are Divine, and 1.94% in treasure loot. These odds apply to **one eligible piece of gear** from the sources above. A chest with no gear cannot produce a Divine item.

| Result | Standard | Treasure |
| --- | ---: | ---: |
| No tier | 60.00% | 40.00% |
| Honed | 26.14% | 30.97% |
| Empowered | 9.15% | 15.48% |
| Ascendant | 3.20% | 7.74% |
| Mythic | 1.12% | 3.87% |
| Divine | 0.39% | 1.94% |

### How the tier is picked

The game first decides whether the item has a tier. It then picks from the available tiers with weights `1, q, q², q³, q⁴`.

Each higher tier is 35% as common as the one below it in standard loot and 50% as common in treasure. If a server lowers the maximum tier, those odds are redistributed across the remaining tiers.
