# What comes back after death

You keep items that match your last save, up to the amount you saved, in the slots where you carried them at death. **Dreambound 1.2.3** looks for matches across your inventory, armor, offhand and supported accessory slots. Splitting or merging stacks never increases the total.

| When you die | Result |
| --- | --- |
| You used 40 of 64 saved blocks | Keep 24. |
| You added 54 arrows to a saved stack of 10 | Keep 10. The other 54 drop. |
| You wore down a saved pickaxe | Keep it at its current durability. A broken tool stays gone. |
| You moved the pickaxe to an empty hotbar slot | Keep it in that hotbar slot. |
| You renamed, enchanted or dyed a saved item | It drops. Save again after making changes. |
| The item has Curse of Vanishing | It disappears. This takes priority over Binding. |
| The item has Curse of Binding | Keep the item as it was at death, even if that slot was empty when you saved. |

These examples use 1.2.3. **On 1.2.2**, each slot matches only its own saved contents, so keep gear in place or save again after moving it.

Protected gear never drops. Everything else can burn or fall into the void once it does, unless a [grave or accessory mod](Mod-Compatibility.md) handles it.

Without a checkpoint, normal death rules apply. With `minecraft:keep_inventory` enabled, Minecraft handles death.

## Shulker boxes and bundles

The container and its contents are checked separately. Suppose you saved a shulker box holding 7 diamonds.

- If you add 4 more, the box returns with 7 and the extra 4 drop.
- If you move all 7 into a chest, the box comes back empty.

You can move the box and rearrange what's inside. Gaps between items in a shulker are kept.

Each box matches just one saved box. If several look alike, Dreambound favors the one with the most matching contents.

Matching goes one layer deep. A container inside another container counts as a single item, so changing what's in it changes that item.

With `containerAwareMatching=false`, editing the contents makes the entire container drop.

## XP

You keep your saved XP or your current XP, whichever is lower. If you save at level 10, spend three levels and die at level 7, you return at 7. XP above the saved amount drops as orbs.

Servers can add a penalty with `experienceLossPercent`. It cuts the XP you would have kept by that percentage, and the difference drops. The calculation uses XP points and rounds the retained points down.

With `restoreExperience=false`, Minecraft and other mods handle XP.

## Repeat deaths

By default, the same save works again every time you die. It becomes single-use if the server enables `clearSnapshotOnRespawn` in its [settings](Configuration.md).

These changes end future protection by default.

- Breaking either half of your bed
- Replacing the original bed with a straw bed
- Destroying your anchor
- Using the anchor's last charge, which still protects that respawn

Dreambound checks the location on join, death and respawn when the chunk is loaded. If the bed or anchor changes after you die, your pending recovery is safe.

If something didn't come back as expected, see [Troubleshooting](Troubleshooting.md). Upgraded weapons and armor have extra rules under [Ascendant Armory gear](Mod-Compatibility.md#ascendant-armory).
