# Anvil and grindstone

Put the gear you want to keep on the **left**. Hover over the result to compare traits. You can preview choices for free. Taking the output applies your choice.

| Right slot | Result | Survival cost |
| --- | --- | --- |
| Ascension Core | Add one trait | 1 core and 5 levels |
| Ascension Core with three-trait gear | Choose a permanent Ascendant effect | 1 core and 12 levels |
| Chaos Core | Replace one selected trait | 1 core and 5 levels |
| Matching gear | Donate a trait if no repair or enchantment merge takes priority | The donor and one level per trait on it |

## Add a trait

Use **Previous trait** and **Next trait** above the anvil to compare up to three choices. With a keyboard, press **Tab** to focus a button, then **Enter** or **Space**. The first offer favors an available [synergy partner](Trait-Synergies.md). Removing and reinserting the same item keeps the offers.

![Anvil with a choice of traits above the item slots](images/upgrade.png)

Every supported material can take up to three traits by default. If the anvil shows no result, check the item’s trait count, the [server limit](Configuration.md) and whether any unused traits remain in its pool. A single available choice needs no arrows.

## Reroll

Suppose your sword has Frostbite, Weak Strikes and Execution Damage. You can replace the middle curse and keep the other two.

1. Put **Chaos Cores** in the right slot. The last trait is selected initially.
2. Use the **top arrows** to select **Replace Weak Strikes**. Check the name before moving on.
3. Use the **bottom arrows** to choose a new positive trait. Hover over the output to check it.
4. Take the sword. Only **one** Chaos Core is consumed, even from a full stack.

![Chaos Core selection at the anvil](images/chaos.png)

The replacement starts at **one star with zero progress and charge**. The other traits keep their stars, progress and charge. Replace any curses before you [make the item Ascendant](#make-it-ascendant).

## Trait donation

Use two items of the exact same type, such as two diamond swords. Both must have traits and neither may be locked. If the left item has room, it takes the first trait from the right that it lacks. The donated trait starts at one star and works immediately. The donor is consumed.

Repairs and enchantment merges take priority. A repair that costs too much stays blocked.

## Make it Ascendant

Put a three-trait item on the left and an **Ascension Core** on the right. You can do this at any star rank. If more than one [Ascendant effect](Trait-Synergies.md) is available, use the arrows to compare them.

**Permanently locks rerolls** means taking the result locks all three traits and your chosen effect forever. It costs **one core and 12 levels**. Close the anvil without taking the item to cancel.

Four red clusters flash as the item becomes Ascendant. Four red dots on the icon mark the locked item. You can still earn stars, repair it, enchant it and use a grindstone. Chaos Cores and trait donations no longer work.

## Disenchant without losing the item

Take the **regular grindstone output** to remove removable enchantments. You keep the item, its traits and training. A grindstone cannot remove a curse trait or undo an Ascendant choice.

## Salvage

**Salvage destroys the entire item**, including its enchantments and traits.

1. Put the gear alone in the top grindstone slot.
2. Select **Salvage...** to review the refund.
3. Choose **Cancel** to keep the item or **Destroy item** to accept. Make room for any returned cores first.

| Paid additions | Ascension Cores returned by default | Survival XP points |
| ---: | ---: | ---: |
| 1 | 0 | 27 |
| 2 | 1 | 55 |
| 3 | 1 | 82 |
| 4 (older gear only) | 2 | 110 |

Each paid Ascension Core addition counts once. Traits from new loot, donations, Creative upgrades, Chaos replacements and the final Ascendant upgrade add no credit. For example, if you find a sword with one trait and pay for two more, you recover one core and 55 XP by default.

The button appears only when there is a refund to collect. Salvage works at level zero. Each paid addition counts as 55 XP points, the cost of reaching five levels from zero. You recover half the total, rounded down, regardless of your current level. Creative players receive no XP. [Older gear](Tiers.md) has a separate rule for missing payment records.
