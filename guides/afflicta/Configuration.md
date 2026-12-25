# Configuration

Afflicta requires **Minecraft Java 26.3**, Java 25, Fabric Loader 0.20.1 or newer and Fabric API. Install the same build on the server and every client. In singleplayer, install it in your client profile. Back up the world before trying an alpha build.

## Turn off mob abilities

After the first world load, edit `config/status_plus.properties` on the server or in your singleplayer instance. The file keeps Afflicta's original internal name.

```properties
mobEffectsEnabled=false
```

Restart the server or reopen the world. Set the value back to `true` to restore the default.

This stops the [extra mob attacks](Mob-Attacks.md). Vanilla attacks still deal damage and existing effects expire normally. Players can still brew potions, build Shock and gain Bulwark from Guard. Other mods can still apply Afflicta effects.

## Optional mods

Afflicta works on its own. If you use Regalia, install **Regalia 0.1.0-beta.15 or newer** with Trinkets Updated 4.2.1. Earlier Regalia builds cannot load with Afflicta alpha.12. Existing Rainmaker rings become [Thunderbolt Rings](Combat.md#chain-lightning).

The particle artwork ships with the mod. Your Minecraft particle setting controls how much you see.
