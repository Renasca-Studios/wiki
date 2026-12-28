# Iron Golems and Snow Golems

Golems near you can become much tougher defenders. Warband can strengthen any golem within 96 blocks of a player where the [difficulty](Difficulty.md) is 0.20 or higher.

In a raid, sound a [goat horn](#goat-horns) to give them more help.

## Iron Golem

### Stat enhancements (scaled by local difficulty)

| Stat | Bonus |
| --- | --- |
| Max Health | Up to +80% |
| Attack Damage | Up to +40% |
| Movement Speed | Up to +10% |
| Knockback Resistance | Up to +45% (flat add) |

Each golem receives the upgrade once. Its current health rises by the same amount as its maximum health, so the new hearts arrive filled. This top-up also happens only once.

### Combat

- **Golem Defend** makes the golem prioritize hostile mobs that threaten villagers and the local player.
- **Golem Spin** is a sweep attack it uses when several attackers surround it.

## Snow Golem

Snow golems also defend villagers and nearby players. They can take more punishment and notice targets from farther away.

| Stat | Bonus |
| --- | --- |
| Max Health | Up to **+250%** |
| Movement Speed | Up to +20% |
| Armor | Up to +6 (flat add) |
| Follow Range | Up to +75% |

## Goat horns

Sound a goat horn when raiders and golems are both close to you.

| Who is nearby | Effect | Duration |
| --- | --- | --- |
| Golems | Speed I and Resistance I | 12 seconds |
| Warband illagers | Glowing and Weakness | Eight seconds |

Illagers targeting you also lose that target. They can choose you again.

The effect reaches 32 blocks in each horizontal direction and 16 blocks above and below you. Each player has a 20-second cooldown for it.

Server owners can disable the effect with `goatHornCommandEnabled=false`.
