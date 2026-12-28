# Mod compatibility

Every mod on this page is optional. Some of them need to be installed on clients too. For the mods Dreambound requires, see [installation](Home.md#installation).

## Ascendant Armory

**Save again after changing gear.** Earning stars is safe with **Dreambound 1.2.2** and keeps your checkpoint valid.

| Armory version | Save again after |
| --- | --- |
| 1.6.1 | Changing gear, including adding or replacing a trait and choosing an Ascendant effect |
| 1.5.1 | A tier upgrade or reroll |

Keep the item in its saved slot. It comes back with its current durability, kills, practice and remaining charge. Charge you spent stays spent.

If you updated an older world to Armory 1.6.1, check your converted gear and make a new save before going into combat.

When Armory cannot verify the changes to an item, the [ordinary matching rules](Rules-and-Edge-Cases.md) apply. Salvaging destroys an item permanently.

## Universal Graves

[Universal Graves](https://modrinth.com/mod/universal-graves) can collect the items Dreambound doesn't protect. If you added items to a saved container, only the surplus goes to the grave. Anything the grave rejects can drop at the death site.

| Setting | What it does |
| --- | --- |
| `enableUniversalGravesCompat` | Uses spare inventory slots to pass extra stacks to the grave. With it off, the grave can still collect normal drops. |
| `debugUniversalGravesCompat` | Logs transfers so you can trace them. |
| `giveGraveCompass` | Belongs to Universal Graves. If the compass displaces an item, check your inventory or the ground at respawn. |

## Trinkets Updated

[Trinkets Updated](https://modrinth.com/mod/trinkets-updated) works automatically. Dreambound saves each slot separately, including enabled cosmetic slots. Unprotected trinkets drop when you die.

## Ohmega

Use [Ohmega](https://modrinth.com/mod/ohmega) 1.5.23 for this integration. Support for the 1.6.0 beta is unconfirmed.

Unprotected accessories follow Ohmega's own death rules. Extra contents from a protected accessory container drop at the death site.

If the Ohmega API is unavailable, Dreambound logs a warning and leaves those slots to Ohmega.

## Missing accessory slot

If an item's saved slot is missing, disabled or occupied when you respawn, check your inventory first. Anything that doesn't fit drops at your feet.

This only works while Minecraft still recognizes the item. Back up the world before removing a mod that adds items.
