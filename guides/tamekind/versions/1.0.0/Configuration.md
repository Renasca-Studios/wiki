# Configuration

Most players only need to pick a profile. For finer control, edit `config/tamekind.properties`, which Tamekind creates the first time it runs.

To apply an edit, run `/tamekind reload`, reload the world or restart.

## Profiles

A profile sets a matching group of values with one command.

```
/tamekind profile vanilla+
/tamekind profile realism
/tamekind profile simulation
```

| Profile | Character |
|---|---|
| `vanilla+` | herds, alerts, panic and trust only. No habitat, no stampede, no daily rhythm. Shorter ranges, cheaper |
| `realism` | the default shape. Everything on at moderate ranges |
| `simulation` | everything on, wider ranges, more frequent level-of-detail recalculation |

Individual keys in the file still override the profile the next time the config loads.

## The keys worth knowing

The file has more than a hundred keys. The ones below change the experience most.

### Master switches

Set `enabled` to false to turn off all of Tamekind. To turn off one part, use its own switch.

| Part of the mod | Key |
|---|---|
| Herds | `herdEnabled` |
| Alerts | `alertEnabled` |
| Panic | `panicEnabled` |
| Habitat | `habitatEnabled` |
| Trust | `trustEnabled` |
| Stampedes | `stampedeEnabled` |
| Daily rhythm | `dailyRhythmEnabled` |
| Babies staying near adults | `babyAnchoringEnabled` |
| Parents guarding hurt babies | `parentGuardEnabled` |
| Returning home | `homeReturnEnabled` |

If you prefer another mod's panic or shelter behaviour, switch off that part here and keep the rest of Tamekind running.

### Farm safety

These keys stop Tamekind from moving animals a player has claimed. All five are true by default.

- `respectLeashedAnimals`
- `respectMountedAnimals`
- `respectNamedAnimals`
- `respectBreedingAnimals`
- `respectTamedAnimals`

**Leave them true** unless you want Tamekind to move those animals.

### Performance

Start with `fullAiRange`, which is 48 by default. Most behaviour only runs inside this range. `simpleAiRange` and `hibernateRange` control the tiers farther out.

`shelterSearchRadius` is 15 by default and controls the most expensive single scan in the mod. Its cost scales cubically, so a small change makes a large difference.

### Opt-in systems

These are off by default because not everyone wants the changes they make.

| Key | What it adds |
|---|---|
| `conditionEnabled` | body condition that drains and is restored by grazing and drinking. **Non-lethal and floored**: a neglected animal gets slow and declines to breed, it never starves |
| `seasonalBreedingEnabled` | gates unattended breeding to a season |
| `stampedeCropDamageEnabled` | lets a panicking herd trample crops |

### Debugging

Turn on `debugLogs` to record

- the goal table and its collisions, once per config load
- each change of alpha and the resulting scale
- the source of every hit an animal takes

[Troubleshooting](Troubleshooting.md) shows how to enable it and what to look for.

## Why there is no full table here

Look in `config/tamekind.properties` for the complete list. **Every key has a comment beside it** explaining what it does. The file is generated from the mod's code, so it always matches the version you are running.
