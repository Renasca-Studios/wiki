# The Illager War

Every illager belongs to one of five factions. Each faction fights in its own way, remembers what you do to its named members and may send someone after you.

| What happened | Where to look |
|---|---|
| A named illager escaped from you | [Grudges](#grudges) and [Nemesis scars](#nemesis-scars-140) |
| An armored hunter is on your trail | [Bounty Hunters](#bounty-hunters) |
| You want a faction to calm down | [Heat and Forgiveness](#heat-and-forgiveness) |
| You are about to enter a mansion or outpost | [Strongholds](#strongholds) |
| A raid is behaving differently | [Raid assault buffs](#raid-assault-buffs-via-illagerraidassaultgoal), [Raid Finale](#raid-finale) and [Raid Predation](#raid-predation) |

Run `/warband intel` to see your current heat and the survivors who hold a grudge against you.

## The Factions

| Faction | Doctrine | Rival |
|---------|----------|-------|
| **Black Horn** | Hunt | Pale Axe |
| **Pale Axe** | Siege | Black Horn |
| **Red Ledger** | Command | Ash Banner |
| **Ash Banner** | Burn | Red Ledger |
| **Iron Choir** | Ambush | (self - no peer) |

## Doctrine effects

A faction's doctrine decides where its members stand in a fight and which buffs they get in a raid.

### Positioning (in combat, via IllagerDoctrineGoal)

- **Hunt** (Black Horn) sends every role after you when you are more than 10 blocks away.
- **Siege** (Pale Axe) keeps its bruisers attacking. They never hold a line and wait.
- **Ambush** (Iron Choir) sends everyone except bruisers around you in a wide 11-block radius to strike from concealment.
- **Burn** (Ash Banner) moves marksmen and support in to a 6-block radius to set targets alight.
- **Command** (Red Ledger) keeps marksmen and leaders in a tight forward firing line at 8 blocks.

### Raid assault buffs (via IllagerRaidAssaultGoal)

These apply during a raid once the squad has picked a villager or iron golem as its priority target.

- **Hunt** gives bruisers and skirmishers **Speed II** for 4 seconds, in place of Speed I.
- **Siege** gives bruisers **Strength I and Resistance I** for 4 seconds.
- **Command** gives every member **Strength I** when the squad has 2 or more members. Bruisers and leaders also get **Resistance I**.
- **Burn** sets priority villagers on fire for 3 seconds. Bruisers and skirmishers also ignite the golem or player they are fighting for 2 seconds.
- **Ambush** gives every squadmate **Speed II and Strength I** for 4 seconds.

## Heat and Forgiveness

Heat measures how angry a faction is with you. It drives bounty hunters and stronger revenge. Each player has separate heat with each faction, and there are three ways to lower it.

- **Wait it out.** Stay out of a faction's affairs and its heat drops by about 1 for every 10 seconds you are online. Cooling down from the maximum takes roughly 20 minutes online. Offline time does not count.
- **Kill its rivals.** Killing a named member of a faction's rival lowers that faction's heat against you. Iron Choir is its own rival, so its deaths help you with nobody.
- **Kill the Warmarshal.** This breaks the seat of power and ends grudges from that mansion.

## Grudges

If you wound a named illager and it survives, it remembers you.

1. The wounded illager flees.
2. Days later, it returns at the head of a small revenge patrol.
3. The patrol heads for **the very spot the wound was dealt**.

A rival faction may intercept that patrol on the way. In multiplayer, nearby players who took part can share the grudge and the faction heat, and patrol size can scale with nearby active players.

Dying does not clear a grudge. It is stored on the player and copied across death.

## Nemesis scars *(1.4.0)*

A named survivor that escapes you comes back **adapted to how you fought it**. Change your weapon before the rematch.

| You killed its ally with | It returns |
|---|---|
| Fire | immune to fire |
| Arrows | in a Projectile Protection helmet |
| Melee | no longer staggering (knockback resistance) |
| Explosions | in a Blast Protection chestplate |

Each adaptation really works in combat. The revenge party announces what changed, and `/warband intel` lists each survivor's scar along with its anger and attempts.

A survivor keeps its scar until a later fight teaches it a different one. A fight that leaves no scar does not remove the old one. Grudges saved before 1.4.0 load normally with no scar.

## Bounty Hunters

Kill enough named members of a faction and it puts a price on you. An elite enforcer from that faction then spawns and follows your trail. It is less dangerous than a Warmarshal and comes for you as a single dedicated threat.

Prepare for a mobile duel.

- The hunter wears diamond armor, carries enchanted weapons and has one totem-style revive.
- It fights with a crossbow and switches to a sword at close range.
- It builds pillars and uses wind-charge jumps to reach you on high ground.
- It is slightly smaller than normal, so a two-block gap does not give you free hits.
- It may wait around a corner. Within about 12 blocks and without line of sight, it can stop and look around for up to 4 seconds.

A defeated hunter drops emeralds and XP bottles, with a chance of a golden apple, diamond or ominous bottle. There is no unique item to farm.

Patrol captains and Warmarshals also drop a **faction-colored trophy banner** with a custom name.

Faction heat is tracked per player and per faction on the `ILLAGER_REPUTATION` attachment.

### Raid Finale

A high-ominous raid summons a faction bounty hunter on the final wave to come after the player. The normal wave still arrives with it.

### Raid Predation

Get your animals out of range before the defenders fall. Once no villager or iron golem is left to fight, active raiders kill every animal in range, including leashed, named, tamed and baby animals.

## Strongholds

Mansions are faction seats and pillager outposts are faction camps. Both hold garrisons with faction loadouts.

- **Mansion** garrisons are stamped at the `mansionGarrisonFloor` difficulty regardless of regional pressure. Each mansion crowns exactly one **Warmarshal**.
- **Pillager Outpost** garrisons use `outpostGarrisonFloor`, which is lower than the mansion value.

A Warmarshal is a named boss fixed at difficulty 1.0. It has boss-level health and damage, Strength and the full command AI. With Illager Invasion installed, the Invoker takes the position when present. Other boss residents are used only if no Invoker is detected.

Kill the Warmarshal first if you plan to clear the building. Its death breaks the seat of power, so later kills there create no fresh heat or revenge grudges.

Mansion residents are saved with the structure, so they are stamped when they load. Outpost pillagers are stamped when they spawn, through the SpawnDirector hook.

## Faction Territories

A faction owns the area around its seats and camps, along with any part of the world where enough of its members gather.

- Killing a member inside its own territory counts harder against you.
- Killing a member inside its rival's territory counts less.

## Rivalries

When one faction sends a revenge patrol after you, a small patrol from its rival has a chance to intercept it. You can use the three-way fight to your advantage. Iron Choir is its own rival, so it never intercepts anyone and is never intercepted.

Vanilla raids can draw rivals too. A medium-or-higher ominous raid can attract a rival patrol that attacks the raiders and leaves the player alone.

## Equipment and Identity

A stamped illager can receive three things.

- A **faction loadout** with gear and banners in its faction's colors.
- A **faction banner** when applicable.
- A **named identity** if its role and difficulty warrant one. Only named illagers can hold a grudge after surviving a fight with you.

## Compatibility

The faction system can include illagers from any mod through the `IllagerInvasionCompat` layer. With Illager Invasion installed, its custom illagers join automatically and use the same doctrines.

These modded structures work as strongholds without setup.

- **[Illager Invasion](https://modrinth.com/mod/illager-invasion)** adds `illagerinvasion:illager_fort` and `illagerinvasion:labyrinth` as faction camps.
- **[The Lost Castle](https://modrinth.com/mod/the-lost-castle)** adds `tlc:lost_castle` as a faction seat.

To add another illager mod, see [Compatibility](Compatibility.md).
