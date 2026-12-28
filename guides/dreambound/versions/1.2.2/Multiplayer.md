# Multiplayer

To get a save, you must still be asleep in a regular bed that sets your spawn when the server skips the night. Each sleeping player gets their own checkpoint. This also works during thunderstorms and with time advancement disabled.

| When the night skips | Your checkpoint |
| --- | --- |
| You are asleep in a regular bed that sets your spawn | Replaced with a new save |
| You are asleep in a straw bed | Unchanged, though you count toward the sleep vote |
| You are awake | Unchanged |

## If someone else skips the night

On a server where one person can skip the night, everyone else may miss the save. Run `/dreambound status` after waking to check yours.

If the server allows them, [daytime saves](How-It-Works.md#daytime-saves) let you save without waiting for night.

## Sharing a bed

Two players can use the same bed on different nights and each keep a separate save. Breaking that bed can invalidate both.

## Signing out after death

You can safely sign out on the death screen. Your pending recovery survives a server restart and applies once when you respawn.

Server staff can check a player's save with the [operator commands](Commands.md#game-master-commands) and change save rules in the [settings](Configuration.md).
