# Anvil and grindstone

Put the gear you want to keep in the **left** anvil slot. What you put on the right decides what happens to it.

| Right slot | Result | Survival cost |
| --- | --- | --- |
| Ascension Core | Add one trait | 1 core and 5 levels |
| Ascension Core with three-trait gear | Choose a permanent Ascendant effect | 1 core and 12 levels |
| Chaos Core | Replace one selected trait | 1 core and 5 levels |
| Matching gear | Donate a trait if no repair or enchantment merge takes priority | The donor and one level per trait on it |

Previewing is free. Hover over the result to compare traits. You only pay when you take the item out.

## Add a trait

1. Put your gear on the left and an **Ascension Core** on the right.
2. Compare up to three offers with **Previous trait** and **Next trait** above the anvil.
3. Take the item to accept the trait you're viewing.

![Anvil with a choice of traits above the item slots](images/upgrade.png)

The first offer favors an available [synergy partner](Trait-Synergies.md). Taking the same item out and putting it back won't change the offers.

On a keyboard, press **Tab** to focus a button, then **Enter** or **Space** to use it.

### Why is there no result?

Every supported material can hold up to three traits by default. Check these if the output slot stays empty.

- The item may already have as many traits as the [server limit](Configuration.md) allows.
- Its trait pool may have no unused traits left.

If you see a result without arrows, only one choice is available.

## Reroll

A **Chaos Core** replaces one trait and leaves the others alone. Say your sword has Frostbite, Weak Strikes and Execution Damage, and you want to get rid of the curse in the middle.

1. Put **Chaos Cores** in the right slot. The last trait is selected at first.
2. Use the **top arrows** until you see **Replace Weak Strikes**. Check the name before moving on.
3. Use the **bottom arrows** to pick a new positive trait. Hover over the output to check it.
4. Take the sword. This uses **one** Chaos Core, even from a full stack.

![Chaos Core selection at the anvil](images/chaos.png)

The new trait starts at **one star with zero progress and charge**. Your other traits keep their stars, progress and charge.

Replace any curses before you [make the item Ascendant](#make-it-ascendant). You can't do it afterward.

## Trait donation

You can move a trait between two items of the exact same type, such as two diamond swords. Both need traits and neither can be locked.

The left item takes the first trait from the right that it lacks, as long as it has room. The donated trait works immediately and starts at one star. **The donor is consumed.**

Repairs and enchantment merges take priority over donation. A repair that costs too much stays blocked.

## Make it Ascendant

This is the final upgrade for a three-trait item. You can do it at any star rank for **one core and 12 levels**.

1. Put the three-trait item on the left and an **Ascension Core** on the right.
2. If several [Ascendant effects](Trait-Synergies.md) are available, compare them with the arrows.
3. Take the result to accept, or close the anvil without taking it to cancel.

**Permanently locks rerolls** means all three traits and your chosen effect are locked forever once you take the item.

| After locking | Allowed? |
| --- | --- |
| Earn stars, repair, enchant or use a grindstone | Yes |
| Use a Chaos Core or donate traits | No |

Four red clusters flash when the item becomes Ascendant. Its icon then shows four red dots.

## Disenchant without losing the item

Take the **regular grindstone output**. It strips the removable enchantments and leaves you with the item, its traits and its training.

A grindstone can't remove a curse trait or undo an Ascendant choice.

## Salvage

**Salvage destroys the entire item**, including its enchantments and traits.

1. Put the gear alone in either grindstone slot.
2. Make room in your inventory for any returned cores.
3. Select **Salvage...** to review the refund.
4. Choose **Destroy item** to accept or **Cancel** to keep the item.

| Traits | Ascension Cores returned by default | Survival XP points |
| ---: | ---: | ---: |
| 1 | 0 | 27 |
| 2 | 1 | 55 |
| 3 | 1 | 82 |
| 4 (older gear only) | 2 | 110 |

### What affects the refund?

Only the trait count matters. Found and added traits count equally, so a sword you found with two traits pays the same as one you upgraded twice. Stars, rerolls and the Ascendant effect add nothing extra. [Converted gear](Tiers.md) keeps its fourth credit if it had one.

Each trait is worth 55 XP before the refund. You get half the total, rounded down. You can salvage at level zero. Creative players receive no XP.
