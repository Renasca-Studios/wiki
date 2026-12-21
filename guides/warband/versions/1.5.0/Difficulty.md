# Difficulty

Warband boils everything down to one normalized scalar between `0.0` (vanilla calm) and `1.0` (maximum pressure). Every other system - stat buffs, AI tier, squad odds, tactic gating, boss intensity - reads that one number.

## How the scalar is derived

You pick the mode in `config/warband.properties`:

### Regional (default)
The world keeps a running chunk-grid memory of how strong nearby players are (gear, weapons, optional progression). Spend time somewhere with capable gear and the local difficulty climbs over minutes; leave and it decays.
- More players in an area raises the threat (multiplayer pressure).
- `safeRadius` is honored in REGIONAL mode, with `regionalSpawnRampBlocks` controlling the block ramp back to full regional pressure.
- Regional pressure uses timers:
  - `regionalIncreaseDelaySeconds` requires sustained pressure before a cell rises.
  - `regionalDecayDelaySeconds` gives a cell a grace period before decay starts after players leave.

The timers stop difficulty from flickering during co-op fights, portal movement, or quick travel through an area. The default is fast enough to learn real pressure, but slow enough that one geared player sprinting past does not permanently mark a chunk.

### Distance
Classic: the further from world spawn, the harder. Measured from the **overworld spawn point**, even in the Nether and End - so a Nether portal isn't a difficulty reset.

## Dimension bonuses

Added on top of the local scalar:
- Nether: +0.25
- End: +0.35

These mean even a freshly-portaled player into the Nether faces non-trivial pressure.

## Overworld depth

Depth difficulty can add pressure below `overworldDepthStartY`, reaching `overworldDepthBonusMax` at `overworldDepthMaxY`. By default this makes deep Overworld caves harder than the surface without replacing regional or distance difficulty. `/warband difficulty` shows both raw and applied depth bonus.

## Death relief (optional)

Off by default. If enabled, a real death stamps a relief window during which the player's contribution to local difficulty is reduced. The intent is to keep regional difficulty honest by default - players who get stomped should learn that area is dangerous - but the toggle exists if you want a softer rebound.

Multiplayer death mercy is separate: when enabled, a player death creates a short local mercy area that lowers encounter enhancement pressure near the death site. It does not erase regional memory.

## What scales with difficulty

- **Stat buffs** (small): health, damage, speed, knockback resistance.
- **Squad chance**: ramps from `naturalSquadChanceMin` at diff 0.20 to `naturalSquadChanceMax` at diff 0.70.
- **Retreat**: smart mobs retreat when low HP starting at diff 0.35.
- **Tactics**: each mob's situational tactics unlock at specific thresholds - see individual mob pages.
- **Boss abilities**: Warband boss abilities are controlled by their own toggles.
