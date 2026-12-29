# CullTag

CullTag stops players from spotting your floating name through a stone wall. Your name stays visible through a glass window. Visible names on mobs and armor stands follow the same rules.

What counts is the line from the viewer's eyes to the name itself. A low wall can hide your face while your name still shows above it.

**Default range is 64 blocks.** An existing config keeps its own value, so set `max_distance=64` and run `/culltag reload` to use the full range.

> **Private preview for Minecraft 26.3 (example settings)**
>
> In this example, CullTag checks the visibility of player names every three ticks within 64 blocks. [Server settings](Configuration.md)

## Installation

CullTag runs on the server, and players can join with vanilla clients.

1. Set up a dedicated server with Java 25+ and Fabric Loader 0.20.1+.
2. Remove [Passable Foliage](Compatibility.md) if you have it. The two mods are incompatible.
3. Install [Fabric API](https://modrinth.com/mod/fabric-api) and the **CullTag 1.1.5** file for your Minecraft version.

| Minecraft | Modrinth | CurseForge |
| --- | --- | --- |
| 26.3 | [26.3 build](https://modrinth.com/mod/culltag/version/7HwWNRkZ) | [26.3 file](https://www.curseforge.com/minecraft/mc-mods/culltag/files/10461694) |
| 26.4 and 26.4.1 | [26.4 build](https://modrinth.com/mod/culltag/version/mGu2FkpN) | [26.4 file](https://www.curseforge.com/minecraft/mc-mods/culltag/files/10480661) |

## Try it

You need two players and a solid wall tall enough to cover a floating name.

1. Stand ten blocks apart in the open.
2. Have one player walk behind the wall. Their name should disappear for the other player.
3. Break a block on the line between the viewer's eyes and the name. The name should come back.

With default settings at 20 TPS, each change can take up to half a second to appear.

## Find an answer

| I want to | Go to |
| --- | --- |
| Change the range, check speed or mob names | [Settings](Configuration.md) |
| Let names show through more blocks | [Transparent blocks](Configuration.md#transparent-blocks) |
| See raid markers without player dots | [Hide player waypoints](Configuration.md#keep-raid-markers-while-hiding-players) and leave the locator bar on |
| Turn culling on or off, or view stats | [Commands](Commands.md) |
| Understand why a name is hidden | [How it works](How-It-Works.md) |
| Fix names that show or hide at the wrong time | [Troubleshooting](Troubleshooting.md) |
