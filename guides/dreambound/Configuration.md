# Configuration

With the optional [Mod Menu](https://modrinth.com/mod/modmenu) and [YetAnotherConfigLib](https://modrinth.com/mod/yacl) installed, Dreambound 1.2.5 lets you edit your local checkpoint, XP and compatibility settings under **Mods > Dreambound > Configure**. Select **Save**, then restart Minecraft to apply your changes. Remote servers keep their own settings.

1. Launch the game or server once to create `config/dreambound.properties`.
2. Edit the file. Use `true` or `false` for switches.
3. Run `/dreambound reload` as a Game Master to apply the changes.

Reloading is safe while players are waiting to respawn. Their pending recoveries are preserved. If a reload fails, your file and the active settings stay as they were. If the file can't be read at startup, Dreambound uses the defaults. Missing keys use the defaults too.

These settings decide when players can save and how long a save lasts.

| Checkpoints | Default | Effect |
| --- | --- | --- |
| `enableBedSleepSnapshots` | `true` | Save after sleeping in a bed that sets a persistent spawn point. |
| `enableRespawnAnchorLogic` | `true` | Save when binding a charged anchor. |
| `allowDaytimeCheckpoint` | `false` | Right-click either half of your bound bed to save during the day. |
| `clearSnapshotOnRespawn` | `false` | Make each save single-use. |
| `clearSnapshotOnSpawnpointDestroyed` | `true` | End future protection when the bed or anchor breaks or its last charge runs out. |

These control what players get back and which chat messages they see.

| Recovery | Default | Effect |
| --- | --- | --- |
| `containerAwareMatching` | `true` | [Check contents separately](Rules-and-Edge-Cases.md#shulker-boxes-and-bundles) in shulkers and bundles. |
| `restoreExperience` | `true` | Keep the lower of saved and current XP before losses. |
| `experienceLossPercent` | `0` | Drop this percentage of otherwise protected XP, from 0 to 100. |
| `destroyExperienceOnDeath` | `false` | Erase all XP on death, even without a checkpoint. Graves and orbs receive none. |
| `notifySnapshotSaved` | `true` | Confirm each save in chat. |
| `notifyRespawnRestore` | `true` | Confirm recovery on respawn. |

With `destroyExperienceOnDeath=true`, Dreambound ignores `restoreExperience` and `experienceLossPercent`. Minecraft’s `keep_inventory` rule still takes priority.

This example Dreambound configuration uses `destroyExperienceOnDeath=true` and `clearSnapshotOnRespawn=false`. Players lose all XP on death and can reuse their gear checkpoints.

These cover [grave and accessory mods](Mod-Compatibility.md). [Trinkets Updated](Mod-Compatibility.md#trinkets-updated) works automatically.

| Other mods | Default | Effect |
| --- | --- | --- |
| `enableUniversalGravesCompat` | `true` | Use spare slots to pass extra container contents and unprotected Trinkets Updated accessories to the grave. |
| `debugUniversalGravesCompat` | `false` | Log protected items, grave transfers and overflow. |
| `enableOhmegaCompat` | `true` | Include Ohmega accessory slots. |
