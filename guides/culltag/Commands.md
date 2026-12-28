# Commands

Use these commands to pause name hiding, apply config edits or see how much work CullTag is doing. All four require Game Master permissions.

| Command | Effect |
| --- | --- |
| `/culltag stats` | Show visibility checks, timings and hidden names to the caller. |
| `/culltag disable` | Restore real visibility immediately. Players who were crouching stay crouched. |
| `/culltag enable` | Resume checking on the next sweep. |
| `/culltag reload` | Read [culltag.properties](Configuration.md) again. Turning off `enabled` also restores visibility immediately. |

Enable and disable also try to save your choice to the config file. If the server warns that it cannot write the file, the command still works for this session. Fix the file before you restart.

## Reading stats

| Term | Meaning |
| --- | --- |
| **Sweep** | One check of the current players and eligible targets |
| **Ray** | One sightline tested during a sweep |

Hidden names are counted per viewer. A wall between two players can hide two names, because neither player sees the other's.

The timings cover the last sweep and an average over up to 100 sweeps.

If sweeps increase but rays stay at zero, CullTag is running without finding a sightline to test. Check distance, dimension, spectator mode and visibility.
