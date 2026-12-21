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

## How rare is gear with four traits?

These odds apply per eligible item. A chest with no equipment cannot produce a four-trait item.

| Traits on the item | Standard | Treasure |
| ---: | ---: | ---: |
| 0 | 60% | 40% |
| 1 | 26.40% | 32% |
| 2 | 9.24% | 16% |
| 3 | 3.23% | 8% |
| 4 | 1.13% | 4% |

For each additional trait, the odds are 35% of the preceding count in standard loot and 50% in treasure. Lowering the maximum trait count redistributes the same overall chance across the remaining counts. Traits that come with new loot add no [salvage credit](Anvil-Mechanics.md#salvage).
