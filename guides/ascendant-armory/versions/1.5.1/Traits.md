# Traits and curses

**Hold Shift** over your gear to see what each of its traits does. Use the tables below to compare traits before you pick one at the anvil.

![Holding Shift shows the conditions, practice counts and cooldowns on a helmet](images/armor-details.png)

## Which traits can my gear get?

- **Swords, axes, spears and maces** use the melee pool. Look for Melee or Both under [Charge](#charge) and [Weapons](#weapons).
- **Bows, crossbows and tridents** use the ranged pool. Look for Ranged or Both in the same tables.
- **Armor** has [its own table](#armor).
- **Tools** use the [shared traits](#shared-traits). Weapons and armor can also get the shared traits that list their pool.

## Reading the numbers

The tables show standard starting values at one star. Stars show [rank](Practice.md), and higher ranks are stronger. Older gear, custom commands and optional Chaos gambling can give different values.

A dodge chance tells you how often an effect might happen. A damage or healing percentage tells you how much changes.

## Charge

These traits build up over several hits. A hit adds charge if it damages the target and leaves it alive. At **100**, the effect triggers and you keep the remainder. For example, 96 plus 10 triggers the effect and leaves 6.

| Trait | Weapons | Charge per hit | Effect |
| --- | --- | ---: | --- |
| Frostbite | Melee | 6.5 | Slowness II for 3 seconds |
| Venom | Both | 6.5 | Poison II for 5 seconds |
| Shock | Both | 6.5 | Weakness for 3 seconds |
| Wither | Both | 5.5 | Wither for 4 seconds |
| Heal Suppress | Both | 5.5 | Halves healing for 4 seconds |
| Pinning | Ranged | 5.5 per critical shot | Slowness VII for 2 seconds |

Pinning only charges on critical shots. Some of these traits pair up for [bonus damage against affected targets](Trait-Synergies.md).

## Weapons

| Trait | Weapons | Effect at rank 1 |
| --- | --- | --- |
| Life Steal | Both | Heal 4% of the HP removed. Taking 5 HP restores 0.20 HP. Absorption and overkill give no extra healing. |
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

Low Health Guard checks your HP before the hit. Emergency Healing checks it after. A combined cap is the most that trait can reduce damage in total.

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

A curse is a harmful trait that takes up a regular slot. Curses can appear on generated gear and stay at their existing strength.

| Curse | Standard penalty | ID |
| --- | --- | --- |
| Frail Health | 1.5% less maximum health | `curse_frail` |
| Sluggish Speed | 1.5% slower movement | `curse_sluggish` |
| Brittle | 0.3 fewer armor points | `curse_brittle` |
| Weak Strikes | 1.5% less attack damage | `curse_weak` |

**To remove one**, use [Chaos Cores](Anvil-Mechanics.md#reroll) at an anvil. They replace traits from the bottom of the list, so use enough to reach the curse. The anvil offers positive replacements.

## Disabling traits

Operators can check IDs with `/ascensioncores info` and exclude them from [future offers](Configuration.md#trait-pools). Existing gear keeps its traits.
