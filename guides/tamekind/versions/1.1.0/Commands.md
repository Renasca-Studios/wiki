# Commands

Use these commands to find out why an animal is acting a certain way, set its home or switch profiles. Put `/tamekind` before each command in the tables, as in `/tamekind dump`.

You need Game Master permissions. In singleplayer, enable commands.

Stand close to the animal you want to check. Animal-specific commands pick the nearest animal in the `tamekind:managed` tag within 24 blocks. They skip unsupported species, even when those are closer.

## Diagnostics

If an animal is missing a behavior, run `/tamekind dump` and `/tamekind goals` and compare them. [Troubleshooting](Troubleshooting.md) explains what to look for.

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

### What stays and what resets

- `forget` keeps trust, body condition and inherited size.
- `reload` keeps species you turned off with `disable`. The server clears them on shutdown. To exclude a species permanently, use the `tamekind:disabled` tag.
- With `debugLogs=true`, the next newly loaded animal logs its goal table after a reload.
