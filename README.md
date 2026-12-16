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
| Kiran Sir | `1408` | Clay Hello Kitty | Spotted Mushroom | Tiny Espresso Mug |
| Sushil | `2903` | Clay Crab | Potted Cactus | Crescent Moon |
| Namrata | `0711` | Purple Clay Monster | Frosted Donut | Little Whale |
| Munjal | `1805` | Clay Chicken | Slice of Pizza | Snail with Swirl Shell |
| Renee | `2309` | Clay Rainbow | Chubby Frog | Teapot |
| Gurleen | `0407` | Clay Giraffe | Retro Camera | Croissant |
| Sukruti | `1512` | Butterfly Clay Charm | Boba Tea Cup | Smiling Avocado |
| Ambuj | `2601` | Ladybug on a Leaf | Mini Volcano | Taco |
| Rupesh | `3004` | Flower Magnet | Matcha Bowl & Whisk | Origami-Style Fox |
| Neeraj | `1106` | Clay Grapes | Campfire | Burger |
| Abbha | `1902` | Autumn Flower Frame | Ice Cream Cone | Koala |
| Pallavi | `0810` | Rocket Ship | Pretzel | Hedgehog |

## Hosting on Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, import your GitHub repo, and click **Deploy** (no build step needed — it's pure static HTML/CSS/JS).
