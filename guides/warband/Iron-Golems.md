# Iron Golems and Snow Golems

Stay near your golems to make them stronger. Warband can upgrade a golem within 96 blocks of a player when the local [difficulty](Difficulty.md) is 0.20 or higher. In a raid, sound a [goat horn](#goat-horns) to help them.

## Iron Golem

Each golem receives the upgrade once.

### Stat enhancements (scaled by local difficulty)

| Stat | Maximum bonus |
| --- | --- |
| Max Health | +80% |
| Attack Damage | +40% |
| Movement Speed | +10% |
| Knockback Resistance | +45% (flat add) |

The golem's current health rises by the same amount as its maximum health. This happens once, with the upgrade.

### Combat

- **Golem Defend** makes it prioritize hostile mobs that threaten villagers or the local player.
- **Golem Spin** is a sweep attack it uses when several attackers surround it.

## Snow Golem

In Warband preview 1.5.8-dev.5, two snow golems take the place of the initial iron golem in newly generated villages where snow falls. Villagers can still summon iron golems. Snow golems start with 8 HP and throw Ice Balls. Every third successful hit by the same golem on the same target applies Slowness II for two seconds.

Snow golems also defend villagers and nearby players. Their upgrade adds health, armor, speed and range.

| Stat | Maximum bonus |
| --- | --- |
| Max Health | **+250%** |
| Movement Speed | +20% |
| Armor | +6 (flat add) |
| Follow Range | +75% |

## Goat horns

Sound a goat horn during a raid when your golems need help or illagers are focused on you.

| Nearby | Effect |
| --- | --- |
| Golems | Speed I and Resistance I for 12 seconds |
| Warband illagers | Glowing and Weakness for eight seconds |
| Warband illagers targeting you | They also lose you as a target, but can choose you again |

The horn reaches 32 blocks in each horizontal direction and 16 blocks above and below you. Each player can trigger the effect once every 20 seconds.

Servers can disable it with `goatHornCommandEnabled=false`.
