# Iron Golems and Snow Golems

Warband upgrades player-side defenders so villages and player builds can actually stand against coordinated raiders. Activates within 96 blocks of a player at difficulty >=0.20.

## Iron Golem

### Stat enhancements (scaled by local difficulty)
- Max Health: up to +80%
- Attack Damage: up to +40%
- Movement Speed: up to +10%
- Knockback Resistance: up to +45% (flat add)

A one-time top-up adds the gained max-HP value to current HP so the golem doesn't get stronger but stay damaged.

### Goals injected
- **Golem Defend**: priority target acquisition (defends villagers and the local player against hostile mobs).
- **Golem Spin**: a sweep attack for when surrounded by multiple attackers.

Each golem is enhanced exactly once (tracked via the `GOLEM_ENHANCED` attachment) so the work isn't redone on every scan.

## Snow Golem

Snow Golems get a much heavier enhancement since they're glass cannons in vanilla:
- Max Health: up to **+250%**
- Movement Speed: up to +20%
- Armor: up to +6 (flat add)
- Follow Range: up to +75%

Same Golem Defend goal is added.

## Goat Horn integration

Players can use vanilla goat horns to rally golems and disrupt illager squads in the area. See your in-game `/warband` help or the `goat horn behavior` section of `config/warband.properties`.

## What this means in play

A vanilla iron golem dies to a coordinated bruiser squad in seconds. A Warband-enhanced iron golem near a hard-difficulty village will tank a vindicator pair, swing through chip-damage from a pillager, and not fall over to the first ravager swing. Combined with the Spin AoE, they become real fixtures of the defense rather than speed bumps.
