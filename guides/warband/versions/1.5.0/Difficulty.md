# Difficulty

Warband rates local danger from `0.0` (vanilla calm) to `1.0` (maximum pressure). Stat buffs, AI, squad chances and tactics all read that one number.

Run `/warband difficulty` to see the value where you are standing. By default, it rises where well-equipped players spend time and falls after they leave.

## What scales with difficulty

- **Stat buffs** add small amounts of health, damage, speed and knockback resistance.
- **Squad chance** climbs from `naturalSquadChanceMin` at difficulty 0.20 to `naturalSquadChanceMax` at 0.70.
- **Retreat** at low health begins at 0.35 for the smart mobs that can do it. See [Universal Behaviors](Universal-Behaviors.md) for which ones.
- **Tactics** unlock at the thresholds listed on each mob's page.
- **Boss abilities** have their own on and off settings. See [Bosses](Bosses.md).

## How the scalar is derived

Choose a mode with `difficultyMode` in `config/warband.properties`.

### Regional (default)
The world remembers how strong nearby players have been, using a grid of chunks. Gear, weapons and optional progression count toward that strength. Stay somewhere with capable gear and local difficulty climbs over minutes. Leave and it decays.

- More players in an area raise the threat.
- `safeRadius` keeps the area around overworld spawn fully vanilla. Past it, `regionalSpawnRampBlocks` sets how many blocks it takes to reach full regional pressure.
- `regionalIncreaseDelaySeconds` sets how long pressure must last before an area gets harder.
- `regionalDecayDelaySeconds` sets how long an area waits after players leave before it starts to calm down.

The timers keep difficulty from flickering during co-op fights, portal trips or quick travel. One geared player sprinting past does not permanently mark a chunk.

### Distance
Danger rises with distance from world spawn. Distance is measured from the **overworld spawn point**, even in the Nether and End, so stepping through a Nether portal does not reset it.

## Dimension bonuses

The Nether and End add a fixed amount to the local value, so you face real pressure there as soon as you arrive.

- Nether adds +0.25
- End adds +0.35

## Overworld depth

Deep Overworld caves are harder than the surface by default. The bonus starts below `overworldDepthStartY` and reaches `overworldDepthBonusMax` at `overworldDepthMaxY`. It is added to regional or distance difficulty.

`/warband difficulty` shows both the raw and applied depth bonus.

## Death relief (optional)

This setting is off by default, so an area that kills you stays dangerous. If you turn it on, a real death starts a relief window that reduces how much you contribute to local difficulty.

Multiplayer death mercy is a separate setting. When enabled, a player's death creates a short mercy area that lowers encounter enhancement pressure near the death site. Regional memory is not erased. See [Multiplayer](Multiplayer.md).
