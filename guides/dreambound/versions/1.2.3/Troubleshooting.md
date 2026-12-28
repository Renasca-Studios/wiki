# Troubleshooting

Start with `/dreambound status` to see whether you have a checkpoint, then `/dreambound preview` to see what it holds.

## No checkpoint

Finish a night in a regular bed that sets your spawn, then run `/dreambound status` again. These are the usual reasons a save is missing.

- You left the bed early.
- You slept in a straw bed.
- Another player skipped the night first. See [Multiplayer](Multiplayer.md).
- The original bed or anchor no longer works.

If you run the server, look for `Dreambound initialized.` in the startup log and check that `enableBedSleepSnapshots=true` in the [settings](Configuration.md).

## Missing item

Compare `/dreambound preview` with what you carried at death, then find the change that fits.

| What happened | What it means |
| --- | --- |
| You enchanted, dyed or renamed the item | It can drop in either version. Sleep again after changing gear. |
| You added or replaced a trait or chose an Ascendant effect | Sleep again after the change. [Normal practice](Mod-Compatibility.md#ascendant-armory) keeps protection. |
| You moved the item to another slot | This is safe between supported slots in 1.2.3. On 1.2.2, the slots must still match. |
| Your shulker came back empty | You may have moved the saved contents elsewhere. |
| The whole shulker dropped | Check [container matching](Rules-and-Edge-Cases.md#shulker-boxes-and-bundles). |

## Grave or accessory problem

**Universal Graves.** Enable `debugUniversalGravesCompat` and reload. Check the log for protected stacks, grave transfers and overflow.

**Ohmega.** Check `enableOhmegaCompat`, then look in the startup log for `Ohmega detected` or an API warning. If a slot was unavailable, check your inventory and the ground at respawn.

## Reporting a problem

Remove private player and server details, then include the following.

- Game and mod versions
- Whether you were on a server or in singleplayer
- Relevant log lines
- The preview before death
- What changed and what returned
