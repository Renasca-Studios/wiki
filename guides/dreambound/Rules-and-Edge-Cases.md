# What comes back after death

With `minecraft:keep_inventory` enabled, Minecraft handles death. Without a checkpoint, items follow normal death rules. With a checkpoint, **Dreambound 1.2.4** matches items across your inventory, armor, offhand and supported accessory slots. Protected items return where you carried them at death. Splitting and merging stacks never increases the total you saved.

**On 1.2.2**, each slot matches only its own saved contents. Keep gear in place or save again after moving it.

| When you die | Result |
| --- | --- |
| You used 40 of 64 saved blocks | Keep 24. |
| You added 54 arrows to a saved stack of 10 | Keep 10. The other 54 drop. |
| You wore down a saved pickaxe | Keep it at its current durability. A broken tool stays gone. |
| You moved the pickaxe to an empty hotbar slot | Keep it in that hotbar slot. |
| You renamed, enchanted or dyed a saved item | It drops. Save again after making changes. |
| The item has Curse of Vanishing | It disappears. This takes priority over Binding. |
| The item has Curse of Binding | Keep up to the saved count, whether you wore the item or carried it. |

Save one helmet and pick up another identical one. Only one returns, even if both have Curse of Binding.

Dropped items can burn or fall into the void. Protected gear never drops. [Grave and accessory mods](Mod-Compatibility.md) may handle other items.

## Shulker boxes and bundles

A saved box containing 7 diamonds returns with 7 if you added 4 more. The extra 4 drop. If you moved all 7 into a chest, the box comes back empty.

You can move the box and rearrange its contents. Each box matches just one saved box. If several look alike, Dreambound favors the one with the most matching contents. It keeps shulker gaps and checks one layer deep. Changing a nested container changes that item. With `containerAwareMatching=false`, editing the contents makes the entire container drop.

## XP

By default, if you save at level 10, spend three levels and die at level 7, you return at 7. XP above the saved amount drops as orbs.

With [`destroyExperienceOnDeath=true`](Configuration.md), the same player returns at **level 0**. You lose every XP point, even without a checkpoint. Graves and orbs hold none. Goobers uses this rule.

Otherwise, Dreambound calculates losses in XP points. `experienceLossPercent` cuts the protected amount by the configured percentage and rounds the retained points down. The difference drops. Setting `restoreExperience=false` leaves XP to Minecraft and other mods.

## Repeat deaths

The same save works again unless the server enables `clearSnapshotOnRespawn`. By default, breaking either half of your bed or destroying your anchor ends future protection. An anchor's last charge protects that respawn.

Dreambound records the loss of a bed or an anchor’s final charge even for offline players. It can check that record without loading distant chunks. Replacing a bed in the same spot still requires a fresh save. Changes after death leave the pending recovery intact.

[Ascendant Armory gear](Mod-Compatibility.md#ascendant-armory) | [Settings](Configuration.md) | [Troubleshooting](Troubleshooting.md)
