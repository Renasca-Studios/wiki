# How it works

A name is hidden when a block sits between the viewer's eyes and the floating name. CullTag tests this separately for each viewer, so one player can lose sight of your name while another still sees it.

The test follows the name and ignores the body below it.

| What is in the way | Result |
| --- | --- |
| A beam across the name | The name can be hidden while the face is visible |
| A low wall across the face | The name can stay visible while the face is hidden |
| A fence post | The post can block the name |
| A gap between fence posts | The name can show through |
| Water, lava or a [transparent block](Configuration.md#transparent-blocks) | The name shows through |

Fences behave this way because the sightline must cross a block's collision shape to be blocked.

## What the client sees

When a name is blocked, the server tells that viewer's game that the target is sneaking. Vanilla already hides a sneaking player's label behind cover, so no client mod is needed. The target's pose and actual crouch state do not change. The label stays hidden as the player moves behind the wall.

## When a name comes back

CullTag repeats the check on every sweep, even when nobody moves. Opening a door can therefore restore a name.

Old overrides are also cleared when a player switches to spectator, moves out of range or changes dimensions. A new connection starts with no overrides.

## Cost on a busy server

More nearby players mean more sightlines, because each pair is checked in both directions. Use [stats](Commands.md#reading-stats) to measure the cost on your own server.
