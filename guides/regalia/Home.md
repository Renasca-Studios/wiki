# Regalia

[All rings and amulets](Jewelry.md) | [Example builds](Builds.md) | [Loot and trades (spoilers)](Locations.md)

**Regalia** adds 100 rings and 25 amulets with their own effects. You can wear three different rings and one amulet from the start. Installing Boons & Blights adds [15 rings and 5 amulets](https://renasca-studios.github.io/wiki/regalia/jewelry/?collection=afflicta).

Regalia 1.0.2 removes all eight crafting recipes, and existing jewelry still works. You can find pieces out in the world and through trade.

The old Surefoot Ring is now the Springheel Ring, which lets you jump a second time in midair.

Regalia 1.0.2 for Minecraft 26.4.1 is available on [CurseForge](https://www.curseforge.com/minecraft/mc-mods/regalia/files/10704350). Check the [required mods](#install) before installing.

![Rings and pendant on a player](https://renasca-studios.github.io/wiki/assets/regalia-beta14/jewelry.png)

## Equip and swap

Shift-click a ring or amulet in your inventory to put it on. The slots sit to the left of your armor.

![Jewelry beside your armor](https://renasca-studios.github.io/wiki/assets/regalia-beta14/slots.png)

If you can’t see every slot, you may already use a different Trinkets layout. Switch to the flat sidebar with height 4 to see them together.

You can’t wear two of the same ring. Rings show side by side on your hands. Amulets hang from a curved cord over your shoulders and sit above jackets and chestplates.

Combat locks your jewelry for ten seconds. Padlocks appear on the slots, and hovering over an equipped piece shows how long is left.

![Combat lock and Exile Ring tooltip](https://renasca-studios.github.io/wiki/assets/regalia-beta14/combat.png)

A stone flashes when its effect triggers and stays dimly lit during a timed bonus. Hover over a cooling piece to see the time remaining. Swapping in a spare won’t reset it.

The colored lines in a tooltip describe what happens when you wear the piece. Exile, for example, gives you sprint speed and takes two hearts of maximum health. Some amulets change the price you pay. Try [the same three rings with three different amulets](Builds.md#choose-your-penalty) to see the difference.

## First finds

These places are good early stops.

| Look here | What to try |
| --- | --- |
| Shipwreck | Wear Grapnel, hook a block with a fishing rod and reel yourself up. |
| Mineshaft | Bring torches. Wick places one from your inventory in the dark. |
| Snowy village house | Walk over powder snow with Snowshoe. |
| Village toolsmith | Quickdraw picks the fastest hotbar tool. Sneak to keep your selection. |

Looking for a specific piece? With **Just Enough Items** installed, hover over a ring or amulet and press **R**. The **Found in** page lists loot locations, mob drops and trades. Boons & Blights jewelry appears only when Boons & Blights is installed.

### Finding your bed

Wear Homeward and carry an ordinary compass. It updates automatically when you set your spawn at a bed.

If the needle spins, the bed is missing or in another dimension. Lodestone and recovery compasses keep their own targets.

## Configuration

You can turn off individual pieces or the whole Boons & Blights collection. In multiplayer, the server’s settings apply to everyone who joins.

For local worlds, you can install the optional [Mod Menu](https://modrinth.com/mod/modmenu) and [YetAnotherConfigLib](https://modrinth.com/mod/yacl), then open **Mods > Regalia > Configure** to turn individual pieces and the Boons & Blights collection on or off. Restart Minecraft after saving. You can also edit `config/regalia.properties` and restart the game or server.

| Setting | Default | What it does |
| --- | --- | --- |
| `disabledItems` | Empty | Disables individual pieces. Separate their English names or item IDs with commas. |
| `afflictaJewelryEnabled` | `true` | Set to `false` to disable all 20 Boons & Blights pieces while keeping Boons & Blights’s effects. |

For example, `disabledItems=Homeward Ring,Quick Sip Ring` disables those two rings.

Disabled pieces stay in your inventory and lose their effects. They stop appearing in loot and new trades. Existing trades show as out of stock.

## Optional textures

The mod includes 16x artwork. Two resource packs offer a higher resolution for part of the collection.

1. Download [32x](https://renasca-studios.github.io/wiki/assets/regalia-beta9/Regalia-32x-0.1.0-beta.9-26.3.zip) or [64x](https://renasca-studios.github.io/wiki/assets/regalia-beta9/Regalia-64x-0.1.0-beta.9-26.3.zip).
2. Put the ZIP in your profile’s `resourcepacks` folder.
3. Enable it in **Options > Resource Packs**.

Undercurrent uses an anchor design in these packs. Pieces outside the pack keep their 16x textures.

## Install

Regalia needs Java 25, Fabric Loader 0.20.1 or later, [Fabric API](https://modrinth.com/mod/fabric-api) and Trinkets Updated. Pick the Trinkets Updated version for your game.

| Minecraft | Trinkets Updated |
| --- | --- |
| 26.4.1 | [Trinkets Updated 4.3.2](https://modrinth.com/mod/trinkets-updated/versions) |

For multiplayer, install the same version of Regalia and its dependencies on the client and server.

The optional collection needs [Boons & Blights](https://renasca-studios.github.io/wiki/afflicta/) 0.1.0-beta.1 or later.

[Discord](https://discord.gg/rJez3V6mTR) | [Modpack permission](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0)
