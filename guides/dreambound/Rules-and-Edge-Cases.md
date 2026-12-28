# What comes back after death

You keep saved items that you still carry when you die, up to the amount you saved. They return to the slots where you carried them at death. Splitting or merging stacks never increases your saved total.

| When you die | Result |
| --- | --- |
| You used 40 of 64 saved blocks | Keep 24. |
| You added 54 arrows to a saved stack of 10 | Keep 10. The other 54 drop. |
| You wore down a saved pickaxe | Keep it at its current durability. A broken tool stays gone. |
| You moved the pickaxe to an empty hotbar slot | Keep it in that hotbar slot. |
| You renamed, enchanted or dyed a saved item | It drops. Save again after making changes. |
| The item has Curse of Vanishing | It disappears. This takes priority over Binding. |
| The item has Curse of Binding | Keep up to the saved count, whether you wore the item or carried it. |

Duplicates count too. If you save one helmet and pick up another identical one, only one returns, even if both have Curse of Binding.

Protected gear never drops. Everything else can burn or fall into the void once it hits the ground, unless a [grave or accessory mod](Mod-Compatibility.md) handles it.

**Dreambound 1.2.4** matches items across your inventory, armor, offhand and supported accessory slots. **On 1.2.2**, each slot matches only its own saved contents, so keep gear in place or save again after moving it.

Without a checkpoint, items follow normal death rules. With `minecraft:keep_inventory` enabled, Minecraft handles death instead.

## Shulker boxes and bundles

Dreambound checks the container and its contents separately. Suppose you saved a shulker box with 7 diamonds inside.

- If you added 4 more, the box returns with 7 and the extra 4 drop.
- If you moved all 7 into a chest, the box comes back empty.

You can move the box and rearrange its contents. Gaps between items in a shulker are kept. Each box matches just one saved box, and if several look alike, Dreambound favors the one with the most matching contents.

Only one layer is checked. Changing a container inside another container changes that item.

If the server sets `containerAwareMatching=false`, editing the contents makes the entire container drop.

## XP

By default, you keep the lower of your saved XP and your current XP. If you save at level 10, spend three levels and die at level 7, you return at 7. XP above the saved amount drops as orbs.

Servers can change this.

- [`destroyExperienceOnDeath=true`](Configuration.md) sends you back at **level 0**. You lose every XP point, even without a checkpoint, and graves and orbs hold none. Goobers uses this rule.
- `experienceLossPercent` cuts the protected amount by the configured percentage. The loss is calculated in XP points, the points you keep are rounded down and the difference drops.
- `restoreExperience=false` leaves XP to Minecraft and other mods.

When `destroyExperienceOnDeath=true`, the other two settings have no effect.

## Repeat deaths

The same save works again unless the server enables `clearSnapshotOnRespawn`.

By default, breaking either half of your bed or destroying your anchor ends future protection. An anchor's last charge still protects the respawn that uses it. If the bed or anchor is lost after you die, the recovery already waiting for you is safe.

Dreambound records a lost bed or an anchor’s final charge even for offline players, and can check that record without loading distant chunks. Replacing a bed in the same spot still requires a fresh save.

Stars, traits and Ascendant effects have their own notes under [Ascendant Armory](Mod-Compatibility.md#ascendant-armory). If something didn't come back as described here, try [Troubleshooting](Troubleshooting.md).
