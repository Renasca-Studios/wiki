# Upgrading to 1.6.5

**Back up your world and configuration before updating.** Gear with four or five traits converts permanently when you log in or pick it up, and it loses every trait beyond three. This includes unlocked items with four gold dots in 1.6.1.

Install [matching files](Compatibility.md) on the server and every client.

| Your old gear | What happens |
| --- | --- |
| Up to three traits, not Ascendant | Stays editable and keeps its rolls and practice |
| Four or five traits | Keeps three traits and becomes Ascendant |
| Any trait with five stars | Drops to four stars |

## What happens to five stars?

**Four stars is the new maximum.** Five-star traits become four-star traits. Your rolls and stored charge stay intact.

Traits below four stars keep the uses you've earned toward the [next star](Practice.md). At four stars the progress bar disappears.

Charged traits now build charge twice as fast at the same rank. Armory’s Shock is now called [Enfeeble](Traits.md#charge). It still applies Weakness and works with Wither for Stormbreaker.

## Which traits survive?

1. Armory keeps your existing Ascendant effect and any traits it requires.
2. It fills the remaining slots up to three. The most stars win, then the most progress toward the next star, then the earlier slot.
3. The three traits keep their original order, rolls and charge. The four-star limit applies after selection. **All other traits are lost.**
4. If the item had no Ascendant effect, it gains the [first eligible effect in the table](Trait-Synergies.md#which-effects-can-i-choose) for free.

For example, a sword with Cryoexecution keeps Frostbite and Execution Damage even if they each have only one star. The highest-ranked remaining trait takes the last spot.

### Can I still change converted gear?

Four red dots mark the permanent lock. You can train, repair and enchant the item. You can't reroll or donate its traits.

[Salvage](Anvil-Mechanics.md#salvage) counts your active traits and preserves any existing fourth credit on converted gear.

## Example from an older world

This chestplate has four traits.

![A chestplate before conversion with three stars on Low Health Guard, two on Emergency Healing, one on Evasion and four on Effect Resist](images/armor-ranks.png)

| Trait | Stars before | After conversion |
| --- | ---: | --- |
| Low Health Guard | 3 | Kept |
| Emergency Healing | 2 | Kept |
| Evasion | 1 | Lost because it has the fewest stars |
| Effect Resist | 4 | Kept |

The chestplate also gains Reprisal for free.

In the older tooltip below, Low Health Guard has 34 of the 60 hits needed for its next star. After conversion, you’ll see **34/100** because the fourth star now takes 100 hits.

![Older chestplate tooltip showing 34 of 60 hits for Low Health Guard](images/armor-details.png)

## Gear with up to three traits

Unascended gear stays editable and keeps its rolls and practice. Donated traits that used to be inactive switch on when the gear enters your inventory.

| Next upgrade | Cost |
| --- | --- |
| Add or [replace one trait](Anvil-Mechanics.md#reroll) | One matching core and five levels |
| [Choose an Ascendant effect](Anvil-Mechanics.md#make-it-ascendant) at three traits | One more Ascension Core and 12 levels |

## If you played 1.6.0

Matching pairs no longer deal extra damage automatically. To get Cryoexecution in 1.6.5, add a third trait and choose it at the anvil.

The older tooltip below shows Cryoexecution from two traits alone.

![Older sword tooltip showing the automatic Cryoexecution bonus from Frostbite and Execution Damage](images/traits.png)

## Earlier versions

Minecraft 26.1 through 26.2 still use Armory 1.5.1 and its old tier rules. Expect these changes when you move to 1.6.5.

- Enchanting follows Minecraft’s usual rules, even on plain gear.
- Old per-upgrade prices and enchantment limits have no effect.
- The first load updates the old default Ascension Core drop settings. [Review the new defaults](Configuration.md).
