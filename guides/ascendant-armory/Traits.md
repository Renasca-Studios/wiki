# Traits and curses

**Hold Shift** over gear to see what each trait does. Stars show [rank](Practice.md). A dodge chance tells you how often an effect might happen. A damage or healing percentage tells you how much changes.

The tables show standard starting values at one star. Older gear, custom commands and optional Chaos gambling can give different values. Swords, axes, spears and maces use the melee pool. Bows, crossbows and tridents use the ranged pool.

## Charge

A hit that damages a target and leaves it alive adds charge. At **100**, the effect triggers and you keep the remainder. A standard one-star Frostbite gains 13 per hit, so hit eight slows the target and leaves 4 charge. Pinning only charges on critical shots.

> **Private preview for Minecraft 26.3 (1.6.6)**
>
> Killing hits also add charge. If a kill fills the meter, it shows **100/100** until your next qualifying hit leaves the target alive. You can save one activation and keep the excess charge from the hit that filled the meter. Pinning still requires a critical shot.
>
> Heal Suppress lasts 80 game ticks. Pausing the world now pauses the effect.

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
| Overcharge Damage | Ranged | In 1.6.5, deal 14% more damage on critical shots. |

> **Private preview for Minecraft 26.3 (1.6.6)**
>
> **Searing** works on melee and ranged weapons. If the target was already burning when the hit landed, deal **5%, 10%, 15% or 20%** extra damage at one through four stars. Only hits against burning hostile mobs earn [practice](Practice.md) for Searing. A hit that starts a fire won’t qualify on its own.
>
> **Chain Damage** starts over when you switch weapons or targets. Only hits with the trait build the streak.
>
> **Overcharge Damage** applies when you hold a fully drawn bow, a ready trident or a loaded crossbow for **one extra second** before firing. Keep the same crossbow in the same hand. A critical hit alone no longer triggers Overcharge. From the start of a bow draw, that’s two seconds with an ordinary bow or 1.5 seconds with Regalia’s Quickstring.
>
> With **Overcharge Damage** and **Critical Damage** at one star, an overcharged shot gets 14% extra damage. A critical shot gets 17.5%. A shot that does both gets **31.5%**.

## Armor

> **Private preview for Minecraft 26.3 (1.6.6)**
>
> **Emergency Healing** is gone from armor, loot and anvil offers. Existing gear converts on login, pickup or equip. You get **Low Health Guard** in the same slot. If you have it already, you get the first unused trait from Natural Regeneration, Melee Resistance, Max Health, Effect Resist and Sneak Guard, in that order.
>
> Evasion and damage guards can’t protect you from the void or other damage that bypasses invulnerability.
>
> You keep the stars, progress and relative strength of the roll. Other traits and the Ascendant lock stay intact. Regalia’s [Second Wind Ring](https://renasca-studios.github.io/wiki/regalia/jewelry/#second-wind) now offers the healing effect separately.
>
> Stamina is now called Endurance. Existing gear keeps its rolls and stars. This trait affects hunger only. It leaves Combat Evolved’s stamina bar alone.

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

| Trait | Gear | Effect at rank 1 |
| --- | --- | --- |
| Experience Bonus | All four pools | Gain 12.5% more XP from orbs. |
| Jump Height | All four pools | Gain 12.5% upward jump speed. |
| Sprint Speed | All four pools | Sprint 6.5% faster. |
| Stealth | All four pools | Reduce detection range by 0.65 blocks. |
| Repair Discount | All four pools | Reduce anvil repair costs by 10%. |
| Natural Regeneration | Armor and tools | Recover 12.5% more HP from natural healing. |
| Endurance (Stamina in 1.6.5) | Armor and tools | Raises the threshold for losing saturation or food from 4 to 4.4 exhaustion points. |

## Curses

Cursed traits take up regular slots. They can appear on generated gear and stay at their existing strength. The anvil offers positive replacements until you lock the item. Use [one Chaos Core](Anvil-Mechanics.md#reroll) and five XP levels. Choose the curse with the top arrows and a replacement with the bottom arrows.

| Curse | Standard penalty | ID |
| --- | --- | --- |
| Frail Health | 1.5% less maximum health | `curse_frail` |
| Sluggish Speed | 1.5% slower movement | `curse_sluggish` |
| Brittle | 0.3 fewer armor points | `curse_brittle` |
| Weak Strikes | 1.5% less attack damage | `curse_weak` |

## Disabling traits

Operators can check IDs with `/ascensioncores info` and exclude them from [future offers](Configuration.md#trait-pools). Existing gear keeps its traits.
