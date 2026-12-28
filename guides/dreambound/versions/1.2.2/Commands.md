# Commands

Use `preview` to see what you saved and `status` to check that you have a save at all.

| For everyone | What it shows |
| --- | --- |
| `/dreambound preview` | Saved gear and XP, grouped by inventory area. Hover over an item to read its tooltip. |
| `/dreambound status` | Whether you have a checkpoint. If you do, it also shows occupied slots, saved XP and server settings. |

The preview lists your gear as it was at the last save. Moving items since then can change what comes back.

Chat may group two identical stacks together. Recovery still checks [each slot separately](Rules-and-Edge-Cases.md).

## Game Master commands

| Command | Effect |
| --- | --- |
| `/dreambound preview <player>` | Inspect an online player's last save. |
| `/dreambound status <player>` | Check their checkpoint and settings. |
| `/dreambound reload` | Apply edits to [dreambound.properties](Configuration.md). A failed reload keeps the previous settings. |
| `/dreambound clear <player>` | Permanently delete their checkpoint **and any recovery waiting for respawn**. |

If a player reports a missing item, start with `preview` or `status`. Running `clear` cannot bring the item back, and it deletes the save you need to investigate.
