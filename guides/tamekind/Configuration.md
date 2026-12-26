# Configuration

Tamekind creates `config/tamekind.properties` on first launch. Existing files are preserved on upgrade. Add a missing key on its own line if you want to change its default.

Run `/tamekind reload` after editing the file. A failed reload keeps every active setting and preserves the file for repair. On startup an invalid file leaves the built-in defaults active. Fix the key named in the message and reload again. A successful reload reads missing keys from the built-in defaults and clears temporary profiles.

## Accepted values

Use `true` or `false` for switches. Values ignore surrounding spaces. Numbers must be finite. The allowed bounds include both endpoints.

| Settings | Limits |
| --- | --- |
| `shelterSearchRadius`, `grazeSearchRadius`, `drinkSearchRadius` | 0 to 16 blocks horizontally |
| `shelterVerticalRadius` | 0 to 6 blocks above and below |
| `panicCandidateCount`, `panicEscapeDistance`, `panicDropCheckDepth` | 1 to 32 candidates, 1 to 32 blocks away, 0 to 12 blocks down |
| Other configured animal search radii | 0 to 64 blocks. Threat scans stop at 96 blocks after modifiers |
| `fullAiRange`, `simpleAiRange`, `hibernateRange` | 0 to 512 blocks in ascending order, ties allowed |
| `homeReturnMinDistance`, `homeReturnMaxDistance` | 0 to 256 blocks, minimum no greater than maximum |
| Crowd limits, minimum herd sizes, `cullVengeanceThreshold` | 0 to 4096. Set the hard crowd limit to 0 to disable the check. Otherwise keep the soft limit at or below the hard limit |
| Timers and intervals | 0 to 51,840,000 ticks. Some goals enforce a minimum delay |
| `seasonLengthDays`, `breedingSeason` | 1 to 36,500 days and one of `spring`, `summer`, `autumn`, `winter` or `any` |
| Speed settings, panic multipliers, `stampedeKnockback`, `panicSoundVolume`, `mountFoodTrustMultiplier`, `crouchFeedTrustMultiplier`, `sentinelAlertRadiusMultiplier`, `isolationAlertMultiplier` | 0 to 8, except `limpSpeedMultiplier` which is a fraction |
| Other decimal settings | 0 to 1, including trust gains and thresholds, body condition, size variation, `stampedeHerdScaling` and probabilities |

Habitat and escape searches skip unloaded chunks. At maximum range one shelter search can still inspect up to 14,157 positions. Lower the horizontal radius first if dense herds cost too much server time.

## Profiles

Use one of these temporary presets.

```
/tamekind profile vanilla+
/tamekind profile realism
/tamekind profile simulation
```

| Profile | Character |
|---|---|
| `vanilla+` | short ranges with herding, alerts, panic and trust. Disables habitat, stampedes and daily rhythm |
| `realism` | moderate ranges with habitat, stampedes and daily rhythm |
| `simulation` | wider ranges and more frequent distance checks |

A profile changes the running game. The next reload reapplies file settings and clears the active preset label. Opt-in features have their own settings.

## Common settings

The generated file documents the remaining options.

### Master switches

`enabled=false` stops Tamekind behaviour. Switches for individual systems include `herdEnabled`, `alertEnabled`, `panicEnabled`, `habitatEnabled`, `trustEnabled`, `stampedeEnabled`, `dailyRhythmEnabled`, `babyAnchoringEnabled`, `parentGuardEnabled` and `homeReturnEnabled`.

`predatorTurfConflictEnabled=false` stops Tamekind's wolf-versus-fox pursuit and flight. Vanilla targeting can still occur.

### Farm safety

The flags `respectLeashedAnimals`, `respectMountedAnimals`, `respectNamedAnimals`, `respectBreedingAnimals` and `respectTamedAnimals` default to true. They prevent Tamekind movement goals from starting and interrupt a current movement goal when its animal becomes exempt. Tamed mounts such as horses, llamas and camels count too. Feeding and trust can still work for these animals.

In 1.1.0, `breedingCrowdControlEnabled` checks the number of same-species animals nearby when an ordinary feed would begin breeding. The chance of refusing increases between `breedingCrowdSoftLimit` and `breedingCrowdHardLimit`. Refusal leaves the food with the player. Growth and pet healing remain available.

> **Private preview for Minecraft 26.3 (1.1.1-alpha.2)**
>
> New configs have no breeding limit. With `breedingCrowdControlEnabled=true`, animals in the same pen count toward `breedingCrowdHardLimit` (24 by default) within `breedingCrowdRadius` (6 blocks). The soft limit is ignored. Breeding no longer fails at random.
>
> Nest visits, wallowing and searches for grass use `dailyRhythmEnabled` and `grazeSearchRadius` (5 blocks). A hen can return to a nest she remembers within `herdSearchRadius`. Only animals fleeing together add force to a stampede. Simultaneous collisions give each target one combined shove.
>
> `calmerBreedingTrustThreshold` no longer affects riding speed. Passive trust requires sight and uses `idleBondRadius` (8 blocks) and `idleBondTickInterval` (600 ticks).
>
> With `territorialRetaliationEnabled`, adults count only kills they see. By default, three kills with no more than five minutes between them trigger a warning of up to 10 ticks. `cullVengeanceTicks` controls how long animals remember that warning (two minutes by default). More kills refresh the memory without extending the pause.

Both grass consumption and crop trampling require the `minecraft:mob_griefing` game rule. You can disable this rule and still see animals grazing.

### Performance

Most behaviour runs within `fullAiRange` (48 blocks). `simpleAiRange` and `hibernateRange` handle more distant tiers. `shelterSearchRadius` (15) controls the width and depth searched for cover. `shelterVerticalRadius` controls the height searched.

### Opt-in systems

Each of the following defaults to false.

| Key | What it adds |
|---|---|
| `conditionEnabled` | With daily rhythm active, completed grazing and drinking restore body condition. Worn animals slow down and decline ordinary breeding without consuming food. Named, leashed, mounted and tamed animals with protected movement skip this penalty because they cannot forage. Low condition never deals damage. |
| `seasonalBreedingEnabled` | Restricts unattended breeding to `breedingSeason` (spring by default). The vanilla pairing check still accepts a pair with a player-fed parent. Use `any` for all seasons. |
| `requireChickenNest` | Restores the previous strict nesting behaviour. Chickens need a block in `tamekind:nest_blocks` below or beside them to lay eggs. |
| `stampedeCropDamageEnabled` | Lets a panicking herd trample crops when mob griefing is on. |

### Debugging

`debugLogs` logs the goal table with collisions once per config load, narrates alpha handovers with the resulting scale, and names the source of every hit an animal takes. See [Troubleshooting](Troubleshooting.md).
