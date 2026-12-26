# Afflicta

| Effect | Source | Duration | What happens | How to remove |
| --- | --- | --- | --- | --- |
| ![](images/shock.png) **Shock** | Tridents, guardian beams, [Regalia](#regalia) | 8s per level | Three levels trigger Overloaded. Shock itself deals no damage. | No cure. Each level expires separately or is spent at III. |
| ![](images/overloaded.png) **Overloaded** | Shock III | 1s | Sparks and a rising crackle warn you. Lightning then hits for 2 hearts and can jump twice for 1½ and 1 heart. Each jump adds one Shock. | Ends when the bolt strikes. Move away from teammates before it lands. |
| ![](images/bulwark.png) **Bulwark** | [Guard](Brewing.md), armored vindicators, Regalia | 30s per level, 60s with Iron Vow | The next damaging hit deals 25%, 50% or 75% less damage. | One damaging hit spends all levels. A full block keeps them. |
| ![](images/corroded.png) **Corroded** | [Etching](Brewing.md), witches, large slimes, magma cubes, Regalia | 6s per level | Lose 25% of your armor at I or 50% at II. Durability stays intact. | Drink milk or wait for each level to expire. |
| ![](images/exposed.png) **Exposed** | Axe disables your shield, Bodkin Ring | 4s | The next direct hit deals 25% more damage. | The next direct hit spends it. It expires after 4s. |
| ![](images/marks.png) **Curse marks** | Endermen, dragon breath | 60s from the last mark | Three marks apply Curse. | Drink milk to clear all marks, or avoid new marks for 60s. |
| ![](images/curse.png) **Curse** | Three Curse marks | 60s per heart | Each level locks one heart of maximum health. | Each bucket of milk unlocks the oldest heart. Each heart also expires on its own. |
| ![](images/cough.png) **Spore Sickness** | Touch a bogged’s spore cloud | 8s / 16s / 32s outside | You can’t sprint. The sickness reaches II after 2s in the cloud and III after 4s. | Leave the cloud and wait, or drink milk or honey. |

**Afflicta 0.1.0-alpha.17 for Fabric 26.3** is a private preview. Servers running Afflicta check for the same version on every client. There is no public download yet.

**Lightning range** is 4 blocks per jump, or 8 from a target underwater. Guardians and elder guardians are immune. Rain has no effect.

## Regalia

With [Regalia beta.20](Configuration.md#optional-mods), you can find [11 rings and 2 amulets](https://renasca-studios.github.io/wiki/regalia/jewelry/?collection=afflicta). The **Rampart Ring** grants Bulwark when you block. Wear **Iron Vow** to make it last twice as long and share it with a nearby ally.

Wear [Enamel](https://renasca-studios.github.io/wiki/regalia/jewelry/#enamel) to prevent new levels of Corroded. If you already have one level, it can’t climb to two while you wear the ring. The first level still lasts six seconds from the original hit.

## Try it yourself

Find a group of zombies and hit the toughest one with three fully charged trident jabs. Watch the blue bolts jump from one zombie to the next.

Hold **Shift** over a trident, axe or brewing ingredient for a hint.

[Combat](Combat.md) | [Brewing](Brewing.md) | [Mob attacks](Mob-Attacks.md) | [Setup](Configuration.md)
