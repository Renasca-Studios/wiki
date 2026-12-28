# Spiders

From difficulty 0.45, spiders throw webs, leap from above and drop from ceilings. Cave spiders poison you at close range and gain a burst of speed.

- **Keep moving when a web is coming.** Spiders aim ahead of a moving target, but movement is still your best counter. Standing still gets you caught.
- **Look up in low tunnels.** A spider overhead hovers briefly before it drops.
- **Keep cave spiders more than 5 blocks away.** Their ambush only works inside that range.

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

## Classification

Spiders and Cave Spiders are in the simple family and are eligible to form squads. They follow the squad and do not retreat. Their default role is Bruiser. Marksman is reserved for mobs vanilla marks as ranged, which spiders are not.

## Family rules
- Spiders and Cave Spiders cannot hurt each other with friendly fire.
- They run straight at you and do not kite or hide behind cover. Webs and sticky blocks are how they slow you from a distance.
