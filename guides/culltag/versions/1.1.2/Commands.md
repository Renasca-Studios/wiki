# Commands

CullTag has four commands. Each needs permission level 2 (gamemaster), the same level as `/gamemode`.

| Command | Use it to |
|---|---|
| `/culltag enable` | Turn culling on |
| `/culltag disable` | Turn culling off and bring every nametag back |
| `/culltag reload` | Apply edits to the config file |
| `/culltag stats` | Check that the mod is working and what it costs |

## Turn culling on or off

`/culltag enable` writes `enabled=true` to the config file. Nametags behind cover start disappearing on the next sweep, within `check_interval_ticks`. A sweep is one round of line of sight checks.

`/culltag disable` writes `enabled=false` and restores every nametag straight away. It first restores everything the server has on record, then sends a correction for every player pair regardless. That also fixes a client still holding a hidden nametag from an older jar. The message reports how many packets it took.

Both commands save to the file, so your choice survives a restart.

## Apply config edits

1. Edit and save `config/culltag.properties`.
2. Run `/culltag reload`.
3. Read the reply, which reports the settings now in use.

If the reload turns `enabled` off, every nametag is restored exactly as it is with `/culltag disable`.

See [Configuration](Configuration.md) for every setting.

## Read the stats

Only the person who runs `/culltag stats` sees the result.

| Reading | What it tells you |
|---|---|
| Sweeps | How many rounds of checks have run. This climbs while the mod is working. |
| Rays | How many line of sight tests have run. This also climbs while the mod is working. |
| Last sweep | Time taken by the latest sweep, in milliseconds. |
| Average sweep | Average time over the last 100 sweeps, in milliseconds. |
| Nametags hidden | How many nametags are hidden right now, added up across every viewer. |

**Sweeps climb but rays stay at zero.** Nothing is in range, in the same dimension, or visible in the first place.

**The hidden count looks too high.** Two players who are hidden from each other count twice, once per viewer.

**Is the average sweep healthy?** On a normal server it stays well under a millisecond. A sweep only runs every `check_interval_ticks`, so divide the average by that interval to get the cost per tick.
