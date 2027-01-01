# Dreambound

Dreambound lets you keep the gear you had when you last slept. If you die, saved items come back when you respawn. **Anything you picked up since then drops where you died or goes to a compatible grave.**

Say you sleep in a regular bed with 10 arrows, then find 54 more and split them between your hotbar and inventory. If you die carrying all 64, you keep 10 and the other 54 drop.

1. Finish sleeping in a regular bed or bind a charged respawn anchor. This [saves your gear and XP](How-It-Works.md).
2. Run `/dreambound preview` to check what you saved.
3. Sleep again after renaming, enchanting or upgrading saved gear. Moving it between slots is fine.

A straw bed lets you camp without replacing your save. Spent XP and lost durability stay spent.

With [Traits & Tomes](https://renasca-studios.github.io/wiki/traits-and-tomes/) installed, Dreambound checkpoints also protect items in your Deep Pockets slots. You get back the saved count when you die, and any extras can go to your grave.

Servers can erase all XP on death through the [XP settings](Rules-and-Edge-Cases.md#xp). Saved gear stays protected, including saved armor with Curse of Binding, but the curse alone cannot save a new item.

| Your question | Where to look |
| --- | --- |
| What will I get back when I die? | [What comes back after death](Rules-and-Edge-Cases.md) |
| Does everyone on the server get a save? | [Multiplayer](Multiplayer.md) |
| Why is an item or checkpoint missing? | [Troubleshooting](Troubleshooting.md) |
| Does it work with graves and accessories? | [Mod compatibility](Mod-Compatibility.md) |
| Which commands can I use? | [Commands](Commands.md) |
| What can a server change? | [Settings](Configuration.md) |

## Installation

1. Find your Minecraft version in the table and download the matching Dreambound file.
2. Add [Fabric API](https://modrinth.com/mod/fabric-api) and the listed Cardinal Components API version. Both are required.
3. Install all three on the server or in your singleplayer instance. Use Java 25+ and Fabric Loader 0.20.1+.

Joining players can use vanilla clients.

| Minecraft | Dreambound version and download | Cardinal Components API |
| --- | --- | --- |
| 26.4.1 | 1.2.5 on [Modrinth](https://modrinth.com/mod/dreambound/version/pnPNklEn) and [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dreambound/files/10704251). | [8.2.0](https://modrinth.com/mod/cardinal-components-api/version/JsXI6O2U) or newer. Check that it installed on 26.4.1. |
| 26.4 | 1.2.5 on [Modrinth](https://modrinth.com/mod/dreambound/version/V4C9XL1e) and [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dreambound/files/10786857). | [8.2.0](https://modrinth.com/mod/cardinal-components-api/version/JsXI6O2U) or newer. |
| 26.3 | 1.2.4 on [Modrinth](https://modrinth.com/mod/dreambound/version/E6OfGqdA) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dreambound/files/10620930) | [8.1.0](https://modrinth.com/mod/cardinal-components-api/version/TPEXA0ew) or newer. |
| 26.2 | 1.2.2 on [Modrinth](https://modrinth.com/mod/dreambound/version/IraAAMJV) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dreambound/files/10459332) | [8.0.1](https://modrinth.com/mod/cardinal-components-api/version/d78LiKJ8). |
| 26.1, 26.1.1 and 26.1.2 | 1.2.2 on [Modrinth](https://modrinth.com/mod/dreambound/version/m1SihnzA) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dreambound/files/10459337) | [8.0.1](https://modrinth.com/mod/cardinal-components-api/version/d78LiKJ8). |

You can also check the [CurseForge file list](https://www.curseforge.com/minecraft/mc-mods/dreambound/files/all) for your Minecraft version.

**Playing 1.2.2?** Keep items in their saved slots. Moving saved items between slots works in 1.2.3 and later.
