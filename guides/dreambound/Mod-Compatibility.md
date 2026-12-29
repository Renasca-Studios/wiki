# Mod compatibility

Dreambound works with the mods below, and all of them are optional. Some need to be installed on clients too. For the mods Dreambound requires, see [installation](Home.md#installation).

## Traits & Tomes

For players using Traits & Tomes, `enablePocketsCompat=true` is the default and includes Deep Pockets slots in Dreambound checkpoints. If you have 3 diamonds saved in Deep Pockets and pick up 5 more, you keep the 3 saved diamonds when you die and the other 5 can go to your grave.

## Ascendant Armory

**Save again after changing gear at the anvil.** This includes adding or replacing a trait and choosing an Ascendant effect.

You don't need a new save for normal use. Earning stars keeps your checkpoint valid, and your gear retains its current durability, kills, practice and remaining charge. Spent charge stays spent.

Dreambound also recognizes Armory 1.6.6’s automatic [Emergency Healing conversion](https://renasca-studios.github.io/wiki/ascendant-armory/traits/#armor). The replacement trait on saved armor stays protected.

Armory can verify automatic conversions of older four- and five-trait items. After updating a world, check the converted gear and refresh your checkpoint before fighting.

On older versions, take extra care.

- In Armory 1.5.1, save again after a tier upgrade or reroll.
- On Dreambound 1.2.2, keep the item in its saved slot.

If Armory cannot verify the changes, [ordinary matching rules](Rules-and-Edge-Cases.md) apply.

## Universal Graves

[Universal Graves](https://modrinth.com/mod/universal-graves) can collect the items Dreambound doesn't protect. For saved containers, only the surplus goes to the grave. Items the grave rejects can drop at the death site.

If a grave compass displaces an item, check your inventory or the ground when you respawn. The compass is controlled by `giveGraveCompass` in Universal Graves.

Server owners have two Dreambound settings for graves.

- `enableUniversalGravesCompat` uses spare inventory slots to pass extra container contents and unprotected trinkets to the grave. With it off, the grave still collects normal drops.
- `debugUniversalGravesCompat` logs transfers so you can trace them.

## Trinkets Updated

[Trinkets Updated](https://modrinth.com/mod/trinkets-updated) works automatically. You can move saved trinkets between your inventory and enabled accessory slots, including cosmetic slots. Protected pieces return where you wore or carried them at death.

With Universal Graves enabled, unprotected trinkets go to the grave when there’s room. The rest drop at the death site.

In 1.2.2, keep trinkets in their saved slots. Unprotected trinkets drop at death.

## Ohmega

Use [Ohmega](https://modrinth.com/mod/ohmega) 1.5.23 for this integration. Support for the 1.6.0 beta is unconfirmed.

Unprotected accessories follow Ohmega's own death rules. Extra contents from protected accessory containers drop at the death site.

If the API is unavailable, Dreambound logs a warning and leaves those slots to Ohmega.

## Missing accessory slot

If the accessory slot you used at death is missing, disabled or occupied when you respawn, check your inventory first. Anything that doesn't fit drops at your feet.

Minecraft must still recognize the item for it to return. Back up the world before removing a mod that adds items.
