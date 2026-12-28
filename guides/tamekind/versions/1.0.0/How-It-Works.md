# How It Works

Animals near you form herds, watch for danger and remember how you treat them. This page explains what you will see and what causes it.

## Herds

Animals herd with others of the same species within `herdSearchRadius`, which is 16 blocks by default. Their type must be in the `tamekind:herdable` tag.

**The alpha** is the visibly larger adult. It shares the shelter, grazing and water spots it finds, so the rest of the herd does not have to search separately. This also reduces the work the server does. The game picks the adult with the lowest UUID, which lets every member agree on the same alpha.

**The animal on watch** is the adult with its head up while the others eat. It looks around, scans a wider area than normal and warns the herd as soon as it sees danger. The shift changes with game time, so no animal stays on watch forever.

**Followers walk the alpha's route.** A moving herd stretches into a line along ground the alpha has already crossed. This keeps animals from bunching up or pushing through terrain the alpha went around.

## The flight response

An animal that notices a threat goes through these stages.

1. **Alert.** It spots a threat from outside the panic radius, stops and looks at it.
2. **Freeze.** It holds still. Rabbits and chickens, which are in `tamekind:freezers`, freeze far longer.
3. **Drift.** Partway through the freeze, it starts to back away slowly. Animals in `tamekind:freezers` skip this stage.
4. **Panic.** Once the threat is inside the panic radius, it runs.

### Where it runs

Animals compare possible escape spots before choosing one. They avoid dead ends, water edges and anything in `avoid_blocks`. Crops and snow are less attractive, and lit ground is preferred at night.

Babies panic at a shorter range and move more slowly. Wounded animals limp.

### How fear spreads

An animal that sees a threat warns nearby herd-mates. A cooldown stops the herd from scaring itself forever. Animals remember danger after the threat is out of sight, so expect them to stay skittish for a while.

### Why a herd may stop running

Adults that see enough herd-mates killed nearby stop fleeing and stand facing the threat. They never fight back.

The count fades over time. A herd farmed slowly over hours will not reach this point.

## Trust

Feed an animal to earn its trust. Crouch while you feed it to build trust faster. Each animal remembers each player separately, and that memory survives reloads. Trust fades at a steady rate.

As an animal comes to trust you

- your sprinting nearby frightens it less
- it slowly follows you when you are close
- feeding it can extend love mode once trust is high
- your hits stop creating danger memories once trust passes a threshold

Feeding one animal also builds a smaller amount of trust with the herd around it.

Hitting an animal costs trust. It also creates a danger memory that the animal shares with its herd, unless trust is above that threshold.

## Habitat and the daily rhythm

| When or where | What animals do |
|---|---|
| Rain and storms | Look for shelter |
| Midday | Heat-sensitive animals move into shade |
| Night | Look for lit ground and huddle together to sleep |
| Water edges | Drink |
| Grazing areas | Graze and actually eat the grass |
| Mud | Pigs wallow |
| Near nest blocks | Chickens lay eggs |

**Babies stay near an adult.** A calf that loses its parent calls out and searches. If a baby is hurt, its parent moves toward it to guard it and does not flee.

## Individuality

**Temperament** makes two cows in the same field react differently. Every animal is skittish, steady, bold or curious. This affects how far away it notices threats, how long it freezes and how quickly it learns to trust you. Temperament comes from the entity UUID and never changes.

**Size** varies between animals that spawn. A bred calf gets the midpoint of its parents' sizes, so choosing which animals you breed affects size over generations. Babies grow smoothly into adults, and the alpha gets a small extra size bonus.

## The predator food web

The tag `tamekind:predators_of/<prey>` lists the predators of an animal. Prey flees from everything on its list, and wolves and foxes hunt the prey they are listed for. You can change these lists with a datapack.

Modded predators are fled from but do not hunt through this tag. See [Mod Compatibility](Mod-Compatibility.md) for the reason.

Tamed predators never hunt on their own, as in vanilla. Your pet wolf will not attack your flock.

## Level of detail

Stay near an animal if you want to see its full behaviour. Tamekind places every animal in one of four tiers based on its distance from the nearest player.

1. `FULL`
2. `SIMPLE`
3. `SLEEP`
4. `HIBERNATE`

Most behaviour only runs at `FULL`, so animals across the map may appear to do nothing. Run `/tamekind list` to see how many nearby animals are in each tier.

These tiers keep herds affordable for the server. Each animal's tier is stored and refreshed at a slightly different time, which stops a large farm from recalculating everything on the same tick.

## What Tamekind never touches

Leashed, mounted, named, breeding and tamed animals keep their vanilla AI entirely. Tamekind's movement behaviours do not apply to them, so vanilla farms keep working as their builders expect.

Loot tables, drops and breeding mechanics are also unchanged. There are no new items, blocks, entities or recipes.
