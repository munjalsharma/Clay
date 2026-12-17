# Clay Club — Mobile-First Clay Challenge App

A cozy, tactile clay-morphism web app for your clay-making night. Each friend taps their name, confirms their 4-digit **DD-MM** birthday code on a chunky keypad, and reveals their 2 pre-assigned clay challenges.

## Customization

Edit [`data.js`](data.js) to update:
- **Names & DD-MM Birthday PINs**: Update `name`, `pin` (4 digits `DDMM`, e.g. `"1408"` for 14 Aug), and `theme` (`"peach"`, `"mint"`, `"lavender"`, `"butter"`, `"pink"`).
- **Challenge Photos**: Update `image` to any path in `photos/` or `images/` (or a URL), plus `title` and `tip`.
- **Optional Open Mode / Backup PIN**: Set `requirePin: false` in `CLAY_CONFIG` to skip PIN entry, or customize `fallbackPin` (currently `"1234"` as a secondary backup password).

## Participant DD-MM Codes (Organizer Reference)

Update the `pin` values in `data.js` to match each person's real `DDMM` birthday:

| Friend | Current Code | Challenge 1 | Challenge 2 |
| --- | --- | --- | --- |
| Kiran Sir | `2108` | Mini Blue Octopus | Smiling Green Snail |
| Sushil | `1906` | Daisy Flower Magnet | Chubby Yellow Duckling |
| Namrata | `1802` | Twisted-Tentacle Octopus | Flower-Crowned Star |
| Munjal | `2708` | Clay Hello Kitty | Clay Sunflower |
| Renee | `2109` | Pretty Bow Duck | Sitting Clay Panda |
| Gurleen | `3112` | Ladybug on a Leaf | Smiling Clay Lemon |
| Sukruti | `1805` | Pastel Pink Octopus | Smiling Clay Orange |
| Ambuj | `2010` | Spotted Caterpillar | Clay Grapes |
| Rupesh | `0701` | Chubby Green Frog | Clay Pumpkin |
| Neeraj | `1805` | Happy Clay Carrot | Spotted Clay Mushroom |
| Abbha | `0708` | Smiling Clay Crab | Cute Clay Strawberry |
| Pallavi | `1908` | Mini Christmas Tree | Smiling Clay Cloud |

## Hosting on Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, import your GitHub repo, and click **Deploy** (no build step needed — it's pure static HTML/CSS/JS).
