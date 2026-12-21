# Spiders

Covers Spider and Cave Spider.

## Classification

Simple family. They commit, follow the squad, and don't retreat. Smart-eligible for squad formation. Default role: Bruiser (or Marksman if vanilla flags them as ranged - they don't).

## Tactics

### Spider

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Ceiling Crawl** | diff >=0.45 | Spiders cling to low ceilings and crawl along block undersides while chasing. When the target is directly below with 2+ blocks of clearance, the spider hovers for a brief tell, then drops with a web-string trail. Hands off to the vanilla attack goal once in biting range, and the wall-climb branch requires a target actually above the spider - before 1.4.0 a spider that reached you could keep crawling and never bite. Skipped automatically when [Stormie's Spiders](https://modrinth.com/mod/stormies-spiders) is installed. |
| **Spider Web** | diff >=0.45 | Throws a temporary cobweb, retuned in 1.4.0 into a zoning tool rather than a stun. It **leads a moving target**, so movement is the counterplay and standing still is what gets punished; it will not throw if webbing is already next to the aim point, so several spiders cannot chain-web one spot and a player who breaks free is not instantly re-trapped; and spiders **bite instead of webbing at point-blank range**. Cooldown ~7s, webs decay after ~8s. Visible web-string particles trace the throw. |
| **Spider Leap** | diff >=0.45 | When the spider is meaningfully above the target within 10 blocks, it releases and arcs down at them with a visible web-string trail. |
| **Rain Shelter** *(passive, all stamped spiders)* | always | Out-of-combat spiders dislike weather and path to the nearest covered tile when caught in the rain. |
| **Sticky Path** | diff >=0.65 (or any Skirmisher) | Drops sticky-block obstacles in chokepoints to slow the player's escape route. Decays after ~8 seconds. |

### Cave Spider

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Cave Spider Ambush** | diff >=0.45 | When within 5 blocks of the target, applies Poison for 5 seconds and gives itself Speed for 4 seconds - the classic "drop on you and bolt." |
| **Pressure Unreachable** | diff >=0.45 | Will press toward hard-to-reach positions instead of giving up. |

## Family rules
- Spiders and Cave Spiders share friendly-fire immunity.
- They are simple-family, so no kiting or break-LOS goals - they straight-line at you. The web/sticky tactics provide their indirect pressure.
