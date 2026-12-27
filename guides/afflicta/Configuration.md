# Configuration

Boons & Blights requires **Minecraft Java 26.3 or 26.4.1**, Java 25, Fabric Loader 0.20.1 or newer and Fabric API. Install the same build on the server and every client. In singleplayer, install it in your client profile. Back up the world before trying a beta build.

## Turn off mob abilities

After the first world load, edit `config/status_plus.properties` on the server or in your singleplayer instance.

```properties
mobEffectsEnabled=false
```

Restart the server or Minecraft. Set the value back to `true` to restore the default.

This stops the [extra mob attacks](Mob-Attacks.md). Vanilla attacks still deal damage and existing effects expire normally. Players can still brew potions, build Shock and gain Bulwark from Guard. Other mods can still apply Boons & Blights effects.

## Library mode

Set `libraryOnly=true` to disable all built-in sources, including brewing, Dragon’s Breath, weapon triggers and extra mob abilities. Other mods can still apply effects. Restart Minecraft or the server after changing the file. The default is `false`.

See the [developer guide](Developers.md) for the API and an example.

## Visual effects

The particle artwork ships with the mod. Your Minecraft particle setting controls how much you see.
