# Heartwatch

Hit a mob or another player and a bar above their head shows how much health they have left. The bar also appears when they gain absorption.

You need Heartwatch and Fabric API on your client. Check [Multiplayer](#multiplayer) before joining a server that runs the mod.

![A cow has 6 health and 4 absorption. A pig has 10 health and 5 absorption. A sheep has 4 health and Bulwark II.](images/absorption.png)

## Reading the bars

Numbers are in HP, and two HP equal one heart.

| What you see | What it means |
| --- | --- |
| **Red bar** | Current health |
| **Gold bar** above the health bar | Absorption, the extra HP that take damage first |
| Dark gray health bar | The target has Wither |
| Blue health bar | The target is fully frozen |
| **Purple on the right** | Maximum health locked by Curse from Boons & Blights |
| Plus sign inside a full gold strip | Absorption is higher than maximum health |
| Small **2** on an effect icon | The effect is level II |
| **+2** beside the effect icons | Two more effects are active |

If a target is withered and fully frozen, the bar is dark gray because Wither takes priority. Boss bars keep their own colors and divisions.

**Absorption.** The pig in the picture started with **10 +8**. It took a hit for 3 damage, so it still has 10 HP and the gold number now reads **+5**. The health and absorption bars use the same scale. When absorption overflows the gold strip, the number still shows the full amount.

**Effects.** Up to six active effects appear as icons above the bar. Harmful effects and movement effects come first.

**Checking a target at full health.** Aim at an enemy with a harmful effect, such as Slowness or Corroded from Boons & Blights, and its bar appears even if it is unhurt. When you look away, the bar on a healthy target fades out again.

## Damage numbers and immunity icons

Damage numbers pop up beside visible targets within 32 blocks when they lose health. They show the HP lost after armor, resistance and absorption, then fade in under a second. Critical hits show larger gold numbers.

Aim at a mob to see icons for the effects it is immune to.

- Heartwatch checks Poison, Wither, Slowness, Weakness, Blindness and Levitation.
- With Boons & Blights installed, Endermen and the Ender Dragon also show Curse immunity.
- With Boons & Blights installed, guardians and elder guardians also show Shock immunity.

Change the number colors in the palette settings. Use `text.damage` for normal hits and `text.critical` for critical hits.

## Distance and Curse

A longer bar means more maximum HP. At the same distance, a chicken has a shorter bar than a zombie, and an iron golem has a longer one. Damage changes only the red fill, and absorption adds a gold strip without stretching the bar.

Bars shrink as the target moves away. Once the text is too small to read, only the bars remain. Move closer to bring back the name, HP and effect icons. Long names scale down to fit, and the HP number moves beside the bar if the name needs the whole line.

With Boons & Blights installed, Curse can lock part of a mob's or player's maximum health. The locked part is purple and stays visible even when the target has healed to full available health.

The player below has healed all 14 available HP and still has three locked hearts. Drinking milk unlocks all three, but they stay empty until the player heals.

![A player at 14 HP has purple across the last three hearts of the overhead bar. The local player has three cracked purple hearts on the right of the HUD.](images/curse.png)

## Why did a bar disappear?

| Situation | What happens |
| --- | --- |
| The target is at full health with no absorption or locked hearts | The bar fades out in about three quarters of a second, unless you are aiming at the target and it has a harmful effect |
| The target is more than 32 blocks away or out of clear view | No bar |
| The target is invisible, a sneaking player or a player hidden by team settings | No bar |
| More than 12 targets could show a bar | Only 12 bars appear at once |
| Two bars overlap | One moves up or disappears until there is room |
| You are looking for your own bar | Your health is on the hotbar |
| You are in spectator mode | No overhead bars |

In a crowd, the target under your crosshair gets a bar first. Your most recent attacker comes next, followed by the closest targets.

## Multiplayer

Heartwatch runs on Minecraft 26.4 and 26.4.1 with Fabric API. If the server runs Heartwatch, you need the same version to join.

When the server also runs Heartwatch, it sends absorption and effect data for mobs, so their bars can show even brief effects along with a count of any effects that do not fit.

Effect icons don't reveal hidden players. The server sends them only for visible targets within 32 blocks. If someone crouches, turns invisible or goes behind cover, their icons clear that same tick. Team rules that hide a player’s name also hide their icons.

## Client colors

Install [Mod Menu](https://modrinth.com/mod/modmenu) and [YetAnotherConfigLib](https://modrinth.com/mod/yacl) on your client to change colors in game. Both are optional. Open **Mods > Heartwatch > Configure** to customize health and absorption, boss bars, labels and icons. You can preview your palette on a cursed zombie and a boss bar.

Select **Save** to apply your changes immediately, or **Cancel** to discard them. You can also edit the RGB values by hand with the steps below.

1. Launch Minecraft once with Heartwatch installed.
2. Open `config/heartwatch.properties`.
3. Change any six-digit RGB value from the table below.
4. Restart Minecraft.

To restore every default, delete the file and launch the game again.

`frame`, `empty` and `ends` apply to ordinary bars and boss bars. Leave `effects.tint` white to keep effect icons in their original colors. For health and boss bars, you can remove a `.highlight` line and Heartwatch will work out the top edge color from the fill.

| Setting | Default | Changes |
| --- | --- | --- |
| `frame` | `#1C1620` | Bar border |
| `empty` | `#483036` | Missing health |
| `ends` | `#C39D6E` | End caps |
| `health` | `#E45249` | Current health |
| `health.highlight` | `#FD7B79` | Top edge of current health |
| `health.wither` | `#393949` | Health during Wither |
| `health.frozen` | `#58C5FA` | Health while fully frozen |
| `health.distant` | `#F36954` | Current health at a distance |
| `curse` | `#994EE0` | Locked health |
| `curse.highlight` | `#D7A7FF` | Top edge of locked health |
| `absorption.frame` | `#211525` | Absorption border |
| `absorption.highlight` | `#FFEB94` | Top edge of absorption |
| `absorption` | `#F9AF25` | Absorption fill |
| `absorption.edge` | `#FFF4C2` | Leading edge of absorption |
| `absorption.plus` | `#FFDF65` | Overflow plus sign |
| `text.name` | `#FFF4DC` | Mob name |
| `text.hp` | `#FFD5C3` | Remaining HP |
| `text.absorption` | `#FFCE54` | Extra HP |
| `text.effectLevel` | `#FFFFFF` | Effect level |
| `text.extraEffects` | `#FFFFFF` | Number of hidden effects |
| `effects.tint` | `#FFFFFF` | Effect icon tint |
| `boss.name` | `#FFFFFF` | Boss name |
| `boss.divider` | `#1C1620` | Boss bar divisions |
| `boss.pink` | `#F57FAB` | Pink boss bar |
| `boss.pink.highlight` | `#FD7FBB` | Top edge of pink boss bar |
| `boss.blue` | `#67ADFF` | Blue boss bar |
| `boss.blue.highlight` | `#7FBDFF` | Top edge of blue boss bar |
| `boss.green` | `#6ACE73` | Green boss bar |
| `boss.green.highlight` | `#7BFF7B` | Top edge of green boss bar |
| `boss.yellow` | `#FFCC55` | Yellow boss bar |
| `boss.yellow.highlight` | `#FFFD7D` | Top edge of yellow boss bar |
| `boss.purple` | `#AD72FF` | Purple boss bar |
| `boss.purple.highlight` | `#BD7BFF` | Top edge of purple boss bar |
| `boss.red` | `#E34B46` | Red boss bar |
| `boss.red.highlight` | `#FB7B7F` | Top edge of red boss bar |
| `boss.white` | `#EDE3CE` | White boss bar |
| `boss.white.highlight` | `#FDFBFF` | Top edge of white boss bar |
