# Upgrading to 1.6.6

**Back up your world and configuration before updating.** Gear with four or five traits is permanently cut down to three when you log in or pick it up. This includes unlocked items with four gold dots in 1.6.1.

Install [matching files](Compatibility.md) on the server and every client.

| What you have now | What happens |
| --- | --- |
| Gear with four or five traits | It [keeps three traits](#which-traits-survive) and is locked with an Ascendant effect. |
| Unascended gear with up to three traits | It [stays editable](#gear-with-up-to-three-traits) and keeps its rolls and practice. |
| Five-star traits | They [become four-star traits](#what-happens-to-five-stars). |
| Deadly Precision, Emergency Healing or Stamina | They are [replaced or renamed](#moving-from-165). |

## Which traits survive?

An item with four or five traits converts in this order.

1. Armory keeps your existing Ascendant effect and any traits it requires.
2. It fills the remaining slots up to three. Traits with the most stars go first, then those with the most progress toward the next star, then those in the earlier slot.
3. The three traits keep their original order, rolls and charge. The four-star limit applies after selection. **All other traits are lost.**
4. If the item had no Ascendant effect, it gains the [first eligible effect in the table](Trait-Synergies.md#which-effects-can-i-choose) for free.

For example, a sword with Cryoexecution keeps Frostbite and Execution Damage even if they each have only one star. The highest-ranked remaining trait takes the last spot.

Four red dots mark the permanent lock. You can still train, repair and enchant the gear, but you can’t reroll or donate its traits.

## Example from an older world

This chestplate had four traits before the update.

![A chestplate before conversion with three stars on Low Health Guard, two on Emergency Healing, one on Evasion and four on Effect Resist](images/armor-ranks.png)

| Before | After |
| --- | --- |
| Low Health Guard, three stars | Kept |
| Emergency Healing, two stars | Becomes Natural Regeneration with two stars, because the chestplate already has Low Health Guard |
| Evasion, one star | Lost, because it has the fewest stars |
| Effect Resist, four stars | Kept |
| No Ascendant effect | Gains Reprisal for free |

In the older tooltip below, Low Health Guard has 34 of the 60 hits it needs for its next star. After conversion you’ll see **34/100**, because the fourth star now takes 100 hits.

![Older chestplate tooltip showing 34 of 60 hits for Low Health Guard](images/armor-details.png)

## Gear with up to three traits

If the item isn’t Ascendant, you can keep changing it as usual.

- Adding or [replacing one trait](Anvil-Mechanics.md#reroll) costs one matching core and five levels.
- With three traits, you can [choose an Ascendant effect](Anvil-Mechanics.md#make-it-ascendant) for one more Ascension Core and 12 levels.
- Donated traits that used to be inactive become active when the gear enters your inventory.

## What happens to five stars?

**Four stars is the new maximum**, so five-star traits become four-star traits. Your rolls and stored charge stay intact.

Below four stars, you keep the number of uses you’ve earned toward the [next star](Practice.md). At four stars the progress bar disappears.

Charged traits build charge twice as fast at the same rank. Armory’s Shock is now called [Enfeeble](Traits.md#charge). It still applies Weakness and works with Wither for Stormbreaker.

## Moving from 1.6.5

- **Deadly Precision** becomes [Pursuit](Trait-Synergies.md). Your weapon keeps its traits, stars and Ascendant lock.
- **Emergency Healing** becomes [Low Health Guard or another unused defensive trait](Traits.md#armor). The replacement keeps its stars, progress and relative roll strength.
- **Stamina** now appears as [Endurance](Traits.md). The roll and stars stay the same.
- The grindstone still disenchants gear. You can no longer salvage it for cores.

## If you played 1.6.0

Matching pairs no longer deal extra damage automatically. The older tooltip below shows Cryoexecution from two traits alone. In 1.6.6, you need to add a third trait and choose Cryoexecution at the anvil.

![Older sword tooltip showing the automatic Cryoexecution bonus from Frostbite and Execution Damage](images/traits.png)

## Earlier versions

Minecraft 26.1 through 26.2 still use Armory 1.5.1 and its old tier rules. Expect these changes when you move to 1.6.6.

- Enchanting follows Minecraft’s usual rules, even on plain gear.
- Old per-upgrade prices and enchantment limits have no effect.
- The first load updates the old default Ascension Core drop settings. [Review the new defaults](Configuration.md).
