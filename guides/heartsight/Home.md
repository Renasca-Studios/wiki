# Heartsight

See how much health a mob or another player has left. A bar appears above their head when they take damage or gain absorption.

![A cow has 6 health and 4 absorption. A pig has 10 health and 5 absorption. A sheep has 4 health and Bulwark II.](images/absorption.png)

## Reading the bars

The **red bar** shows health. Two HP equal one heart. The **gold bar** above it shows absorption, the extra HP that take damage first.

The pig started with **10 +8**. After a hit for 3 damage, it still has 10 HP and the gold number reads **+5**. Both bars use the same scale. If absorption fills the bar, the number still shows the full amount.

Icons above the bar show up to six active effects. A small **2** on an icon means level II. Boss bars keep their own colors and divisions.

## Why did a bar disappear?

- At full health with no absorption, the bar fades out in about three quarters of a second.
- Bars only appear within 32 blocks and in clear view. Sneaking players, invisible targets and players hidden by team settings stay hidden.
- In a crowd, up to 12 bars appear at once. Nearby targets get priority. If two bars overlap, one moves up or disappears until there is room.
- You see your own health on the hotbar. Spectators see no overhead bars.

## Multiplayer

Install Heartsight and Fabric API on your client to see the bars. Adding the same build to the server lets you see mob absorption and effect icons that Minecraft can otherwise leave out. Friends without Heartsight can still join.

Earlier builds were called **Lifelines**. Replace the old jar when you update. Both names use the same mod ID.

**Alpha for Fabric 26.3.** This build has no settings screen or configuration file yet. There is no public download.
