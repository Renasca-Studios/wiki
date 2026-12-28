# Commands

Run `/dreambound preview` before a risky trip to see exactly what you saved.

| For everyone | What it shows |
| --- | --- |
| `/dreambound preview` | Saved gear and XP, grouped by inventory area. Hover over an item to read its tooltip. |
| `/dreambound status` | Whether you have a checkpoint. If you do, it also shows occupied slots, saved XP and server settings. |

The preview shows each item where it was when you saved. If you have moved it since, that's fine. [Recovery](Rules-and-Edge-Cases.md) counts matching items across slots and returns them where you carried them at death.

**Seeing 0 XP?** Check the server settings in `/dreambound status`. With [`destroyExperienceOnDeath=true`](Configuration.md), both commands show zero protected XP even when you have levels. The listed gear is still protected.

## Game Master commands

Use `preview` or `status` to investigate a missing item. Don't use `clear` for this, because it deletes the checkpoint and cannot recover anything.

| Command | Effect |
| --- | --- |
| `/dreambound preview <player>` | Inspect an online player's last save. |
| `/dreambound status <player>` | Check their checkpoint and settings. |
| `/dreambound reload` | Apply edits to [dreambound.properties](Configuration.md). A failed reload keeps the previous settings. |
| `/dreambound clear <player>` | Permanently delete their checkpoint **and any recovery waiting for respawn**. |
