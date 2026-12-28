# Commands

Run `/dreambound preview` before a risky trip to see what your last save covers. If it looks wrong, `/dreambound status` tells you whether you have a checkpoint at all.

| For everyone | What it shows |
| --- | --- |
| `/dreambound preview` | Saved gear and XP, grouped by inventory area. Hover over an item to read its tooltip. |
| `/dreambound status` | Whether you have a checkpoint. If you do, it also shows occupied slots, saved XP and server settings. |

The preview shows each item in the slot it had when you saved. If you have moved gear since then, 1.2.3 still counts matching items across slots and [returns them](Rules-and-Edge-Cases.md) where you carried them at death.

## Game Master commands

Use `preview` or `status` when a player reports a missing item. Don't use `clear` for this. It deletes the checkpoint and cannot bring the item back.

| Command | Effect |
| --- | --- |
| `/dreambound preview <player>` | Inspect an online player's last save. |
| `/dreambound status <player>` | Check their checkpoint and settings. |
| `/dreambound reload` | Apply edits to [dreambound.properties](Configuration.md). A failed reload keeps the previous settings. |
| `/dreambound clear <player>` | Permanently delete their checkpoint **and any recovery waiting for respawn**. |
