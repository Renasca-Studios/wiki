# Commands

## Anyone

To see how your gear is progressing, hold it in your main hand and run this command.

```text
/ascensioncores practice
```

Only you see the report. It lists each trait’s rank as a number, its progress toward the next star, its effects and its charge.

You can also check gear from your inventory. Hover over the item and hold **Shift**.

## Operators

These commands need gamemaster permission. The gear commands affect the item you have selected, so try them on a spare first.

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

You can inspect [Ascendant gear](Trait-Synergies.md) with commands, but you can’t edit or reroll its traits.

### Set a specific trait

Run `/ascensioncores info` to find the trait’s ID. This example gives an eligible weapon Life Steal with a 4% base.

```text
/ascensioncores trait set life_steal 0.04
```

- Leave out the amount to use the standard value.
- Use a positive amount for curses and discounts too. Armory applies the negative sign.
- The trait that applies Weakness is `enfeeble`. Existing commands using `shock` still work.

To replace a single trait in Survival, use a [Chaos Core](Anvil-Mechanics.md#reroll).

### Older command blocks

`level get` and `level set` still work as aliases for `traits get` and `traits set`.
