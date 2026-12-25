# Configuration

Edit `config/dreambound.properties` after the first launch. Run `/dreambound reload` as a Game Master to apply changes. A failed reload keeps your file and the active settings. An unreadable file at startup uses defaults. Reloading preserves pending recoveries.

Use `true` or `false` for switches. Missing keys use these defaults.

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

> **Private preview for Minecraft 26.3 (1.2.4)**
>
> `destroyExperienceOnDeath` defaults to `false`. Set it to `true` to erase all XP on death, with or without a checkpoint. No XP reaches graves or drops as orbs. This overrides `restoreExperience` and `experienceLossPercent`. Minecraft’s `keep_inventory` rule still takes priority.
>
> Goobers uses `destroyExperienceOnDeath=true` and `clearSnapshotOnRespawn=false`. Players lose all XP and can reuse their gear checkpoints.

| Other mods | Default | Effect |
| --- | --- | --- |
| `enableUniversalGravesCompat` | `true` | Use spare slots to pass extra container contents and unprotected Trinkets Updated accessories to the grave. |
| `debugUniversalGravesCompat` | `false` | Log protected items, grave transfers and overflow. |
| `enableOhmegaCompat` | `true` | Include Ohmega accessory slots. |

[Trinkets Updated](Mod-Compatibility.md#trinkets-updated) works automatically.
