# Clay Club — Mobile-First Clay Challenge App

A cozy, tactile clay-morphism web app for your clay-making night. Each friend taps their name, confirms their 4-digit **DD-MM** birthday code on a chunky keypad, and reveals their 3 pre-assigned clay challenges.

## Customization

Edit [`data.js`](data.js) to update:
- **Names & DD-MM Birthday PINs**: Update `name`, `pin` (4 digits `DDMM`, e.g. `"1408"` for 14 Aug), and `theme` (`"peach"`, `"mint"`, `"lavender"`, `"butter"`, `"pink"`).
- **Challenge Photos**: Update `image` to any path in `photos/` or `images/` (or a URL), plus `title` and `tip`.
- **Optional Open Mode**: Set `requirePin: false` in `CLAY_CONFIG` to skip PIN entry.

## Participant DD-MM Codes (Organizer Reference)

Update the `pin` values in `data.js` to match each person's real `DDMM` birthday:

| Friend | Current Code | Challenge 1 | Challenge 2 | Challenge 3 |
| --- | --- | --- | --- | --- |
| Kiran Sir | `2108` | Clay Hello Kitty | Spotted Mushroom | Tiny Espresso Mug |
| Sushil | `1906` | Clay Crab | Potted Cactus | Crescent Moon |
| Namrata | `1234` | Purple Clay Monster | Frosted Donut | Little Whale |
| Munjal | `1805` | Clay Chicken | Slice of Pizza | Snail with Swirl Shell |
| Renee | `2109` | Clay Rainbow | Chubby Frog | Teapot |
| Gurleen | `3112` | Clay Giraffe | Retro Camera | Croissant |
| Sukruti | `1805` | Butterfly Clay Charm | Boba Tea Cup | Smiling Avocado |
| Ambuj | `2010` | Ladybug on a Leaf | Mini Volcano | Taco |
| Rupesh | `0701` | Flower Magnet | Matcha Bowl & Whisk | Origami-Style Fox |
| Neeraj | `1805` | Clay Grapes | Campfire | Burger |
| Abbha | `0708` | Autumn Flower Frame | Ice Cream Cone | Koala |
| Pallavi | `1908` | Rocket Ship | Pretzel | Hedgehog |

## Hosting on Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, import your GitHub repo, and click **Deploy** (no build step needed — it's pure static HTML/CSS/JS).
