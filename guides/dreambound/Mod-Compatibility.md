# Mod compatibility

See [installation](Home.md#installation) for required dependencies. These integrations are optional. Some mods need client installs too.

## Ascendant Armory

With **Dreambound 1.2.2 or 1.2.3**, earning stars in Ascendant Armory keeps your checkpoint valid. Your gear retains its current durability, kills, practice and remaining charge. Spent charge stays spent.

> **Private preview for Minecraft 26.3 (1.2.4)**
>
> Dreambound recognizes Armory 1.6.6’s automatic [Emergency Healing conversion](https://renasca-studios.github.io/wiki/ascendant-armory/traits/#armor). The replacement trait on saved armor stays protected. Make a new save after changing a trait yourself.

**Save again after changing gear.** In Armory 1.6.1 and 1.6.2, this includes adding or replacing a trait and choosing an Ascendant effect at the anvil. Armory 1.6.2 can verify automatic conversions of older four- and five-trait items. If you update a world, check the converted gear and refresh your checkpoint before fighting.

In Armory 1.5.1, save again after a tier upgrade or reroll. On Dreambound 1.2.2, keep the item in its saved slot. If Armory cannot verify the changes, [ordinary matching rules](Rules-and-Edge-Cases.md) apply. Salvaging destroys the item permanently.

## Universal Graves

[Universal Graves](https://modrinth.com/mod/universal-graves) can collect unprotected items. For saved containers, only the surplus goes to the grave. Items the grave rejects can drop at the death site.

`enableUniversalGravesCompat` uses spare inventory slots to pass extra container contents and, in 1.2.3, unprotected trinkets to the grave. Turning it off still lets the grave collect normal drops. Use `debugUniversalGravesCompat` to trace transfers.

Universal Graves controls `giveGraveCompass`. If the compass displaces an item, check your inventory or the ground at respawn.

## Trinkets Updated

[Trinkets Updated](https://modrinth.com/mod/trinkets-updated) works automatically. In 1.2.3, saved trinkets can move between inventory and enabled accessory slots, including cosmetic slots. Protected pieces return where you wore or carried them at death. With Universal Graves enabled, unprotected trinkets go to the grave when there’s room. The rest drop at the death site.

In 1.2.2, keep trinkets in their saved slots. Unprotected trinkets drop at death.

## Ohmega

[Ohmega](https://modrinth.com/mod/ohmega) handles unprotected accessories under its own death rules. Extra contents from protected accessory containers drop at the death site. If the API is unavailable, Dreambound logs a warning and leaves those slots to Ohmega. Use Ohmega 1.5.23 for this integration. Support for the 1.6.0 beta is unconfirmed.

## Missing accessory slot

If the accessory slot you used at death is missing, disabled or occupied when you respawn, check your inventory. Overflow drops at your feet. Minecraft must still recognize the item. Back up the world before removing a mod that adds items.
