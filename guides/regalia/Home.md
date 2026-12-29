# Regalia

[All rings and amulets](Jewelry.md) | [Example builds](Builds.md) | [Loot and trades (spoilers)](Locations.md)

**Regalia** adds 100 rings and 25 amulets with their own effects. You can wear three different rings and one amulet from the start. Installing Boons & Blights adds [15 rings and 5 amulets](https://renasca-studios.github.io/wiki/regalia/jewelry/?collection=afflicta).

**Neofactum runs 1.0.2-springheel.4.** You find jewelry in the world or trade for it there. All eight crafting recipes are gone, and pieces you already own still work.

To play elsewhere, download Regalia 1.0.1 for [26.3](https://www.curseforge.com/minecraft/mc-mods/regalia/files/10658709) or [26.4 and 26.4.1](https://www.curseforge.com/minecraft/mc-mods/regalia/files/10658747), then add the [required mods](#install). This version still has its [crafting recipes](#recipes-in-the-public-101-download).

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

### Recipes in the public 1.0.1 download

These recipes work in 1.0.1 only. Pick up a copper ingot to unlock the ring recipes.

Put four copper ingots on a crafting table, one on each side of the center ingredient. Leave the corners empty.

| Center | Ring | Try it |
| --- | --- | --- |
| Feather | Soft Landing | Jump over your crops without trampling the field. |
| Compass | Homeward | Equip the ring and carry another ordinary compass. The needle points to your respawn bed. |
| Leather | Milestone | Sprint down a dirt path, then step onto grass to feel the difference. |
| String | Slack Line | Cast once. The ring reels in a bite if you don’t do it yourself. |
| Torch | Wick | Carry torches into a dark cave. The ring places one when you reach dark ground. |
| Rabbit hide | Snowshoe | Cross powder snow without sinking. |
| Iron ingot | Quickdraw | Mining selects the fastest tool on your hotbar. Sneak to keep your selection. |

### Finding your bed

Wear Homeward and carry an ordinary compass. It updates automatically when you set your spawn at a bed.

If the needle spins, the bed is missing or in another dimension. Lodestone and recovery compasses keep their own targets.

### Grapnel recipe in 1.0.1

Pick up an iron chain to unlock the **Grapnel Amulet** recipe.

| Left | Center | Right |
| --- | --- | --- |
| Iron chain | | Iron chain |
| Gold ingot | Tripwire hook | Gold ingot |
| | Diamond | |

## Configuration

You can turn off individual pieces or the whole Boons & Blights collection. In multiplayer, the server’s settings apply to everyone who joins.

In 1.0.2, install Mod Menu and YetAnotherConfigLib to edit local settings under **Mods > Regalia**. You can also edit `config/regalia.properties` and restart the game or server.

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
| 26.3 | [Trinkets Updated 4.2.1](https://modrinth.com/mod/trinkets-updated/version/lVR1OKgV) |
| 26.4 and 26.4.1 | [Trinkets Updated 4.3.2](https://modrinth.com/mod/trinkets-updated/versions) |

For multiplayer, install the same version of Regalia and its dependencies on the client and server.

The optional collection needs [Boons & Blights](https://renasca-studios.github.io/wiki/afflicta/) 0.1.0-beta.1 or later.

[Discord](https://discord.gg/rJez3V6mTR) | [Modpack permission](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0)
