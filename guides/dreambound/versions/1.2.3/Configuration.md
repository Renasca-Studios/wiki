# Configuration

1. Launch once with Dreambound installed, then open `config/dreambound.properties`.
2. Edit the settings below. Switches take `true` or `false`, and any missing key uses its default.
3. Run `/dreambound reload` as a Game Master to apply the changes. Players waiting to respawn keep their pending recoveries.

If a reload fails, your file is left alone and the active settings stay in place. If the file can't be read at startup, Dreambound uses the defaults.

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
| `enableUniversalGravesCompat` | `true` | Use spare slots to pass extra container contents and unprotected Trinkets Updated accessories to the grave. |
| `debugUniversalGravesCompat` | `false` | Log protected items, grave transfers and overflow. |
| `enableOhmegaCompat` | `true` | Include Ohmega accessory slots. |

[Trinkets Updated](Mod-Compatibility.md#trinkets-updated) has no switch here because it works automatically.
