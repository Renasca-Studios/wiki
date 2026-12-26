# Loot and drop rates

## Where to look

Core drops and traits on gear roll separately. Each successful core roll gives one core with [default settings](Configuration.md).

| Source | Ascension Core | Chaos Core | Chance an eligible item has traits |
| --- | ---: | ---: | ---: |
| Standard loot | 5% | None | 40% |
| Treasure loot | 20% | 10% | 60% |

**Treasure loot** covers ancient city chests, bastion treasure chests and end city treasure. Buried treasure and shipwreck treasure use standard rates.

**Standard loot** includes Abandoned Camp barrels and both chest types, dungeons, mineshafts, strongholds, temples, outposts, village smithies and trial chambers. Regular and ominous vault rewards each get one Ascension Core roll per reward.

## Hostile mobs

- Each occupied hand or armor slot adds **0.25 percentage points** to the Ascension Core chance. A sword and helmet give a single 0.5% chance.
- Even an unarmed enemy has a separate **0.4% chance** to drop one Chaos Core. Mob drops must be enabled.
- With Warband, mobs at or above difficulty 0.45 can give an Ascension bonus. Squad members add another 0.4 percentage points. Leaders can also give a Chaos bonus. Farm suppression removes the Warband bonus.

> **Private preview for Minecraft 26.3 (1.6.6)**
>
> Only a player’s melee or projectile kill can earn Warband’s extra core rolls. Farm kills still have the ordinary Ascension and Chaos Core chances.

## How rare is gear with three traits?

These odds apply per eligible item. A chest with no equipment cannot produce a three-trait item.

| Traits on the item | Standard | Treasure |
| ---: | ---: | ---: |
| 0 | 60% | 40% |
| 1 | 27.16% | 34.29% |
| 2 | 9.51% | 17.14% |
| 3 | 3.33% | 8.57% |

For each additional trait, the odds are 35% of the preceding count in standard loot and 50% in treasure. Lowering the maximum trait count redistributes the same overall chance across the remaining counts.
