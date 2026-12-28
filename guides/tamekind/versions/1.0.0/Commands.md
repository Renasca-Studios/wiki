# Commands

Stand next to the animal you want to check, then run a `/tamekind` command. Commands read the **nearest animal** unless the table says otherwise, and you need operator permission to use them.

The output is short and technical. Its labels match the ones in the log so you can compare the two.

## Diagnostics

If an animal never does something you expect, **start with `/tamekind goals`**. [Troubleshooting](Troubleshooting.md) explains how to read the result.

| Command | Shows |
|---|---|
| `animal` | one-line summary: level-of-detail, baby, herdable, herd size, goal count, health, position, danger, trust, alpha, temperament |
| `dump` | the full multi-line state of one animal, including scale, sentinel, isolation, inherited scale, trail length, witnessed culls, stand-ground and condition |
| `goals` | the live goal table with priorities, flags and running state, plus every same-priority flag collision |
| `list` | animal count within 64 blocks, broken down by level-of-detail |
| `leader` | the nearest animal's alpha, whether it is one, herd size and the shared shelter |
| `trust` | how much the nearest animal trusts you |
| `trust map <player>` | that player's trust footprint across nearby animals |
| `season` | current season and whether breeding is allowed |
| `config` | every config value as loaded |
| `profile` | the active profile |

## Changing things

| Command | Effect |
|---|---|
| `home set` | pins the nearest animal's home to its current position |
| `home clear` | removes it |
| `forget` | wipes danger, home, guard and shared positions for the nearest animal |
| `disable <type>` | toggles a runtime opt-out for an entity type, complementing the `tamekind:disabled` tag |
| `profile <name>` | switches to `vanilla+`, `realism` or `simulation` |
| `reload` | re-reads `config/tamekind.properties` and re-logs the goal table |

`reload` works without a restart. Use it to turn on `debugLogs` in the middle of a session.

`forget` does not change an animal's size. The scale it inherited from its parents stays.
