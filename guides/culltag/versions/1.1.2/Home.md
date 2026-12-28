# CullTag

Vanilla draws nametags straight through solid blocks, so a name can give away a player behind a wall. CullTag hides those nametags until there is a clear line of sight to them. It covers players, named mobs and named armour stands.

CullTag runs entirely on the server. Players join with unmodified clients and install nothing.

## Install CullTag

1. Put the CullTag jar in the server's `mods` folder.
2. Put [Fabric API](https://modrinth.com/mod/fabric-api) in the same folder.
3. Remove [PassableFoliage](https://modrinth.com/mod/passable-foliage) if you have it. Fabric Loader refuses to start with both installed.
4. Start the server. Culling is on by default, and the settings file appears at `config/culltag.properties`.

## What you will see in game

| Situation | Nametag |
|---|---|
| A solid block covers the nametag | Hidden |
| Glass, a glass pane or iron bars are in the way | Visible |
| Only water or lava is in the way | Visible |
| The target is more than 32 blocks away with default settings | Same as vanilla |
| An invisible armour stand is used as a hologram | Never hidden by CullTag |

The server checks about twice a second by default, so a nametag can take up to half a second to reappear after someone steps out of cover.

## Find an answer

| I want to | Read |
|---|---|
| Change the range, the check speed or which blocks count as see-through | [Configuration](Configuration.md) |
| Turn culling on or off in game, or check that it is working | [Commands](Commands.md) |
| Understand why a nametag is hidden and what the checks cost | [How It Works](How-It-Works.md) |
| Use CullTag with other mods, modded blocks or holograms | [Compatibility](Compatibility.md) |
| Fix a nametag that is stuck, missing or showing when it should not | [Troubleshooting](Troubleshooting.md) |
