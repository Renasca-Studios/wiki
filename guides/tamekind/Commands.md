# Commands

Use these commands to find out what an animal is doing, set its home or switch profiles. Type `/tamekind` before every entry in the tables, as in `/tamekind trust`.

You need Game Master permissions. In singleplayer, enable commands for the world.

Stand close to the animal you want to check. Animal-specific commands pick the nearest one in the `tamekind:managed` tag within 24 blocks. They skip unsupported species, even when one is closer to you.

## Diagnostics

These commands only show information. If an animal isn't doing something you expect, run `/tamekind dump` and `/tamekind goals` beside it and compare the results. [Troubleshooting](Troubleshooting.md) explains what to look for.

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

## Changing things

| Command | Effect |
|---|---|
| `home set` | pins home to the animal's current position, which persists through grazing |
| `home clear` | removes the saved location so a future graze can set a new one |
| `forget` | clears danger, home, guarding, trail, witnessed culls and shared locations |
| `disable <type>` | toggles a species for this server session. Run `/tamekind disable minecraft:cow` once to disable cows and again to re-enable them |
| `profile <name>` | switches to `vanilla+`, `realism` or `simulation` |
| `reload` | reads `config/tamekind.properties` again and clears the active preset label |

**What `forget` keeps.** The animal still has its trust, body condition and inherited size.

**How long `disable` lasts.** A disabled species stays disabled through `reload`. The server clears the exclusion when it shuts down. Add the species to the `tamekind:disabled` tag to exclude it permanently.

**Logging goals after a reload.** With `debugLogs=true`, the next newly loaded animal writes its goal table to the log.
