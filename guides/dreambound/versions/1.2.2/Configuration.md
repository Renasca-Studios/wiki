# Configuration

To change a setting

1. Launch the game or server once with Dreambound installed.
2. Edit `config/dreambound.properties`. Switches take `true` or `false`.
3. Run `/dreambound reload` as a Game Master.

Reloading preserves pending recoveries. If the reload fails, your file and the active settings both stay as they were. If the file cannot be read at startup, Dreambound uses the defaults. Any missing key also uses its default from the tables below.

| Checkpoints | Default | Effect |
| --- | --- | --- |
| `enableBedSleepSnapshots` | `true` | Save after sleeping in a bed that sets a persistent spawn point. |
| `enableRespawnAnchorLogic` | `true` | Save when binding a charged anchor. |
| `allowDaytimeCheckpoint` | `false` | Right-click either half of your bound bed to save during the day. |
| `clearSnapshotOnRespawn` | `false` | Make each save single-use. |
| `clearSnapshotOnSpawnpointDestroyed` | `true` | End future protection when the bed or anchor breaks or its last charge runs out. |

| Recovery | Default | Effect |
| --- | --- | --- |
| `containerAwareMatching` | `true` | [Check contents separately](Rules-and-Edge-Cases.md#shulker-boxes-and-bundles) in shulkers and bundles. |
| `restoreExperience` | `true` | Keep the lower of saved and current XP before losses. |
| `experienceLossPercent` | `0` | Drop this percentage of otherwise protected XP, from 0 to 100. |
| `notifySnapshotSaved` | `true` | Confirm each save in chat. |
| `notifyRespawnRestore` | `true` | Confirm recovery on respawn. |

| Other mods | Default | Effect |
| --- | --- | --- |
| `enableUniversalGravesCompat` | `true` | Use spare slots to pass extra container contents to the grave. |
| `debugUniversalGravesCompat` | `false` | Log protected items, grave transfers and overflow. |
| `enableOhmegaCompat` | `true` | Include Ohmega accessory slots. |

[Trinkets Updated](Mod-Compatibility.md#trinkets-updated) works automatically and has no setting here.
