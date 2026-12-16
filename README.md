# Clay Club — Mobile-First Clay Challenge App

A cozy, tactile clay-morphism web app for a 13-person clay-making night. Each friend taps their name, confirms their 4-digit **DD-MM** birthday code on a chunky keypad, and reveals their 3 pre-assigned clay challenges.

## Customization

Edit [`data.js`](data.js) to update:
- **Names & DD-MM Birthday PINs**: Update `name`, `pin` (4 digits `DDMM`, e.g. `"1408"` for 14 Aug), and `theme` (`"peach"`, `"mint"`, `"lavender"`, `"butter"`, `"pink"`).
- **Challenge Photos**: Update `image` to any path in `photos/` or `images/` (or a URL), plus `title` and `tip`.
- **Optional Open Mode**: Set `requirePin: false` in `CLAY_CONFIG` to skip PIN entry.

## Default DD-MM Codes (Organizer Reference)

| Friend | DD-MM Code | Challenge 1 | Challenge 2 | Challenge 3 |
| --- | --- | --- | --- | --- |
| Maya | `1408` | Clay Hello Kitty | Spotted Mushroom | Tiny Espresso Mug |
| Leo | `2903` | Clay Crab | Potted Cactus | Crescent Moon |
| Samira | `0711` | Purple Clay Monster | Frosted Donut | Little Whale |
| Noah | `1805` | Clay Chicken | Slice of Pizza | Snail with Swirl Shell |
| Chloe | `2309` | Clay Rainbow | Chubby Frog | Teapot |
| Arjun | `0407` | Clay Giraffe | Retro Camera | Croissant |
| Zoe | `1512` | Butterfly Clay Charm | Boba Tea Cup | Smiling Avocado |
| Mateo | `2601` | Ladybug on a Leaf | Mini Volcano | Taco |
| Hana | `3004` | Flower Magnet | Matcha Bowl & Whisk | Origami-Style Fox |
| Liam | `1106` | Clay Grapes | Campfire | Burger |
| Priya | `1902` | Autumn Flower Frame | Ice Cream Cone | Koala |
| Felix | `0810` | Rocket Ship | Pretzel | Hedgehog |
| Nadia | `2508` | Candle in Holder | Watermelon Slice | Bumblebee |

## Hosting on Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, import your GitHub repo, and click **Deploy** (no build step needed — it's pure static HTML/CSS/JS).
