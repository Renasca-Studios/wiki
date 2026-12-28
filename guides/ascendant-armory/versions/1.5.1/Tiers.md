# Tiers and prices

Each tier gives your gear one active trait slot in **1.5.1**, whatever the item is made of. A tier 1 iron sword can have one five-star trait. At tier 5 it has room for five.

A tier opens the slot. [Using the item](Practice.md) earns the stars, and all active positive traits train together.

## Cost table

Each row is the price of that one upgrade.

| Upgrade to | Ascension Cores | XP levels | Trait slots in 1.5.1 | Enchantment slots |
| --- | ---: | ---: | ---: | ---: |
| 1. Honed | 1 | 2 | 1 | 1 |
| 2. Empowered | 4 | 4 | 2 | 2 |
| 3. Ascendant | 16 | 6 | 3 | 3 |
| 4. Mythic | 32 | 8 | 4 | 4 |
| 5. Divine | 64 | 10 | 5 | 5 |

Taking fresh gear all the way to Divine costs **117 cores and 30 levels** across five upgrades. Servers can [change these prices](Configuration.md#anvil-and-gear).

## Why is a trait slot empty or inactive?

- A [donated trait](Anvil-Mechanics.md#trait-donation) can fill a future slot. It starts working at the tier shown on its tooltip.
- If your server limits the available traits, some slots may stay empty.

## Enchantment slots

By default, upgrade fresh gear before you enchant it. Each tier allows one distinct non-curse enchantment.

Gear that already exceeds the cap can still be repaired or renamed. Operators can turn the rule off with `enableEnchantmentSlots=false`.

## Upgrading from 1.5.0

Your original rolls, star progress and charge stay on the item.

A Divine iron sword with three traits has two open slots in 1.5.1. When you load it, Armory fills them with one-star traits if the pool has enough choices. Smithing a Divine diamond sword into netherite keeps all five traits.

## Material limits in 1.5.0

**These limits apply to 1.5.0 only.** In that version, the material caps how many traits an item can hold. The item’s tier also sets the maximum number of stars per trait.

| Maximum traits | Gear |
| ---: | --- |
| 1 | Wood, gold, leather |
| 2 | Stone, copper, chainmail, bow |
| 3 | Iron, crossbow |
| 4 | Diamond, turtle shell helmet, trident |
| 5 | Netherite, mace |

Next, see [how to earn stars](Practice.md) or browse [traits and curses](Traits.md).
