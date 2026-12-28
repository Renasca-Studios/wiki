# Iron Golems and Snow Golems

Golems near you become much stronger, so they can hold out against organized raiders. The upgrade happens within 96 blocks of a player where difficulty is at least 0.20. The bonuses grow with local difficulty.

| Stat | Iron Golem | Snow Golem |
|---|---|---|
| Max health | Up to +80% | Up to **+250%** |
| Attack damage | Up to +40% | No listed bonus |
| Movement speed | Up to +10% | Up to +20% |
| Knockback resistance | Up to +45% (flat add) | No listed bonus |
| Armor | No listed bonus | Up to +6 (flat add) |
| Follow range | No listed bonus | Up to +75% |

## What this means in play

A vanilla iron golem dies to a coordinated bruiser squad in seconds. Near a village at hard difficulty, an upgraded one can take on a pair of vindicators, keep swinging through pillager fire and survive the first ravager hit. Its spin attack helps when attackers surround it.

## Iron Golem

### Stat enhancements (scaled by local difficulty)
The table above lists the maximum bonuses. When a golem is upgraded, it also gains the added maximum health as current health, once. It does not need repairing just to benefit from the upgrade.

### Goals injected
- **Golem Defend** makes it look for hostile mobs that threaten villagers or the local player.
- **Golem Spin** is a sweeping attack for when several attackers surround it.

Each golem is upgraded only once. The `GOLEM_ENHANCED` attachment records this so later scans do not repeat it.

## Snow Golem

Snow Golems get a much larger health boost because they are so fragile in vanilla. They also use Golem Defend to pick out hostile mobs.

## Goat Horn integration

Use a vanilla goat horn to rally golems and disrupt illager squads in the area. For details, see `/warband` help in the game or the `goat horn behavior` section of `config/warband.properties`.
