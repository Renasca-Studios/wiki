# Traits and curses

Look up your gear below to see which traits it can have. In game, **hold Shift** over an item to see what its own traits do.

| Gear | Where to look |
| --- | --- |
| Swords, axes, spears and maces | Melee traits under [Charge](#charge) and [Weapons](#weapons) |
| Bows, crossbows and tridents | Ranged traits under [Charge](#charge) and [Weapons](#weapons) |
| Armor | [Armor](#armor) |
| Any of the four pools, including tools | [Shared traits](#shared-traits) |

The tables show standard values at one star. Older gear, custom commands and optional Chaos gambling can give different values. Stars show a trait's [rank](Practice.md).

A dodge chance tells you how often an effect might happen. A damage or healing percentage tells you how much changes.

## Charge

These traits build up over several hits, then trigger at **100** charge. Any charge over 100 carries over.

A hit adds charge if it damages the target and leaves it alive. A standard one-star Frostbite gains 13 per hit, so hit eight slows the target and leaves 4 charge. Pinning only charges on critical shots.

| Trait | Weapons | Charge per hit at 1 star | At 4 stars | Effect |
| --- | --- | ---: | ---: | --- |
| Frostbite | Melee | 13 | 32.5 | Slowness II for 3 seconds |
| Venom | Both | 13 | 32.5 | Poison II for 5 seconds |
| Enfeeble | Both | 13 | 32.5 | Weakness for 3 seconds |
| Wither | Both | 11 | 27.5 | Wither for 4 seconds |
| Heal Suppress | Both | 11 | 27.5 | Halves healing for 4 seconds |
| Pinning | Ranged, critical shots only | 11 | 27.5 | Slowness VII for 2 seconds |

**Enfeeble** used to be called Shock. It still applies vanilla Weakness and pairs with Wither for [Stormbreaker](Trait-Synergies.md). Afflicta’s [Shock](https://renasca-studios.github.io/wiki/afflicta/combat/) is a separate effect.

## Weapons

"Both" means the trait can appear on melee and ranged weapons.

| Trait | Weapons | Effect at rank 1 |
| --- | --- | --- |
| Life Steal | Both | Heal 4% of the HP removed. Taking 5 HP restores 0.20 HP. Absorption and overkill give no extra healing. |
| Critical Chance | Melee | With Player Combat Evolved, each star adds 3 percentage points to your chance of a critical hit. |
| Critical Damage | Both | Deal 17.5% more damage on critical hits. |
| Opening Damage | Both | Deal 7.5% more damage if the target has at least 99% HP. |
| Execution Damage | Both | Deal 13% more damage if the target has 35% HP or less. |
| Ambush Damage | Both | Deal 13% more damage from behind. |
| Armor Shred | Both | Ignore 0.45 armor points. |
| Toughness Shred | Both | Ignore 0.225 armor toughness points. |
| Reach | Melee | Reach 0.2 blocks farther. |
| Attack Speed | Melee | Gain 0.1 attack speed points. |
| Chain Damage | Melee | Deal 2% more damage per consecutive prior hit on the same target, up to five stacks. |
| Overcharge Damage | Ranged | Deal 14% more damage on critical shots. |

## Armor

Where a combined cap is listed, that's the most you can get from the trait in total.

| Trait | Effect at rank 1 |
| --- | --- |
| Evasion | A 1.25% chance to dodge all damage from a hit. |
| Low Health Guard | If you have 35% HP or less **before** a hit, take 8.5% less damage. Combined cap of 60%. |
| Emergency Healing | If you survive with 30% HP or less **after** a hit, recover 3.5% of max HP. All pieces share a 30-second cooldown. |
| Sneak Guard | Take 7% less damage when sneaking. Combined cap of 50%. |
| Standstill Guard | Take 10% less damage while standing still. Combined cap of 50%. |
| Melee Resistance | Take 4% less melee damage. Combined cap of 50%. |
| Effect Resist | Harmful effects last 7% less time. |
| Max Health | Gain 0.4 HP. |
| Tamed Resistance | Your tamed animals take 0.2 less damage. |
| Consuming Speed | Eat and drink 6.5% faster. |

## Shared traits

The four pools are melee, ranged, armor and tools.

| Trait | Gear | Effect at rank 1 |
| --- | --- | --- |
| Experience Bonus | All four pools | Gain 12.5% more XP from orbs. |
| Jump Height | All four pools | Gain 12.5% upward jump speed. |
| Sprint Speed | All four pools | Sprint 6.5% faster. |
| Stealth | All four pools | Reduce detection range by 0.65 blocks. |
| Repair Discount | All four pools | Reduce anvil repair costs by 10%. |
| Natural Regeneration | Armor and tools | Recover 12.5% more HP from natural healing. |
| Stamina | Armor and tools | Gain 0.4 stamina points before exertion increases hunger. |

## Curses

A curse is a harmful trait that can appear on generated gear. It takes up a regular slot and never gets stronger or weaker.

| Curse | Standard penalty | ID |
| --- | --- | --- |
| Frail Health | 1.5% less maximum health | `curse_frail` |
| Sluggish Speed | 1.5% slower movement | `curse_sluggish` |
| Brittle | 0.3 fewer armor points | `curse_brittle` |
| Weak Strikes | 1.5% less attack damage | `curse_weak` |

### Remove a curse

You can swap a curse for a positive trait at any time before you lock the item. It costs [one Chaos Core](Anvil-Mechanics.md#reroll) and five XP levels.

1. Put the gear on the left of an anvil and the Chaos Core on the right.
2. Choose the curse with the top arrows.
3. Choose its replacement with the bottom arrows, then take the item.

## Disabling traits

Operators can check IDs with `/ascensioncores info` and exclude them from [future offers](Configuration.md#trait-pools). Existing gear keeps its traits.
