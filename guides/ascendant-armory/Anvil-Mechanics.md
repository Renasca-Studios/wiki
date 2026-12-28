# Anvil and grindstone

At an anvil, the gear you want to keep goes on the **left**. What you put on the right decides what happens to it.

| Right slot | Result | Survival cost |
| --- | --- | --- |
| Ascension Core | Add one trait | 1 core and 5 levels |
| Ascension Core with three-trait gear | Choose a permanent Ascendant effect | 1 core and 12 levels |
| Chaos Core | Replace one selected trait | 1 core and 5 levels |
| Matching gear | Donate a trait if no repair or enchantment merge takes priority | The donor and one level per trait on it |

Previews are free. Hover over the result to compare traits. You only pay when you take the item out.

## Add a trait

1. Put your gear on the left and an **Ascension Core** on the right.
2. Use **Previous trait** and **Next trait** above the anvil to compare up to three choices.
3. Take the item to apply the trait you’re looking at.

![Anvil with a choice of traits above the item slots](images/upgrade.png)

If a [synergy partner](Trait-Synergies.md) for your current traits is available, the first offer favors it. Taking the item out and putting it back won’t change the offers.

To use the keyboard, press **Tab** to focus a button, then **Enter** or **Space**.

### Why is there no result?

Every supported material can hold up to three traits by default. If the output is empty, check these in order.

- How many traits the item already has
- The trait limit in the [server settings](Configuration.md)
- Whether its trait pool has any unused traits left

If only one trait is available, you’ll see the result without needing the arrows.

## Reroll

A **Chaos Core** replaces one trait and leaves the others alone. Say your sword has Frostbite, Weak Strikes and Execution Damage, and you want to get rid of the curse in the middle.

1. Put **Chaos Cores** in the right slot. The last trait is selected initially.
2. Use the **top arrows** to select **Replace Weak Strikes**. Check the name before moving on.
3. Use the **bottom arrows** to pick the new positive trait. Hover over the output to check it.
4. Take the sword. This uses **one** Chaos Core, even if you put in a full stack.

![Chaos Core selection at the anvil](images/chaos.png)

The new trait starts at **one star with zero progress and charge**. The traits you kept don’t lose any stars, progress or charge.

Replace any curses before you [make the item Ascendant](#make-it-ascendant). You can’t reroll it afterward.

## Trait donation

You can move a trait from a spare item onto your main one. This consumes the spare.

Donation works when all of these are true.

- Both items are exactly the same type, such as two diamond swords.
- Both have traits, and neither is locked.
- The left item has a free trait slot.
- The right item has a trait the left one lacks.

The left item takes the first trait from the right that it doesn’t already have. The donated trait starts at one star and works immediately.

If the two items can be repaired or have their enchantments merged, the anvil does that instead. A repair that costs too much stays blocked.

## Make it Ascendant

Once your gear has three traits, you can give it one permanent [Ascendant effect](Trait-Synergies.md) for **one Ascension Core and 12 levels**. Any star rank will do.

1. Put the three-trait item on the left and an **Ascension Core** on the right.
2. If several effects are available, use the arrows to compare them.
3. Take the item to confirm. To cancel, close the anvil without taking it.

The **Permanently locks rerolls** warning means that taking the result locks all three traits and your chosen effect forever.

| After the upgrade | Allowed? |
| --- | --- |
| Earn more stars | Yes |
| Repair or enchant | Yes |
| Use a grindstone | Yes |
| Use Chaos Cores | No |
| Donate traits | No |

Four red clusters flash as the item becomes Ascendant. From then on, four red dots on its icon mark it as locked.

## Disenchant your gear

A grindstone removes ordinary enchantments and gives the usual enchantment XP. Take the output to keep the item, its Armory traits and their progress.

The grindstone won’t remove curse traits or your Ascendant choice. To get rid of a curse trait, [replace it with a Chaos Core](#reroll) before the item is locked.

Armory 1.6.6 removes the Salvage button and its settings.
