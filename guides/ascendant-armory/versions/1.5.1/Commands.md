# Commands

## Anyone

Hold the item in your main hand and type **`/ascensioncores practice`**. The private chat report shows each rank as a number, along with progress, effects and charge. To check gear directly in your inventory, hover over it and hold **Shift**.

## Operators

These commands require gamemaster permission. Gear commands affect the selected item. Try them on a spare item first.

| Command | Result |
| --- | --- |
| `/ascensioncores level get` | Show the item’s tier. |
| `/ascensioncores level set <tier>` | Raise or lower the tier, up to the server maximum. Raising keeps existing traits and fills new slots. Lowering can discard traits. Setting 0 clears them. |
| `/ascensioncores info` | List available IDs, ranges and the item’s current base values. |
| `/ascensioncores reroll` | Replace all traits on leveled gear. Fails if the pool has too few distinct replacements. |
| `/ascensioncores trait set <id> [amount]` | Set an existing trait or add one to a free slot. Fresh gear rises to tier 1. |
| `/ascensioncores givecore upgrade <count>` | Give yourself 1–64 Ascension Cores. |
| `/ascensioncores givecore chaos <count>` | Give yourself 1–64 Chaos Cores. |
| `/ascensioncores reload` | Reload [settings](Configuration.md) and sync the rules to connected players. |

For example, `/ascensioncores trait set life_steal 0.04` sets a 4% base on an eligible weapon. Pass a positive amount for a curse or discount too. Armory applies the negative sign. Omitting the amount uses the standard value.
