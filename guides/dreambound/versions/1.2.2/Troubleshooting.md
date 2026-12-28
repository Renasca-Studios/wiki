# Troubleshooting

Run `/dreambound status` to see whether you have a checkpoint. If you do, run `/dreambound preview` to see what it contains.

## No checkpoint

Finish a full night in a regular bed that sets your spawn. These are the usual reasons a save is missing.

- You left the bed early.
- You slept in a straw bed.
- Another player skipped the night before you were asleep. See [Multiplayer](Multiplayer.md).
- Your original bed or anchor no longer works.

If you run the server, look for `Dreambound initialized.` in the startup log and check that `enableBedSleepSnapshots=true` in [settings](Configuration.md).

## Missing item

Compare `/dreambound preview` with the slots you were using when you died.

| What you see | Likely cause |
| --- | --- |
| An item dropped | You moved, enchanted or renamed it after saving. |
| Ascendant Armory gear dropped | You added or replaced a trait, or chose an Ascendant effect, after saving. [Normal practice](Mod-Compatibility.md#ascendant-armory) keeps protection. |
| A shulker came back empty | You moved the saved contents somewhere else. |
| A whole shulker dropped | It failed [container matching](Rules-and-Edge-Cases.md#shulker-boxes-and-bundles). |

Sleep again after changing gear to protect it next time.

## Grave or accessory problem

**Universal Graves.** Enable `debugUniversalGravesCompat` and reload. Then check the log for protected stacks, grave transfers and overflow.

**Ohmega.** Check that `enableOhmegaCompat` is on, then look in the startup log for `Ohmega detected` or an API warning. If a slot was unavailable, check your inventory and the ground where you respawned.

## Reporting a problem

Remove private player and server details, then include

- the game and mod versions
- whether it happened on a server or in singleplayer
- the relevant log lines
- the preview from before you died
- what you changed after saving
- what came back
