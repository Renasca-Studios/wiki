# What comes back after death

An item comes back if it still matches what you saved in that same slot. Dreambound compares each slot at death with your last save.

| When you die | Result |
| --- | --- |
| You used 40 of 64 saved blocks | Keep 24. |
| You added 54 arrows to a saved stack of 10 | Keep 10. The other 54 drop. |
| You wore down a saved pickaxe | Keep it at its current durability. A broken tool stays gone. |
| You moved it into a previously empty slot | It drops. |
| You renamed, enchanted or dyed a saved item | It drops. Save again after making changes. |
| The item has Curse of Vanishing | It disappears. This takes priority over Binding. |
| The item has Curse of Binding | Keep the item as it was at death, even if that slot was empty when you saved. |

Protected gear never drops, so it is safe from fire and the void. Items that do drop can burn or fall into the void as usual. [Grave and accessory mods](Mod-Compatibility.md) may handle unprotected items differently, and [Ascendant Armory gear](Mod-Compatibility.md#ascendant-armory) has its own advice on when to save again.

Without a checkpoint, normal death rules apply. With `minecraft:keep_inventory` enabled, Minecraft handles death instead.

## Shulker boxes and bundles

The container must still match and sit in its saved slot. You can rearrange its contents freely.

| You saved a box with 7 diamonds, then | Result |
| --- | --- |
| Added 4 more | The box returns with 7. The extra 4 drop. |
| Moved all 7 into a chest | The box comes back empty. |

Dreambound keeps the gaps between items in a shulker. It checks contents one layer deep, so changing what's inside a nested container counts as changing that item.

If the server sets `containerAwareMatching=false`, editing the contents makes the entire container drop.

## XP

You keep your saved XP or your current XP, whichever is lower. If you save at level 10, spend three levels and die at level 7, you return at 7. XP above the saved amount drops as orbs.

The comparison uses XP points. Two [settings](Configuration.md) can change the result.

- `experienceLossPercent` takes the configured percentage from the XP you would have kept. The points you keep are rounded down, and the difference drops.
- `restoreExperience=false` leaves XP to Minecraft and other mods.

## Repeat deaths

The same save works again after each death unless the server enables `clearSnapshotOnRespawn`.

By default, you lose future protection if either half of your bed breaks or your anchor is destroyed. Replacing the original bed with a straw bed also invalidates the save. When an anchor uses its last charge, that respawn is still protected.

Dreambound checks the bed or anchor when you join, die and respawn, as long as its chunk is loaded. Changes made after you die don't affect the recovery already waiting for you.

If something didn't come back as described here, see [Troubleshooting](Troubleshooting.md).
