# Configuration

Install the same build of Boons & Blights on the server and every client. For singleplayer, install it in your client profile. Back up the world before trying a beta build.

You need all of these.

- **Minecraft Java 26.4 or 26.4.1**
- Java 25
- Fabric Loader 0.20.1 or newer
- Fabric API

## Change settings in game

Install [Mod Menu](https://modrinth.com/mod/modmenu) and [YetAnotherConfigLib](https://modrinth.com/mod/yacl) on your client to use the settings screen. Both are optional. Open **Mods > Boons & Blights > Configure**.

**Particle density** goes from 0 to 100 percent and starts at 100. At 0, all particles from this mod are hidden, including the Exposed shield cue. Select **Save** to apply the change immediately.

You can also set the density by hand. Edit this line in `config/status_plus-client.properties`, then restart Minecraft.

```properties
particleDensity=100
```

### Singleplayer only

On the title screen or in a singleplayer world, the **Singleplayer only** section also has switches for **Extra mob abilities** and **Library mode**. Restart Minecraft after changing either one. They apply to every world you host and never change a remote server.

## Turn off mob abilities

Use this setting if you want the potions and combat effects without the [extra mob attacks](Mob-Attacks.md).

1. Load a world once.
2. Open `config/status_plus.properties` on the server or in your singleplayer instance.
3. Change this line.

```properties
mobEffectsEnabled=false
```

4. Restart the server or Minecraft.

Vanilla attacks still deal damage, and effects that are already active expire normally. Players can still brew potions, build Shock and gain Bulwark from Guard. Other mods can still apply Boons & Blights effects.

To bring the attacks back, set the value to `true`, which is the default, and restart.

## Library mode

Set `libraryOnly=true` in the same file if you only want other mods to apply these effects. It disables all built-in sources, including brewing, Dragon’s Breath, weapon triggers and extra mob abilities. The default is `false`.

Restart Minecraft or the server after changing the file.

Mod authors can find the API and an example in the [developer guide](Developers.md).

## Visual effects

To see more or fewer particles, change your Minecraft particle setting. The particle artwork ships with the mod.
