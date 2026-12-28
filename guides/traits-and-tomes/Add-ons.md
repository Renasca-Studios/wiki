# Adding traits

Use Java 25 and the matching Fabric build of Traits & Tomes on both sides. Add a dependency on `traits_and_tomes` in your Fabric metadata. For local development, place the jar in `libs` and use `implementation files("libs/traits_and_tomes-0.1.0-alpha.7+26.4.jar")` in Gradle. Include Fabric API and Pufferfish’s Attributes at runtime.

## Attribute bonuses without Java

Put `traits_and_tomes.json` beside your mod's `fabric.mod.json`. The mod ID becomes the namespace. A mod with ID `trails` can declare these two traits.

```json
[
  {
    "path": "brisk",
    "per_rank": 5,
    "unit": "%",
    "starter": true,
    "attribute": "minecraft:movement_speed",
    "operation": "add_multiplied_total"
  },
  {
    "path": "shell",
    "per_rank": 1,
    "attribute": "minecraft:armor",
    "operation": "add_value",
    "awards_point": true
  }
]
```

Brisk is visible immediately. Shell stays hidden until an operator or a server function runs `traits @s unlock trails:shell` as a player. For example, a vanilla advancement can call that function when its criteria are met. Only the first discovery grants the extra point. Omitting both boolean fields gives a hidden trait with no bonus point.

Each rank adds the displayed value. `add_value` uses raw units. `add_multiplied_base` and `add_multiplied_total` take percentage points, so 5 means 5%. The attribute must exist and apply to players. Bonuses are transient and follow the player's ranks through spending, reset, login and respawn. Restart after changing definitions.

## Unlock Shell from buried treasure

Create `data/trails/advancement/discover_shell.json`. Minecraft runs this hidden advancement when a player generates buried treasure loot. It has no display entry and adds no advancement tab.

```json
{
  "criteria": {
    "treasure": {
      "trigger": "minecraft:player_generates_container_loot",
      "conditions": {
        "loot_tables": "minecraft:chests/buried_treasure"
      }
    }
  },
  "rewards": {
    "function": "trails:unlock_shell"
  }
}
```

In `data/trails/function/unlock_shell.mcfunction` put this single line.

```mcfunction
traits @s unlock trails:shell
```

Join with matching copies of the add-on. Brisk should be visible immediately. Open a fresh buried treasure chest to discover Shell and earn one point. A second chest still gives any configured chest XP. It cannot grant another discovery point.

## Custom events and effects

Add `"traits_and_tomes:traits": ["example.TrailTraits"]` to the `entrypoints` object in Fabric metadata. The following class registers a starter and an unlockable trait. It runs on the common side.

```java
package example;

import net.minecraft.resources.Identifier;
import studio.renasca.traits.Trait;
import studio.renasca.traits.TraitRegistry;

public final class TrailTraits implements TraitRegistry.Provider {
    public static Trait stamina;
    public static Trait navigator;

    @Override
    public void register(TraitRegistry registry) {
        stamina = registry.starter(Identifier.parse("trails:stamina"), 2, "%");
        navigator = registry.unlockable(Identifier.parse("trails:navigator"), 5, "%", true);
    }
}
```

Call `Traits.unlock(player, TrailTraits.navigator)` from a server callback after the player completes your goal. Use `studio.renasca.traits.Traits` and a `ServerPlayer`. The method returns true only on the first discovery. It handles the toast, points and synchronization. To access an existing trait, call `TraitRegistry.find(Identifier.parse("trails:shell"))` after registration.

A Java provider supplies its own gameplay logic. For a bonus to a movement distance in your mod, use `distance * (1 + TrailTraits.navigator.bonus(player) / 100.0)`. Use `rank(player)` for a discrete effect. For persistent player attributes, override `refresh(ServerPlayer player)` to reconcile your transient modifiers and remove them at rank zero. Repeated refreshes must give the same result.

## Card and tooltip

For `trails:shell`, put an 80 by 100 PNG in `assets/trails/textures/gui/traits/shell.png`. Define these keys in `assets/trails/lang/en_us.json` and localize them in your other languages.

```json
{
  "trait.trails.shell": "Shell",
  "trait.trails.shell.effect": "Armor",
  "trait.trails.shell.goal": "Find a buried treasure chest."
}
```

Starter traits use the shared starter text. The book shows ten ranks and formats `HP` and `blocks` in the player's language. Other unit strings are literal.

## Saves and compatibility

Keep IDs permanent. The save uses the entire add-on ID and path while existing built-in keys stay unchanged. Never store the result of `ordinal()`. Register in a deterministic order. Matching mod versions, definitions and order are checked at login. Removing an add-on hides its ranks and reserves spent points until the player uses a Reset Tome or reinstalls it.
