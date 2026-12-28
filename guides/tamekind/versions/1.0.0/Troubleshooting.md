# Troubleshooting

Find your problem below. For the `/tamekind` checks, stand near the affected animal and use an account with operator permission.

## A behaviour never seems to fire

### 1. Look for a goal conflict

This is the most common cause.

```
/tamekind goals
```

The command shows every goal on the nearest animal, including goals from vanilla and other mods. It marks any that collide at the same priority.

Also look for a goal with a strictly *lower* priority number that holds `MOVE`. It wins every time, so a Tamekind behaviour below it in the table never gets to move the animal.

### 2. Check the animal

```
/tamekind dump
```

This shows its level-of-detail, herd size, alpha, sentinel, isolation, temperament, trust, danger, condition, scale and more.

### 3. Work through the common causes

Check these in order.

1. **The animal is opted out.** Leashed, mounted, named, breeding and tamed animals keep their vanilla AI by design. `dump` shows this.
2. **The animal is too far away.** Most behaviours only run at `FULL`, which means near a player. `/tamekind list` shows the tiers of nearby animals.
3. **That part of the mod is off.** Check `/tamekind config` and the active profile.
4. **A tag is empty.** A `TagKey` with no datapack file becomes an empty tag without any warning, and its behaviour stops applying to anything.

## Animals sound like they are being hurt

Update to 0.2.0 or later. Earlier versions used the generic hurt sound as an alert, so a herd sounded injured when you walked up to it. The animals were not taking damage. They now use their own voice at a higher pitch.

If you still hear hurt sounds on 0.2.0 or later, set `debugLogs=true`. The log will name the real source of the damage.

```
[Tamekind] DAMAGE cow#123 amount=2.00 type=mob attacker=wolf scale=1.180 hp=8.0/10.0
```

The cause may be a wild wolf. **Wolves hunt sheep, chickens and rabbits** as part of the predator food web. A *tamed* wolf never hunts its owner's livestock.

## Animals keep changing size

Update to 0.2.0 or later. In earlier versions the alpha's size bonus was checked every two seconds and could flicker on and off as grazing animals moved in and out of the herd.

To check an animal, run `/tamekind dump` and compare `scaleBase` with `scaleFinal`. The `modifiers` value is listed with them.

- **A steady gap** is normal. Babies and alphas have size modifiers.
- **A gap that keeps changing** is a problem.

## Animals escape a pen, or trample crops

**If animals leave a pen**, they are probably panicking and choosing an escape spot outside it. Raise `panicRadius` awareness, or set `panicEnabled=false` if you want a fully static farm.

**If crops are trampled**, check `stampedeCropDamageEnabled`. Crop trampling is **off by default**.

Stampede knockback only happens when a panicking herd is larger than `minStampedeHerdSize`. It skips babies and any animal opted out of Tamekind movement.

## Performance on a large farm

1. Run `/tamekind list` to see how many nearby animals are at each level-of-detail.
2. If most are `FULL`, lower `fullAiRange`.
3. If the slowdown comes when rain starts, lower `shelterSearchRadius`.

The start of rain is the mod's most expensive moment because whole herds look for shelter at once. The cost of that search scales cubically with its radius, so a small reduction helps a lot.

## Enabling diagnostics

1. Open the config file and set `debugLogs` to true.

   ```
   config/tamekind.properties
     debugLogs=true
   ```

2. Run `/tamekind reload`. You do not need to restart.

The log will then include the goal table with every collision once per config load, each change of alpha with the resulting scale, and the source of every hit an animal takes.

## Reporting something

Include these in your report.

1. The output of `/tamekind dump` for the animal involved
2. The output of `/tamekind goals` if a behaviour never fires
3. The `[Tamekind]` log lines with `debugLogs=true`
4. Your mod list, if another AI mod is installed
