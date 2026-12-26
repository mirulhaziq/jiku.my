## The problem

Kolej Ibu Zain is a residential college at UKM. New students arrive not knowing where their block, the cafeteria or the office is. International students may also struggle with signs in Malay.

The KIZ Super App brings college services together in one place. It is a shared project. This page covers the two parts I worked on most: AR directions and sign translation.

## AR directions

You pick a place, hold up your phone, and an arrow on the camera view points the way.

### Follow the path, not a straight line

A straight arrow can point through a building. I added real walking routes from OpenStreetMap data, so the arrow follows the path.

**The trade-off:** it relies on a free public routing service. If that is slow or down, the arrow goes back to pointing straight at the place.

### Be honest about the map

Some locations were estimated. I checked the pins against Google Maps and marked the ones I could not confirm as unverified. An admin can stand at the spot and save the exact location with one tap.

**The trade-off:** users see an "unverified" label, which looks less polished. A wrong pin that looks right is worse.

### The arrow that pointed the wrong way

On Android, the arrow could point almost opposite to the real place. The phone's sensor counts angles anticlockwise, while a compass counts clockwise. Flipping the angle fixed it.

## Sign translation

Point the camera at a sign and the translation appears over the text. A teammate's first version used one AI call to read and translate together. I split it into two steps, each with backup services.

**The trade-off:** more services to manage. In return, each step is lighter, and one failing service does not stop a scan.
