# Commands

## Anyone

Hold an item in your main hand and type **`/ascensioncores practice`**. The private report shows each rank as a number, progress toward the next star, effects and charge. To check gear directly in your inventory, hover over it and hold **Shift**.

## Operators

These commands require gamemaster permission. Gear commands affect the selected item. Try them on a spare item first. You can inspect [Ascendant gear](Trait-Synergies.md), but commands that edit or reroll traits cannot change it.

| Command | Result |
| --- | --- |
| `/ascensioncores traits get` | Show the number of traits on the item. |
| `/ascensioncores traits set <count>` | Set the count up to the server maximum. Lowering the count can discard traits. Setting zero clears them. |
| `/ascensioncores info` | List trait IDs, ranges and the item’s current base values. |
| `/ascensioncores reroll` | Replace **all** traits. This fails if there are too few distinct replacements. |
| `/ascensioncores trait set <id> [amount]` | Set one trait or add it to a free slot. |
| `/ascensioncores givecore upgrade <count>` | Give yourself 1–64 Ascension Cores. |
| `/ascensioncores givecore chaos <count>` | Give yourself 1–64 Chaos Cores. |
| `/ascensioncores reload` | Reload [settings](Configuration.md) and sync the rules to connected players. |

For example, `/ascensioncores trait set life_steal 0.04` sets a 4% base on an eligible weapon. Pass a positive amount for a curse or discount too. Armory applies the negative sign. Omitting the amount uses the standard value.

Use `enfeeble` for the trait that applies Weakness. Existing commands using `shock` still work.

Existing command blocks can still use `level get` and `level set` as aliases for `traits get` and `traits set`. For a single replacement in Survival, use a [Chaos Core](Anvil-Mechanics.md#reroll).
