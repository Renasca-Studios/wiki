# Mod compatibility

Dreambound has optional support for Ascendant Armory gear, Universal Graves, and accessories from Trinkets Updated and Ohmega. Some of these mods need client installs too. For the mods Dreambound requires, see [installation](Home.md#installation).

## Ascendant Armory

**Save again whenever you change a piece of gear.** Fighting with it is fine. On Dreambound 1.2.2 or 1.2.3, earning stars keeps your checkpoint valid, and the item keeps its current durability, kills, practice and remaining charge. Spent charge stays spent.

| Armory version | When to save again |
| --- | --- |
| 1.6.1 and 1.6.2 | After changing gear, including adding or replacing a trait or choosing an Ascendant effect at the anvil |
| 1.5.1 | After a tier upgrade or reroll |

Armory 1.6.2 can verify automatic conversions of older four- and five-trait items. After updating a world, check the converted gear and refresh your checkpoint before fighting.

On Dreambound 1.2.2, keep the item in its saved slot. If Armory cannot verify the changes, [ordinary matching rules](Rules-and-Edge-Cases.md) apply. Salvaging destroys the item permanently.

## Universal Graves

[Universal Graves](https://modrinth.com/mod/universal-graves) can collect the items Dreambound doesn't protect. If you added loot to a saved container, only the surplus goes to the grave. Items the grave rejects can drop at the death site.

Leave `enableUniversalGravesCompat` on to pass extra container contents to the grave through spare inventory slots. In 1.2.3 this also covers unprotected trinkets. With it off, the grave still collects normal drops. Turn on `debugUniversalGravesCompat` to trace transfers in the log.

The grave compass comes from the Universal Graves setting `giveGraveCompass`. If it displaces an item, check your inventory or the ground at respawn.

## Trinkets Updated

[Trinkets Updated](https://modrinth.com/mod/trinkets-updated) works automatically. What happens to your trinkets depends on your Dreambound version.

| Dreambound | Saved trinkets | Unprotected trinkets |
| --- | --- | --- |
| 1.2.3 | Can move between inventory and enabled accessory slots, including cosmetic slots. They return where you wore or carried them at death. | With Universal Graves enabled, they go to the grave when there's room. The rest drop at the death site. |
| 1.2.2 | Keep them in their saved slots. | They drop at death. |

## Ohmega

Use [Ohmega](https://modrinth.com/mod/ohmega) 1.5.23 for this integration. Support for the 1.6.0 beta is unconfirmed.

Ohmega handles unprotected accessories under its own death rules. If a protected accessory is a container, any extra contents drop at the death site.

If the API is unavailable, Dreambound logs a warning and leaves those slots to Ohmega.

## Missing accessory slot

Check your inventory, then the ground at your feet. Items end up there when the accessory slot you used at death is missing, disabled or occupied at respawn.

Minecraft must still recognize the item for it to return. Back up the world before removing a mod that adds items.
