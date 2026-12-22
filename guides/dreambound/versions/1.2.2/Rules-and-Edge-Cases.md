# What comes back after death

With `minecraft:keep_inventory` enabled, Minecraft handles death. Without a checkpoint, normal death rules apply. With a checkpoint, Dreambound compares each slot at death to the same slot at your last save.

| When you die | Result |
| --- | --- |
| You used 40 of 64 saved blocks | Keep 24. |
| You added 54 arrows to a saved stack of 10 | Keep 10. The other 54 drop. |
| You wore down a saved pickaxe | Keep it at its current durability. A broken tool stays gone. |
| You moved it into a previously empty slot | It drops. |
| You renamed, enchanted or dyed a saved item | It drops. Save again after making changes. |
| The item has Curse of Vanishing | It disappears. This takes priority over Binding. |
| The item has Curse of Binding | Keep the item as it was at death, even if that slot was empty when you saved. |

Dropped items can burn or fall into the void. Protected gear never drops. [Grave and accessory mods](Mod-Compatibility.md) may handle other items.

## Shulker boxes and bundles

A saved box containing 7 diamonds returns with 7 if you added 4 more. The extra 4 drop. If you moved all 7 into a chest, the box comes back empty.

The box must still match and occupy its saved slot. Contents can move inside it. Dreambound keeps shulker gaps and checks one layer deep. Changing a nested container changes that item. With `containerAwareMatching=false`, editing the contents makes the entire container drop.

## XP

Save at level 10, spend three levels and die at level 7. You return at 7. XP above the saved amount drops as orbs.

The calculation uses XP points. `experienceLossPercent` cuts the eligible amount by the configured percentage and rounds the retained points down. The difference drops. Setting `restoreExperience=false` leaves XP to Minecraft and other mods.

## Repeat deaths

The same save works again unless the server enables `clearSnapshotOnRespawn`. By default, breaking either half of your bed or destroying your anchor ends future protection. An anchor's last charge protects that respawn.

Dreambound checks the location on join, death and respawn when the chunk is loaded. Replacing the original bed with a straw bed invalidates it. Changes after death leave the pending recovery intact.

[Ascendant Armory gear](Mod-Compatibility.md#ascendant-armory) | [Settings](Configuration.md) | [Troubleshooting](Troubleshooting.md)
