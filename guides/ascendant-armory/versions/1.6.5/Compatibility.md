# Install and compatibility

Ascendant Armory goes on the server and on every client, and the files must match.

1. Back up your world and settings if you're [upgrading](Tiers.md).
2. Install Java 25 or later and Fabric Loader 0.20.1 or later.
3. Add [Fabric API](https://modrinth.com/mod/fabric-api) for your game version.
4. Add the Armory file for your game version from the table below. Check whether you need a separate Attributes file.

## Which file do I need?

Download from [Modrinth](https://modrinth.com/mod/ascendant-armory/versions) or [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ascendant-armory/files/all).

| Minecraft | Ascendant Armory | Pufferfish’s Attributes |
| --- | --- | --- |
| 26.4 and 26.4.1 | 1.6.5 for 26.4 | Included. Remove the separate 26.3 Attributes jar. |
| 26.3 | 1.6.6 for 26.3 | Install [0.8.4 for 26.3](https://modrinth.com/mod/attributes/version/6bBHTcWa) separately. |
| 26.2 | 1.5.1 for 26.2 | Install [0.8.4](https://modrinth.com/mod/attributes/version/eWG492Rx) separately. |
| 26.1, 26.1.1 and 26.1.2 | 1.5.1 for 26.1 | Install [0.8.4](https://modrinth.com/mod/attributes/version/eWG492Rx) separately. |

The 26.4 jar includes Renasca’s unofficial port of Pufferfish’s Attributes. The nested library jar contains its own source and licenses.

## Optional mods

- **[JEI](https://modrinth.com/mod/jei)** shows recipes, anvil examples and trait ranges. It needs [MezzConfig](https://modrinth.com/mod/mezzconfig) installed too.
- **[Dreambound](https://modrinth.com/mod/dreambound)** 1.2.3 keeps saved gear protected when you move it, earn stars or spend charge. If you add or replace a trait or choose an Ascendant effect, sleep again to save the changed item.
- **[Mouse Tweaks](https://modrinth.com/mod/mouse-tweaks)** is safe to use with [grindstone confirmation](Anvil-Mechanics.md#salvage). Scrolling and dragging can't confirm salvage.
- **[Warband](https://modrinth.com/mod/warband)** can raise [core drop rates](Loot-Distribution.md) on tougher mobs.

## Other integrations

Armory recognizes gear or mobs from these projects. Check which Minecraft versions the other mod supports before you install it.

| Project | What Armory recognizes |
| --- | --- |
| Progression Reborn | Supported equipment uses the same trait rules as vanilla gear. |
| Farmer’s Delight Refabricated and More Delight | Supported tools and knives can receive traits. |
| Artifacts | Hand artifacts use melee traits. Other supported artifacts use armor traits. |
| Better Vanilla Mobs | Rarity replaces the ordinary base drop rates. |
| Hostile Mobs Improve Over Time | Improved mobs can give a core bonus based on the player’s difficulty score. |

### Will it work on my modded gear?

Put the item in an anvil with an Ascension Core. You can inspect the result before paying. Stackable items such as carved pumpkins can't receive traits.

## Modpacks

You can include the unmodified official 1.6.5 jar in public and private modpacks under the [Renasca Studios Mod License](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0).

- Keep the license and copyright notices intact.
- Please credit Ascendant Armory and link its [official download page](https://modrinth.com/mod/ascendant-armory).

Previous MIT releases remain MIT. Third-party libraries keep their own licenses.
