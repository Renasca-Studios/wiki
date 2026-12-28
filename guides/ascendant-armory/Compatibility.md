# Install and compatibility

Ascendant Armory goes on the server and on every client, and both sides must run the same release. You also need the following.

- Java 25 or later
- Fabric Loader 0.20.1 or later
- [Fabric API](https://modrinth.com/mod/fabric-api) for your game version
- Pufferfish’s Attributes, if your file below doesn’t include it

Back up your world and settings before [upgrading](Tiers.md).

## Which file do I need?

Match your Minecraft version to a row, then download that file from [Modrinth](https://modrinth.com/mod/ascendant-armory/versions) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/all).

| Minecraft | Ascendant Armory | Pufferfish’s Attributes |
| --- | --- | --- |
| 26.4 and 26.4.1 | 1.6.6 on [Modrinth](https://modrinth.com/mod/ascendant-armory/version/UdocGdiC) and [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/10638193). | Included. Remove the separate 26.3 Attributes jar. |
| 26.3 | 1.6.6 on [Modrinth](https://modrinth.com/mod/ascendant-armory/version/t35UrohY) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/10620880) | Install [0.8.4 for 26.3](https://modrinth.com/mod/attributes/version/6bBHTcWa) separately. |
| 26.2 | 1.5.1 for 26.2 | Install [0.8.4](https://modrinth.com/mod/attributes/version/eWG492Rx) separately. |
| 26.1, 26.1.1 and 26.1.2 | 1.5.1 for 26.1 | Install [0.8.4](https://modrinth.com/mod/attributes/version/eWG492Rx) separately. |

The 26.4 jar includes Renasca’s unofficial port of Pufferfish’s Attributes. The nested library jar contains its own source and licenses.

### Can’t join after an update?

Compare the Armory version in your launcher with the server’s version. They must be the same release.

## Optional mods

- **[JEI](https://modrinth.com/mod/jei)** shows recipes, anvil examples and trait ranges. Install [MezzConfig](https://modrinth.com/mod/mezzconfig) with it.
- **[Warband](https://modrinth.com/mod/warband)** can raise [core drop rates](Loot-Distribution.md) on tougher mobs.
- **[Dreambound](https://modrinth.com/mod/dreambound)** 1.2.3 or newer protects saved gear when you move it, earn stars or spend charge. If you add or replace a trait or choose an Ascendant effect, sleep again to save the changed item.

## Other integrations

Armory also recognizes these mods. Check which Minecraft versions they support before installing.

| Project | What Armory recognizes |
| --- | --- |
| Progression Reborn | Supported equipment uses the same trait rules as vanilla gear. |
| Farmer’s Delight Refabricated and More Delight | Supported tools and knives can receive traits. |
| Better Vanilla Mobs | Rarity replaces the ordinary base drop rates. |
| Hostile Mobs Improve Over Time | Improved mobs can give a core bonus based on the player’s difficulty score. |

### Will it work on my modded gear?

Put the item in an anvil with an Ascension Core. If it’s supported, you’ll see a result you can inspect before paying.

Stackable items such as carved pumpkins can’t receive traits.

Artifacts support ended in 1.6.6. You can’t use cores on artifacts, and equipped artifacts no longer grant traits or Ascendant effects.

## Modpacks

You can include the unmodified official 1.6.6 jar in a public or private modpack under the [Renasca Studios Mod License](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0). Keep the license and copyright notices intact. Please credit Ascendant Armory and link its [official download page](https://modrinth.com/mod/ascendant-armory).

Previous MIT releases remain MIT. Third-party libraries keep their own licenses.
