# Traits and curses

Find your gear below to see which traits it can have. To check an item you already own, hover over it and **hold Shift**.

- **Swords, axes, spears and maces** use the melee traits in [Charge](#charge) and [Weapons](#weapons), plus [shared traits](#shared-traits).
- **Bows, crossbows and tridents** use the ranged traits in [Charge](#charge) and [Weapons](#weapons), plus [shared traits](#shared-traits).
- **Armor** uses [armor traits](#armor) and [shared traits](#shared-traits).
- **Tools** use [shared traits](#shared-traits).

The tables show standard values at one star. Traits get stronger as they earn [stars](Practice.md). Older gear, custom commands and optional Chaos gambling can give different values.

A dodge chance tells you how often an effect might happen. A damage or healing percentage tells you how much changes.

## Charge

These traits apply an effect after several hits. Each hit that deals damage adds charge, including killing blows. At **100**, the effect triggers on a target that survives the hit.

| Trait | Weapons | Charge per hit at 1 star | At 4 stars | Effect |
| --- | --- | ---: | ---: | --- |
| Frostbite | Melee | 13 | 32.5 | Slowness II for 3 seconds |
| Venom | Both | 13 | 32.5 | Poison II for 5 seconds |
| Enfeeble | Both | 13 | 32.5 | Weakness for 3 seconds |
| Wither | Both | 11 | 27.5 | Wither for 4 seconds |
| Heal Suppress | Both | 11 | 27.5 | Halves healing for 4 seconds |
| Pinning | Ranged, critical shots only | 11 | 27.5 | Slowness VII for 2 seconds |

You keep any charge above 100. A standard one-star Frostbite gains 13 per hit, so the eighth hit slows the target and leaves 4 charge.

**What if a kill fills the meter?** It shows **100/100** until your next qualifying hit leaves the target alive. You can save one activation and keep the excess charge from the hit that filled the meter.

**Pinning** only charges on critical shots.

**Heal Suppress** lasts 80 game ticks. Pausing the world now pauses the effect.

**Enfeeble** used to be called Shock. It still applies vanilla Weakness and pairs with Wither for [Stormbreaker](Trait-Synergies.md). Boons & Blights’s [Shock](https://renasca-studios.github.io/wiki/afflicta/combat/) is a separate effect.

## Weapons

These traits work without charge. Searing, Chain Damage and Overcharge Damage have extra rules below the table.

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
| Overcharge Damage | Ranged | Deal 14% more damage after holding a ready weapon for one extra second. |
| Searing | Both | Deal 5% more damage to a target that’s already on fire. |

### Searing

Set the target on fire first. Searing then adds **5%, 10%, 15% or 20%** damage at one through four stars.

Only hits against hostile mobs that are already burning earn [practice](Practice.md) for Searing. The hit that starts the fire doesn’t count on its own.

### Chain Damage

Keep hitting the same target with the same weapon. The streak starts over when you switch either one, and only hits with the trait build it.

### Overcharge Damage

Hold a fully drawn bow, a ready trident or a loaded crossbow for **one extra second** before firing. With a crossbow, keep the same one in the same hand. A critical hit alone no longer triggers Overcharge.

From the start of the draw, that takes two seconds with an ordinary bow or 1.5 seconds with Regalia’s Quickstring.

Overcharge Damage adds together with Critical Damage. With both at one star, you get these bonuses.

- An overcharged shot deals 14% extra damage.
- A critical shot deals 17.5% extra damage.
- A shot that does both deals **31.5%** extra damage.

## Armor

Evasion and damage guards can’t protect you from the void or other damage that bypasses invulnerability.
| Trait | Effect at rank 1 |
| --- | --- |
| Evasion | A 1.25% chance to dodge all damage from a hit. |
| Low Health Guard | If you have 35% HP or less **before** a hit, take 8.5% less damage. Combined cap of 60%. |
| Sneak Guard | Take 7% less damage when sneaking. Combined cap of 50%. |
| Standstill Guard | Take 10% less damage while standing still. Combined cap of 50%. |
| Melee Resistance | Take 4% less melee damage. Combined cap of 50%. |
| Effect Resist | Harmful effects last 7% less time. |
| Max Health | Gain 0.4 HP. |
| Tamed Resistance | Your tamed animals take 0.2 less damage. |
| Consuming Speed | Eat and drink 6.5% faster. |

### What happened to Emergency Healing?

It becomes **Low Health Guard** when you log in, pick up the armor or equip it. If the armor already has Low Health Guard, it gets the first unused trait from this list.

1. Natural Regeneration
2. Melee Resistance
3. Max Health
4. Effect Resist
5. Sneak Guard

The replacement keeps its stars, progress and relative roll strength. Other traits and the Ascendant lock stay intact.

If you want healing after a hit, try Regalia’s [Second Wind Ring](https://renasca-studios.github.io/wiki/regalia/jewelry/#second-wind).

## Shared traits

“All four pools” means melee weapons, ranged weapons, armor and tools.

| Trait | Gear | Effect at rank 1 |
| --- | --- | --- |
| Experience Bonus | All four pools | Gain 12.5% more XP from orbs. |
| Jump Height | All four pools | Gain 12.5% upward jump speed. |
| Sprint Speed | All four pools | Sprint 6.5% faster. |
| Stealth | All four pools | Reduce detection range by 0.65 blocks. |
| Repair Discount | All four pools | Reduce anvil repair costs by 10%. |
| Natural Regeneration | Armor and tools | Recover 12.5% more HP from natural healing. |
| Endurance | Armor and tools | Raises the threshold for losing saturation or food from 4 to 4.4 exhaustion points. Older versions call this Stamina. |

## Curses

Curses can appear on generated gear. Each one takes up a regular trait slot and stays at its existing strength.

To remove a curse, replace it at an anvil with [one Chaos Core](Anvil-Mechanics.md#reroll) and five XP levels. Choose the curse with the top arrows and a positive trait with the bottom arrows. Do this before you make the item Ascendant, because the lock is permanent.

| Curse | Standard penalty | ID |
| --- | --- | --- |
| Frail Health | 1.5% less maximum health | `curse_frail` |
| Sluggish Speed | 1.5% slower movement | `curse_sluggish` |
| Brittle | 0.3 fewer armor points | `curse_brittle` |
| Weak Strikes | 1.5% less attack damage | `curse_weak` |

## Disabling traits

Operators can keep a trait out of [future offers](Configuration.md#trait-pools). Run `/ascensioncores info` to find its ID. Gear that already has the trait keeps it.
