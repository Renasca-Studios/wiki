# Anvil mechanics

Put the gear you want to change in the **left** slot. What you place on the right decides what happens. Hover over the result to check its price and traits before you take it.

| Right slot | Result | XP levels |
| --- | --- | --- |
| Ascension Cores | Raise the tier by one | [Tier price](Tiers.md#cost-table) |
| Chaos Cores | Replace traits from the bottom up | Current tier per trait |
| Same type of leveled item | Donate one trait if no repair or enchantment merge takes priority | Donor’s tier |
| Empty, with no rename | In 1.5.0 only, taking the cores destroys the gear | Current tier |

To strip enchantments or recover cores, use the grindstone. See [disenchanting](#disenchant-without-losing-the-item) and [salvage](#salvage).

## Level up

1. Put your gear on the left and enough Ascension Cores for the [next tier](Tiers.md#cost-table) on the right.
2. If the upgrade can add a trait, click **Previous trait** and **Next trait** to compare up to three offers. On a keyboard, press **Tab** to focus a button, then **Enter** or **Space**.
3. Take the result with the trait you want.

The first offer favors an available [synergy partner](Trait-Synergies.md). Closing and reopening the anvil gives you the same offers.

**No trait buttons?** Check these causes.

- You may not meet the [price](Tiers.md).
- A donated trait may already occupy the next slot.
- The server may have too few distinct traits available.

## Reroll

Each Chaos Core replaces one trait, starting with the last on the list. You pay your item’s current tier in XP levels for each trait replaced.

Say your tier 3 sword has Frostbite, Execution Damage and a curse, in that order.

- **One Chaos Core** replaces the curse and costs three levels.
- **Two Chaos Cores** also replace Execution Damage and cost six levels.

Replacements are different, positive traits from your item’s pool, and they start at one star. Traits you leave alone keep their ranks and practice. If too few replacements are available, try fewer cores.

## Trait donation

You can move a trait between two leveled items of the exact same type, such as two diamond swords. **The item on the right is consumed.**

1. Put the item you want to keep on the left. It needs an open trait slot, and a future slot counts.
2. Put the donor on the right. Armory picks its first trait that the left item lacks.
3. Pay XP levels equal to the donor’s tier.

The donated trait starts fresh. If it lands in a future slot, it stays dormant until that tier unlocks.

Repairs and enchantment merges take priority over donation. If a vanilla repair costs too much, it stays blocked.

## Disenchant without losing the item

Place your enchanted gear in the grindstone and take the **regular output**. You keep the item, tier, traits and training. The grindstone takes off removable enchantments only, and a curse trait stays on the gear.

## Salvage

**Salvage permanently destroys the item**, including its name, enchantments, traits and practice. Use it only if you want cores and XP back.

1. Make room in your inventory for all the cores.
2. Place the item in the top grindstone slot. Leave the lower slot empty.
3. Choose **Salvage...** to see the refund. You can still press **Cancel**.
4. Choose **Destroy item** to accept the refund and lose the item.

On **1.5.0**, taking the core refund from an anvil destroys the item immediately. Remove the item from the input slot to keep it.

| Gear | Honed | Empowered | Ascendant | Mythic | Divine |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cores returned | 0 | 2 | 10 | 26 | 58 |
| XP points returned in Survival (1.5.1) | 8 | 28 | 64 | 120 | 200 |

In 1.5.1 you can salvage at level zero, and your own level never changes the refund. A Divine item returns the same 200 XP at level 50 as at level zero. Creative players receive no XP.

The refund comes from the server’s upgrade prices. Each tier’s price is converted to XP points starting from zero. You get half the total, rounded down.

## Trait ranks

Use gear in Survival to earn [rank stars](Practice.md). Every active positive trait trains on the same qualifying use.
