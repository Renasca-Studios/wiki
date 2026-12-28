# Commands

Every player can check their own gear. Changing gear, giving cores and reloading settings require gamemaster permission.

## Anyone

To see how close a trait is to its next rank, hold the item in your main hand and run this command.

```text
/ascensioncores practice
```

Only you see the chat report. It shows each rank as a number, along with progress, effects and charge. For a quick check without a command, hover over the item in your inventory and hold **Shift**.

## Operators

Gear commands change the item you have selected. Try them on a spare first, because lowering a tier can discard traits.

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

### Set a trait’s strength

Hold an eligible weapon and run this to give Life Steal a 4% base.

```text
/ascensioncores trait set life_steal 0.04
```

Leave out the amount to use the standard value. For a curse or discount, still enter a positive number. Armory applies the negative sign.
