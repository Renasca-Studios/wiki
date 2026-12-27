# Traits & Tomes

Press **J** to spend points on your character. You keep your ranks, discoveries and progress when you die or change gear.

**Private preview 0.1.0-alpha.2 for Fabric 26.3.** Each client needs the same version as the server, Fabric API and Pufferfish’s Attributes.

![The traits screen at level zero with eight starting traits and the Reset Tome button.](images/traits-menu.png)

## Spending points

Left-click a trait to add a rank. Right-click to undo a pending rank. Choose **Confirm** to spend the points. A rank costs one point and each trait has ten ranks. The screen only shows traits you’ve discovered.

## Earning points

You start at level 0. Each level gives one point. The first level takes 100 character XP and each new level costs 25 XP more than the previous one. Vanilla XP from orbs, enchanting and grindstones is separate. Use `/traits` to check your progress.

| Activity | Character XP |
| --- | ---: |
| Kill a hostile mob | 2 |
| Break 20 mature crops, including cocoa and nether wart | 10 |
| Discover a biome after your starting biome | 40 |
| Complete your first trial in each trial chamber | 100 |
| Help defeat a Wither, Ender Dragon, Warden or elder guardian | 100 |

A trial chamber awards XP once per player, even if you clear several spawners. A standalone trial spawner counts as its own chamber.

Each boss victory awards the full 100 XP to every credited player. You can deal damage, block the boss’s attack or heal a teammate fighting it. Only the first discovery grants the extra trait point.

### Trait Tome

Right-click a Trait Tome in your hand for one permanent point. You can spend it even after reaching the default level cap of 50. Unread books can be stored or traded.

Ancient City chests, bastion treasure chests and End City treasure chests each have a 1% chance to contain a tome.

### Reset Tome

Use a Reset Tome in your hand or select **Reset** in the traits screen. Confirm to spend one book and recover every point you’ve spent. You keep all your discoveries. The screen counts books in your inventory and offhand.

Hostile mobs have a 0.4% chance to drop a Reset Tome.

## Starting traits

| Trait | Effect | Per rank | Rank 10 |
| --- | --- | ---: | ---: |
| Vitality | Maximum health | +1 HP | +5 hearts |
| Endurance | Hunger exhaustion | −4% | −40% |
| Swiftness | Sprint speed | +2% | +20% |
| Recovery | Healing received | +5% | +50% |
| Poise | Knockback resistance | +5% | +50% |
| Quick Hands | Time to eat or drink | −3.5% | −35% |
| Reach | Melee and block interaction range | +0.3 blocks | +3 blocks |
| Deadeye | Arrow speed | +5% | +50% |

## Discoveries

These traits start at rank zero when you unlock them. You choose where to spend each point.

| Trait | How to unlock | Effect per rank |
| --- | --- | --- |
| Aegis | Survive with a Totem of Undying | Harmful effects wear off 10% faster |
| Alchemy | Brew a lingering potion | +5% splash and lingering potion radius |
| Angling | Fish up treasure in open water | −5% fishing wait time |
| Husbandry | Breed two animals | +10% growth from feeding young animals |
| Kinship | Tame an animal | Your tamed animals take 5% less damage |
| Long Ride | Ride a horse for 1,000 blocks | +4% mount speed |
| Smithing | Repair a diamond item at an anvil | −6% anvil repair cost |
| Vaulting | Jump across a four-block gap on foot | +3% jump height |

Aegis changes how long a new effect lasts. At rank ten a 30-second harmful effect wears off in 15 seconds.

### Discoveries that also give a point

The first time you unlock one of these traits, you also get one permanent point. It goes straight to your balance. You can spend it on any discovered trait.

| Trait | How to unlock | Effect per rank |
| --- | --- | --- |
| Bloodlust | Help defeat the Wither | Heal for 0.75% of damage dealt |
| Breach | Complete an ominous trial | Melee hits ignore 0.5 armor points |
| Dominion | Help defeat the Ender Dragon | +2.5% damage against targets with more maximum health than you |
| Fortitude | Help defeat the Warden | Take 3% less damage while below half health |
| Pack Leader | Tame every wolf variant | Your tamed animals deal 6% more damage |
| Undertow | Help defeat an elder guardian | +6% swim speed |

## Server settings

Edit `config/traits_and_tomes.properties` and restart the server or local game.

| Setting | Default | What it changes |
| --- | ---: | --- |
| `maxLevel` | 50 | Set to 0 for unlimited levels. XP costs keep increasing. |
| `firstLevelXp` | 100 | XP for level one, minimum 1 |
| `additionalXpPerLevel` | 25 | Extra XP required for each level |
| `traitTomeChance` | 0.01 | Chance per eligible chest, from 0 to 1 |
| `resetTomeChance` | 0.004 | Chance per eligible kill, from 0 to 1 |
| `xp.hostile` | 2 | XP per qualifying kill |
| `xp.crop` | 10 | XP per 20 mature crops |
| `xp.biome` | 40 | XP per new biome |
| `xp.trial` | 100 | XP per qualifying trial |
| `xp.boss` | 100 | XP per qualifying boss victory |

Set a reward to 0 to disable that source of character XP.
