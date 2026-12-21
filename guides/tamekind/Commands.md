# Commands

Each command starts with `/tamekind` and requires Game Master permissions. Enable commands in singleplayer. Animal-specific commands select the nearest animal in the `tamekind:managed` tag within 24 blocks. Unsupported species are skipped, even when they are closer.

## Diagnostics

| Command | Shows |
|---|---|
| `animal` | summary of simulation tier, age, herd, goals, health, location, danger, trust, leader and temperament |
| `dump` | the full multi-line state of one animal, including scale, sentinel, isolation, inherited scale, trail length, witnessed culls, stand-ground and condition |
| `goals` | the live goal table with priorities, flags and running state, plus every same-priority flag collision |
| `list` | animal count within 64 blocks by simulation tier, including hibernating animals |
| `leader` | the nearest animal's alpha, whether it is one, herd size and the shared shelter |
| `trust` | how much the nearest animal trusts you |
| `trust map <player>` | trust in that player among animals within 48 blocks of the caller |
| `season` | current season and whether unattended mating is in season |
| `config` | main switches, ranges, intervals and breeding limits |
| `profile` | the active profile |

For a missing behavior, compare `/tamekind dump` with `/tamekind goals`. See [Troubleshooting](Troubleshooting.md).

## Changing things

| Command | Effect |
|---|---|
| `home set` | pins home to the animal's current position, which persists through grazing |
| `home clear` | removes the saved location so a future graze can set a new one |
| `forget` | clears danger, home, guarding, trail, witnessed culls and shared locations |
| `disable <type>` | toggles a species for this server session. Run `/tamekind disable minecraft:cow` once to disable cows and again to re-enable them |
| `profile <name>` | switches to `vanilla+`, `realism` or `simulation` |
| `reload` | reads `config/tamekind.properties` again and clears the active preset label |

`reload` keeps runtime species exclusions. The server clears them on shutdown. For a permanent exclusion, use the `tamekind:disabled` tag. With `debugLogs=true`, the next newly loaded animal logs its goal table after reload.

`forget` keeps trust, body condition and inherited size.
