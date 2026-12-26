# Upgrading to 1.6.6

**Back up your world and configuration before updating.** Four- and five-trait gear converts permanently when you log in or pick it up. This includes unlocked items with four gold dots in 1.6.1. Install [matching files](Compatibility.md) on the server and every client.

## Moving from 1.6.5

- **Deadly Precision** becomes [Pursuit](Trait-Synergies.md). Your weapon keeps its traits, stars and Ascendant lock.
- **Emergency Healing** becomes [Low Health Guard or another unused defensive trait](Traits.md#armor). The replacement keeps its stars, progress and relative roll strength.
- **Stamina** now appears as [Endurance](Traits.md). The roll and stars stay the same.
- The grindstone still disenchants gear. You can no longer salvage it for cores.

## What happens to five stars?

**Four stars is the new maximum.** Five-star traits become four-star traits. Your rolls and stored charge stay intact. Below four stars, you keep the number of uses you’ve earned toward the [next star](Practice.md). At four stars the progress bar disappears.

Armory’s Shock is now [Enfeeble](Traits.md#charge). It still applies Weakness and works with Wither for Stormbreaker. Charged traits build charge twice as fast at the same rank.

## Which traits survive?

1. Armory keeps your existing Ascendant effect and any traits it requires.
2. It fills the remaining slots up to three, favoring the most stars, then the most progress toward the next star, then the earlier slot.
3. The three traits keep their original order, rolls and charge. The four-star limit applies after selection. **All other traits are lost.**
4. If the item had no Ascendant effect, it gains the [first eligible effect in the table](Trait-Synergies.md#which-effects-can-i-choose) for free.

For example, a sword with Cryoexecution keeps Frostbite and Execution Damage even if they each have only one star. The highest-ranked remaining trait takes the last spot.

Four red dots mark the permanent lock. You can still train, repair and enchant the gear. You can no longer reroll or donate its traits.

## Example from an older world

The chestplate below had four traits. Evasion has the fewest stars, so it disappears. Emergency Healing becomes Natural Regeneration because this chestplate already has Low Health Guard. It keeps its two stars. The chestplate also keeps Effect Resist and gains Reprisal for free.

![A chestplate before conversion with three stars on Low Health Guard, two on Emergency Healing, one on Evasion and four on Effect Resist](images/armor-ranks.png)

In this older tooltip, Low Health Guard has 34 of the 60 hits needed for its next star. After conversion, you’ll see **34/100**. The fourth star now takes 100 hits.

![Older chestplate tooltip showing 34 of 60 hits for Low Health Guard](images/armor-details.png)

## Gear with up to three traits

Unascended gear stays editable and keeps its rolls and practice. Previously inactive donated traits become active when the gear enters your inventory. Adding or [replacing one trait](Anvil-Mechanics.md#reroll) costs one matching core and five levels. Once you have three traits, you can [choose an Ascendant effect](Anvil-Mechanics.md#make-it-ascendant) for one more Ascension Core and 12 levels.

## If you played 1.6.0

Matching pairs no longer deal extra damage automatically. The older tooltip below shows Cryoexecution from two traits alone. In 1.6.6, add a third trait and choose Cryoexecution at the anvil.

![Older sword tooltip showing the automatic Cryoexecution bonus from Frostbite and Execution Damage](images/traits.png)

## Earlier versions

Minecraft 26.1 through 26.2 still use Armory 1.5.1 and its old tier rules. When moving to 1.6.6, enchanting follows Minecraft’s usual rules even on plain gear. Old per-upgrade prices and enchantment limits have no effect. The first load updates the old default Ascension Core drop settings. [Review the new defaults](Configuration.md).
