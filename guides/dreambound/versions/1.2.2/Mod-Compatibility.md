# Mod compatibility

See [installation](Home.md#installation) for required dependencies. These integrations are optional. Some mods need client installs too.

## Ascendant Armory

With **Dreambound 1.2.2**, earning stars in Ascendant Armory keeps your checkpoint valid. Your gear retains its current durability, kills, practice and remaining charge. Spent charge stays spent.

**Save again after changing gear.** In Armory 1.6.1, this includes adding or replacing a trait and choosing an Ascendant effect. After updating an older world, check your converted gear and make a new save before going into combat.

In Armory 1.5.1, save again after a tier upgrade or reroll. Keep the item in its saved slot. If Armory cannot verify the changes, [ordinary matching rules](Rules-and-Edge-Cases.md) apply. Salvaging destroys the item permanently.

## Universal Graves

[Universal Graves](https://modrinth.com/mod/universal-graves) can collect unprotected items. For saved containers, only the surplus goes to the grave. Items the grave rejects can drop at the death site.

`enableUniversalGravesCompat` uses spare inventory slots to pass extra stacks to the grave. Turning it off still lets the grave collect normal drops. Use `debugUniversalGravesCompat` to trace transfers.

Universal Graves controls `giveGraveCompass`. If the compass displaces an item, check your inventory or the ground at respawn.

## Trinkets Updated

[Trinkets Updated](https://modrinth.com/mod/trinkets-updated) works automatically. Each slot, including enabled cosmetic slots, has its own saved contents. Unprotected trinkets drop at death.

## Ohmega

[Ohmega](https://modrinth.com/mod/ohmega) handles unprotected accessories under its own death rules. Extra contents from protected accessory containers drop at the death site. If the API is unavailable, Dreambound logs a warning and leaves those slots to Ohmega. Use Ohmega 1.5.23 for this integration. Support for the 1.6.0 beta is unconfirmed.

## Missing accessory slot

If the saved slot is missing, disabled or occupied, check your inventory. Overflow drops at your feet. Minecraft must still recognize the item. Back up the world before removing a mod that adds items.
