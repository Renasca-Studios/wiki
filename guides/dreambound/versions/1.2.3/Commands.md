# Commands

| For everyone | What it shows |
| --- | --- |
| `/dreambound preview` | Saved gear and XP, grouped by inventory area. Hover over an item to read its tooltip. |
| `/dreambound status` | Whether you have a checkpoint. If you do, it also shows occupied slots, saved XP and server settings. |

Preview shows where your gear was when you saved. In 1.2.3, [recovery](Rules-and-Edge-Cases.md) counts matching items across slots and returns them where you carried them at death.

## Game Master commands

| Command | Effect |
| --- | --- |
| `/dreambound preview <player>` | Inspect an online player's last save. |
| `/dreambound status <player>` | Check their checkpoint and settings. |
| `/dreambound reload` | Apply edits to [dreambound.properties](Configuration.md). A failed reload keeps the previous settings. |
| `/dreambound clear <player>` | Permanently delete their checkpoint **and any recovery waiting for respawn**. |

Use `preview` or `status` to investigate a missing item. Clearing the checkpoint cannot recover it.
