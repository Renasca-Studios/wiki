# Troubleshooting

## No checkpoint

Run `/dreambound status`. Finish a night in a regular bed that sets your spawn. Leaving early or using a straw bed won't save gear. If another player skipped the night first, see [Multiplayer](Multiplayer.md).

On the server, check for `Dreambound initialized.` in the startup log and `enableBedSleepSnapshots=true` in [settings](Configuration.md). Check that the original bed or anchor still works.

## Missing item

Compare `/dreambound preview` with what you carried at death. Moving gear between supported slots is safe in 1.2.3 and later. On 1.2.2, check that the slots still match. Enchanting, dyeing or renaming gear can make it drop in any version. Sleep again after adding or replacing a trait or choosing an Ascendant effect. [Normal practice](Mod-Compatibility.md#ascendant-armory) keeps protection.

An empty shulker can mean you moved the saved contents elsewhere. If the whole box dropped, check [container matching](Rules-and-Edge-Cases.md#shulker-boxes-and-bundles).

## Grave or accessory problem

- For Universal Graves, enable `debugUniversalGravesCompat`, reload and check the log for protected stacks, grave transfers and overflow.
- For Ohmega, check `enableOhmegaCompat` and the startup log for `Ohmega detected` or an API warning. Check your inventory and the ground at respawn if a slot was unavailable.

Describe the problem with the game and mod versions, server or singleplayer, relevant log lines, the preview before death, what changed and what returned. Remove private player and server details.
