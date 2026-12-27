# Install and compatibility

Use Java 25 or later, Fabric Loader 0.20.1 or later and [Fabric API](https://modrinth.com/mod/fabric-api) for your game version. Install matching files on the server and every client. Back up your world and settings before [upgrading](Tiers.md).

## Which file do I need?

Find your version on [Modrinth](https://modrinth.com/mod/ascendant-armory/versions) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/all).

| Minecraft | Ascendant Armory | Pufferfish’s Attributes |
| --- | --- | --- |
| 26.4 and 26.4.1 | 1.6.6 on [Modrinth](https://modrinth.com/mod/ascendant-armory/version/UdocGdiC). CurseForge lists [1.6.5](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/10610550) during review. | Included. Remove the separate 26.3 Attributes jar. |
| 26.3 | 1.6.6 on [Modrinth](https://modrinth.com/mod/ascendant-armory/version/t35UrohY) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/10620880) | Install [0.8.4 for 26.3](https://modrinth.com/mod/attributes/version/6bBHTcWa) separately. |
| 26.2 | 1.5.1 for 26.2 | Install [0.8.4](https://modrinth.com/mod/attributes/version/eWG492Rx) separately. |
| 26.1, 26.1.1 and 26.1.2 | 1.5.1 for 26.1 | Install [0.8.4](https://modrinth.com/mod/attributes/version/eWG492Rx) separately. |

The 26.4 jar includes Renasca’s unofficial port of Pufferfish’s Attributes. The nested library jar contains its own source and licenses.

## Optional mods

- **[JEI](https://modrinth.com/mod/jei)** shows recipes, anvil examples and trait ranges. Install [MezzConfig](https://modrinth.com/mod/mezzconfig) with JEI.
- **[Dreambound](https://modrinth.com/mod/dreambound)** 1.2.3 or newer protects saved gear when you move it, earn stars or spend charge. Sleep again after adding or replacing a trait or choosing an Ascendant effect to save the changed item.
- **[Warband](https://modrinth.com/mod/warband)** can raise [core drop rates](Loot-Distribution.md) on tougher mobs.

## Other integrations

Check the other mod’s supported Minecraft versions before installing.

| Project | What Armory recognizes |
| --- | --- |
| Progression Reborn | Supported equipment uses the same trait rules as vanilla gear. |
| Farmer’s Delight Refabricated and More Delight | Supported tools and knives can receive traits. |
| Better Vanilla Mobs | Rarity replaces the ordinary base drop rates. |
| Hostile Mobs Improve Over Time | Improved mobs can give a core bonus based on the player’s difficulty score. |

On a server, both sides must run the same release. If you can’t join after an update, compare the Armory version shown in your launcher with the server’s version.

Artifacts support ended in 1.6.6. You can’t use cores on artifacts. Equipped artifacts no longer grant traits or Ascendant effects.

Stackable items such as carved pumpkins cannot receive traits. For unfamiliar gear, try an Ascension Core at the anvil. You can inspect the result before paying.

## Modpacks

The [Renasca Studios Mod License](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0) allows public and private modpacks to include the unmodified official 1.6.6 jar. Keep the license and copyright notices intact. Please credit Ascendant Armory and link its [official download page](https://modrinth.com/mod/ascendant-armory). Previous MIT releases remain MIT. Third-party libraries keep their own licenses.
