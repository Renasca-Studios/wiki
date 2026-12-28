# Commands

## Anyone

Hold an item in your main hand and run this command to see how its training is going.

```text
/ascensioncores practice
```

Only you can see the report. It shows each rank as a number, progress toward the next star, effects and charge.

You can also check gear without a command. Hover over it in your inventory and hold **Shift**.

## Operators

These commands need gamemaster permission. Gear commands change the item you have selected, so try them on a spare first.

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

You can inspect [Ascendant gear](Trait-Synergies.md) with commands. Commands that edit or reroll traits can't change it.

To replace a single trait in Survival, use a [Chaos Core](Anvil-Mechanics.md#reroll).

### Set a specific trait

This gives an eligible weapon Life Steal with a 4% base.

```text
/ascensioncores trait set life_steal 0.04
```

- Leave out the amount to use the standard value.
- Use a positive amount for curses and discounts too. Armory applies the negative sign.
- Use `enfeeble` for the trait that applies Weakness.

### Older command blocks

Commands using `shock` still work. So do `level get` and `level set`, which are aliases for `traits get` and `traits set`.
