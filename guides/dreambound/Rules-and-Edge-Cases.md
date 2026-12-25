# What comes back after death

With `minecraft:keep_inventory` enabled, Minecraft handles death. Without a checkpoint, items follow normal death rules. With a checkpoint, **Dreambound 1.2.3** matches items across your inventory, armor, offhand and supported accessory slots. Protected items return where you carried them at death. Splitting and merging stacks never increases the total you saved.

**On 1.2.2**, each slot matches only its own saved contents. Keep gear in place or save again after moving it. The examples below use 1.2.3.

| When you die | Result |
| --- | --- |
| You used 40 of 64 saved blocks | Keep 24. |
| You added 54 arrows to a saved stack of 10 | Keep 10. The other 54 drop. |
| You wore down a saved pickaxe | Keep it at its current durability. A broken tool stays gone. |
| You moved the pickaxe to an empty hotbar slot | Keep it in that hotbar slot. |
| You renamed, enchanted or dyed a saved item | It drops. Save again after making changes. |
| The item has Curse of Vanishing | It disappears. This takes priority over Binding. |
| The item has Curse of Binding | In 1.2.3 you keep the item even if you never saved it. |

> **Private preview for Minecraft 26.3 (1.2.4)**
>
> **Curse of Binding** follows the same saved count as other gear, whether you wore it or carried it. If you saved one helmet and picked up a second identical one, just one returns.

Dropped items can burn or fall into the void. Protected gear never drops. [Grave and accessory mods](Mod-Compatibility.md) may handle other items.

## Shulker boxes and bundles

A saved box containing 7 diamonds returns with 7 if you added 4 more. The extra 4 drop. If you moved all 7 into a chest, the box comes back empty.

You can move the box and rearrange its contents. Each box matches just one saved box. If several look alike, Dreambound favors the one with the most matching contents. It keeps shulker gaps and checks one layer deep. Changing a nested container changes that item. With `containerAwareMatching=false`, editing the contents makes the entire container drop.

## XP

By default, if you save at level 10, spend three levels and die at level 7, you return at 7. XP above the saved amount drops as orbs.

> **Private preview for Minecraft 26.3 (1.2.4)**
>
> Goobers enables [`destroyExperienceOnDeath`](Configuration.md). In the same example you return at **level 0**. All XP is gone, even if you die without a checkpoint. You can still recover items from a grave, but it holds no XP. Your gear checkpoint works again on your next death.

The calculation uses XP points. `experienceLossPercent` cuts the eligible amount by the configured percentage and rounds the retained points down. The difference drops. Setting `restoreExperience=false` leaves XP to Minecraft and other mods.

## Repeat deaths

The same save works again unless the server enables `clearSnapshotOnRespawn`. By default, breaking either half of your bed or destroying your anchor ends future protection. An anchor's last charge protects that respawn.

Dreambound checks the location on join, death and respawn when the chunk is loaded. Replacing the original bed with a straw bed invalidates it. Changes after death leave the pending recovery intact.

> **Private preview for Minecraft 26.3 (1.2.4)**
>
> Breaking the bed or using the anchor’s final charge ends future protection even for offline players. Dreambound can check that record without loading the chunk. Replacing the bed still requires a fresh save.

[Ascendant Armory gear](Mod-Compatibility.md#ascendant-armory) | [Settings](Configuration.md) | [Troubleshooting](Troubleshooting.md)
