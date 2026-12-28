# Heartwatch

Heartwatch shows how much health a mob or another player has left. Hit something and a bar appears above its head. The bar also appears when a target gains absorption.

**Alpha for Fabric 26.3.** There is no public download yet. To play on a server that runs Heartwatch, check the version rule under [Multiplayer](#multiplayer).

![A cow has 6 health and 4 absorption. A pig has 10 health and 5 absorption. A sheep has 4 health and Bulwark II.](images/absorption.png)

## Reading the bars

Numbers are in HP, and two HP equal one heart.

| What you see | What it means |
| --- | --- |
| **Red bar** | Current health |
| **Gold bar** above the red one | Absorption, the extra HP that take damage first |
| Plus sign inside a full gold strip | Absorption exceeds maximum health, and the number shows the full amount |
| **Purple on the right** | Maximum health locked by Curse from Boons & Blights |
| Small **2** on an effect icon | The effect is level II |
| **+2** beside the icons | Two more effects are active |

The pig in the picture started with **10 +8**. A hit for 3 damage came out of its absorption, so it still has 10 HP and the gold number now reads **+5**. The red and gold bars use the same scale, so you can compare their lengths directly.

Up to six active effects appear as icons above the bar, with harmful effects and movement effects first.

To check an enemy at full health, aim at it while it has a harmful effect such as Slowness or Corroded from Boons & Blights. Its bar shows while you aim, then fades again when you look away if the target is healthy.

Boss bars keep their own colors and divisions.

## Distance and Curse

A wider bar means a target with more maximum HP. At the same distance, a chicken has a shorter bar than a zombie, and an iron golem has a longer one. Damage changes the red fill and leaves the width alone. Absorption adds its gold strip without stretching the bar.

Bars shrink as the target moves away. Once the text would be too small to read, only the bars remain. Move closer to bring back the names, HP and effect icons.

Long names scale down to fit. If a name needs the whole line, the HP number moves beside the bar.

With Boons & Blights installed, Curse can lock part of a mob's or player's maximum health. The locked part is purple and stays visible even when the target has healed all the health it can.

The player below has healed all 14 available HP, with three hearts still locked. Drinking milk unlocks all three. They stay empty until the player heals.

![A player at 14 HP has purple across the last three hearts of the overhead bar. The local player has three cracked purple hearts on the right of the HUD.](images/curse.png)

## Why did a bar disappear?

- **The target is healthy.** At full health with no absorption or locked hearts, the bar fades out in about three quarters of a second. It stays if you're aiming at a target with a harmful effect.
- **The target is too far away or behind cover.** Bars only appear within 32 blocks and in clear view.
- **The target is hidden.** Sneaking players, invisible targets and players hidden by team settings have no visible bar.
- **There are too many targets.** Up to 12 bars appear at once. The target under your crosshair comes first, then your most recent attacker, then the closest targets.
- **Two bars overlap.** One moves up or disappears until there is room.
- **You're spectating.** Spectators see no overhead bars.

You won't see a bar for yourself. Your own health is on the hotbar.

## Multiplayer

You need Heartwatch and Fabric API on your client to see the bars. If the server runs **Heartwatch alpha.8**, you must have the same version to join.

A server with Heartwatch can send mob absorption and effects that Minecraft sometimes leaves out. With **alpha.8** on both sides, you also get short-lived effects and the count of effects that don't fit beside the icons.

Effect icons won't give away a hidden player. The server sends them only for visible targets within 32 blocks. If someone crouches, turns invisible or disappears behind cover, their icons clear that same tick. Team rules that hide a player's name also hide their icons.

## Client colors

Each player can choose their own palette.

1. Launch the game once with Heartwatch installed.
2. Open `config/heartsight.properties` and change any six-digit RGB value.
3. Restart Minecraft.

To restore all defaults, delete the file and launch the game again.

The `frame`, `empty` and `ends` colors apply to both ordinary and boss bars. Leave `effects.tint` white to keep effect icons in their original colors. For health and boss bars, you can remove a `.highlight` line and Heartwatch will derive the top edge from the fill color.

| Setting | Default | Changes |
| --- | --- | --- |
| `frame` | `#1C1620` | Bar border |
| `empty` | `#483036` | Missing health |
| `ends` | `#C39D6E` | End caps |
| `health` | `#E45249` | Current health |
| `health.highlight` | `#FD7B79` | Top edge of current health |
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
