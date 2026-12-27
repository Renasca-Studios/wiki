# Heartwatch

See how much health a mob or another player has left. A bar appears above their head when they take damage or gain absorption.

![A cow has 6 health and 4 absorption. A pig has 10 health and 5 absorption. A sheep has 4 health and Bulwark II.](images/absorption.png)

## Reading the bars

The **red bar** shows health. Two HP equal one heart. The **gold bar** above it shows absorption, the extra HP that take damage first.

Wither turns the health bar dark gray. A fully frozen target has a blue bar. If both apply, Wither takes priority.

The pig started with **10 +8**. After a hit for 3 damage, it still has 10 HP and the gold number reads **+5**. Both bars use the same scale. A plus sign inside a full gold strip means absorption exceeds maximum health. The number shows the full amount.

Icons above the bar show up to six active effects. Harmful effects and movement effects come first. A small **2** on an icon means level II. A **+2** beside the icons means two more effects are active. Boss bars keep their own colors and divisions.

Aim at an enemy with a harmful effect like Slowness or Boons & Blights’s Corroded to see the bar even at full health. Look away and healthy targets fade out again.

## Distance and Curse

At the same distance, a chicken has a shorter bar than a zombie, and an iron golem has a longer one. Maximum HP sets the width. A hit changes the red fill. Absorption adds a gold strip without stretching the bar.

Bars shrink as the target moves away. Long names scale down to fit. If the name needs the whole line, the HP number moves beside the bar. When text gets too small to read, only the bars remain. Moving closer brings the names, HP and effect icons back.

With Boons & Blights, **purple on the right** shows how much maximum health Curse has locked on mobs and players. Even at full available health the purple section stays visible. The player below has healed all 14 available HP. Milk unlocks all three purple hearts and leaves them empty until the player heals.

![A player at 14 HP has purple across the last three hearts of the overhead bar. The local player has three cracked purple hearts on the right of the HUD.](images/curse.png)

## Why did a bar disappear?

- At full health with no absorption or locked hearts, the bar fades out in about three quarters of a second unless you’re aiming at a target with a harmful effect.
- Bars only appear within 32 blocks and in clear view. Sneaking players, invisible targets and players hidden by team settings stay hidden.
- In a crowd, up to 12 bars appear at once. The target under your crosshair gets first choice, followed by your most recent attacker and then the closest targets. If two bars overlap, one moves up or disappears until there is room.
- You see your own health on the hotbar. Spectators see no overhead bars.

## Multiplayer

Install Heartwatch and Fabric API on your client to see the bars. If the server runs **Heartwatch alpha.10**, you must have the same version to join. Servers with Heartwatch can send mob absorption and effects that Minecraft sometimes leaves out.

Use **alpha.10** on both sides to share short-lived effects and the overflow count. The server sends icons only for visible targets within 32 blocks. If someone crouches, turns invisible or disappears behind cover, their icons clear that same tick. Team rules that hide a player’s name also hide their icons.


**Alpha for Fabric 26.4.1.** There is no public download yet.

## Client colors


Open `config/heartsight.properties` after the first launch. Change any six-digit RGB value and restart Minecraft. Each player can use a different palette. Delete the file to restore all defaults on the next launch.

The frame, empty space and end caps apply to ordinary and boss bars. White leaves effect icons in their original colors. For health and boss bars, remove a `.highlight` line to let Heartwatch derive the top edge from its fill.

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
