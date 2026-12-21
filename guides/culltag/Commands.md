# Commands

All four commands require Game Master permissions.

| Command | Effect |
| --- | --- |
| `/culltag stats` | Show visibility checks, timings and hidden names to the caller. |
| `/culltag disable` | Restore real visibility immediately. Players who were crouching stay crouched. |
| `/culltag enable` | Resume checking on the next sweep. |
| `/culltag reload` | Read [culltag.properties](Configuration.md) again. Turning off `enabled` also restores visibility immediately. |

Enable and disable try to save the change. If the server warns that it cannot write, the command still works for this session. Fix the file before restarting.

## Reading stats

A **sweep** checks the current players and eligible targets. A **ray** tests one sightline. A wall between two players can hide two names, one for each viewer.

The timings show the last sweep and an average over up to 100 sweeps. If sweeps increase but rays stay at zero, check distance, dimension, spectator mode and visibility.
