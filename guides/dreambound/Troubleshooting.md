# Troubleshooting

Start with `/dreambound status` to see whether you have a checkpoint, then `/dreambound preview` to see what it contains.

## No checkpoint

1. Sleep through a full night in a regular bed that sets your spawn. Leaving early or using a straw bed won't save gear.
2. Check that your original bed or anchor still works.
3. On a server, find out whether another player skipped the night before you fell asleep. [Multiplayer](Multiplayer.md) explains who gets a save.

If you run the server, look for `Dreambound initialized.` in the startup log and `enableBedSleepSnapshots=true` in [settings](Configuration.md).

## Missing item

Compare `/dreambound preview` with what you carried at death, then find what changed.

| What happened | What to know |
| --- | --- |
| You moved the item | This is safe between supported slots in 1.2.3 and later. On 1.2.2, the slots must still match. |
| You enchanted, dyed or renamed it | It can drop in any version. Sleep again after making changes. |
| You added or replaced a trait, or chose an Ascendant effect | Sleep again afterward. [Normal practice](Mod-Compatibility.md#ascendant-armory) keeps protection. |
| Your shulker came back empty | You may have moved the saved contents elsewhere. |
| The whole shulker dropped | Check [container matching](Rules-and-Edge-Cases.md#shulker-boxes-and-bundles). |

## Grave or accessory problem

**Universal Graves.** Enable `debugUniversalGravesCompat`, reload and check the log for protected stacks, grave transfers and overflow.

**Ohmega.** Check `enableOhmegaCompat`, then look in the startup log for `Ohmega detected` or an API warning. If a slot was unavailable, check your inventory and the ground at respawn.

## Reporting a problem

Remove private player and server details, then include the following.

- Game and mod versions
- Whether you were on a server or in singleplayer
- The preview from before you died
- What changed after you saved, and what returned
- Relevant log lines
