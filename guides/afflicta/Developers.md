# Using Boons & Blights as a library

Your mod can apply Shock, Bulwark, Curse and the other effects through `AfflictaApi`. Call it on the server thread. The server owns the levels, timers and damage. The same jar on each client supplies the icons, particles, sounds and health display.

## Add the dependency

You need Java 25, Fabric Loader 0.20.1 or later and Fabric API. Use the jar that matches your project. The example below is for a 26.3 Fabric Loom project. For 26.4.1, use `afflicta-0.1.0-beta.6+26.4.jar`.

1. Place your copy of the preview jar in your project’s `libs` directory.
2. Add the dependency to `build.gradle`.

```groovy
dependencies {
    implementation files('libs/afflicta-0.1.0-beta.6+26.3.jar')
}
```

3. Add `"status_plus": ">=0.1.0-beta.1"` inside `depends` in your `fabric.mod.json`.
4. Install Boons & Blights separately on both sides. Keep its classes out of your jar.

Clients must match the server's exact Boons & Blights version.

## Choose the sources

Decide which built-in sources should run alongside your mod. Both switches are in `config/status_plus.properties` and belong to the server. Restart the game or dedicated server after a change.

- **Only integrations apply effects.** Set `libraryOnly=true`. This turns off Boons & Blights's own weapon hits, mob abilities, lightning, brewing and drinking Dragon's Breath, along with its other sources. Existing timers continue to run. The default is `false`.
- **Everything except the extra mob abilities.** Leave `libraryOnly=false` and set `mobEffectsEnabled=false`. The default for `mobEffectsEnabled` is `true`.

## Apply an effect

This example adds one level of Shock when a projectile hits. Call the method once when your projectile hits a living target, and pass the shooter as the attacker. A successful third level arms the lightning strike with its one-second warning.

```java
import net.minecraft.world.entity.LivingEntity;
import studio.renasca.statusplus.api.AfflictaApi;

public final class StormShot {
    public static boolean onImpact(LivingEntity shooter, LivingEntity target) {
        return AfflictaApi.shock(shooter, target, 1);
    }
}
```

Always apply doses through the API so the timer, immunity and visual cue agree. Levels start at one, and zero means the effect isn't present. For example, `AfflictaApi.level(target, AfflictaApi.Effect.CURSE)` returns zero if the target has no locked hearts.

| Call | Behavior |
| --- | --- |
| `shock(attacker, target, levels)` | Add Shock and check the threshold. Returns whether the application succeeded. |
| `bulwark(target, levels)` | Protect against one damaging hit, up to level III. |
| `corrode(attacker, target, levels)` | Reduce effective armor. For an environmental source, pass the target twice. |
| `expose(target)` | Open a four-second window for the next direct hit. |
| `curse(target)` | Call after damage. Locks exactly the missing HP for 60 seconds. Existing locks retain their deadlines. Full health, Endermen, the Ender Dragon and Curse immunity prevent new locks. |
| `sporeContact(player)` | Call every tick a ServerPlayer touches spores. Stop on exit. |
| `level(target, effect)` | Read the displayed level or zero. |
| `cleanse(target, effect)` | Clear the effect and its timers. Shock and Overloaded reject cleansing. |
| `libraryOnly()` | Check whether built-in sources are disabled. |

**Curse timing.** Curse uses a single deadline for all locked HP. Applying it again refreshes that deadline even when the locked amount stays the same. The API returns 1 while health is locked and 0 otherwise. Milk clears the lock without healing. The original `Blights.lockHeart(target)` entry point follows the same rules.

**Effect constants.** `Effect` contains `SHOCK`, `OVERLOADED`, `BULWARK`, `CORRODED`, `EXPOSED`, `CURSE` and `SPORE_SICKNESS`. Use `effect.holder()` to look up an effect for display.

**Optional integration.** Check `FabricLoader.getInstance().isModLoaded("status_plus")` before calling a separate class that imports Boons & Blights. Test your mod in library mode and with the jar absent.
