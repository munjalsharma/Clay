/**
 * ============================================================================
 * CLAY CLUB — PARTICIPANTS & CHALLENGE ASSIGNMENTS
 * ============================================================================
 * Edit this file to customize your 13 friends' names, 4-digit DD-MM birthday
 * PINs, and their 3 pre-assigned clay challenges.
 *
 * Tips:
 * - `pin`: 4-digit birthday in DDMM format (e.g. "1408" for 14 Aug).
 * - `theme`: "peach" | "mint" | "lavender" | "butter" | "pink"
 * - `image`: Any local path in `photos/` or `images/`, or an image URL.
 * - Set `requirePin: false` in CLAY_CONFIG if you want open access without PINs.
 */

const CLAY_CONFIG = {
  activityTitle: "Clay Club",
  subtitle: "Tap your name to begin, then enter your 4-digit birthday code (DD-MM).",
  requirePin: true,
};

const PARTICIPANTS = [
  {
    id: "p1",
    name: "Maya",
    pin: "1408",
    theme: "peach",
    items: [
      { title: "Clay Hello Kitty", image: "photos/clay-hello-kitty.jpg", tip: "Shape a smooth oval head, add pointy ears, and a tiny pink bow." },
      { title: "Spotted Mushroom", image: "images/01-spotted-mushroom.svg", tip: "Roll a chubby stem and a dome cap with tiny white clay dots." },
      { title: "Tiny Espresso Mug", image: "images/03-espresso-mug.svg", tip: "Pinch a cozy cup and attach a curved C-shaped handle." }
    ]
  },
  {
    id: "p2",
    name: "Leo",
    pin: "2903",
    theme: "mint",
    items: [
      { title: "Clay Crab", image: "photos/clay-crab.jpg", tip: "Roll a flat round shell, six tiny legs, and two chunky front claws." },
      { title: "Potted Cactus", image: "images/05-potted-cactus.svg", tip: "Start with a terracotta pot, then add a ribbed green cactus." },
      { title: "Crescent Moon", image: "images/06-crescent-moon.svg", tip: "Flatten a ball and carve or bend a gentle C-curve." }
    ]
  },
  {
    id: "p3",
    name: "Samira",
    pin: "0711",
    theme: "lavender",
    items: [
      { title: "Purple Clay Monster", image: "photos/clay-purple-monster.jpg", tip: "Make one big eye in the center and press lime-green spikes down the back." },
      { title: "Frosted Donut", image: "images/07-frosted-donut.svg", tip: "Poke a hole through a plump disc and drape wavy icing on top." },
      { title: "Little Whale", image: "images/08-little-whale.svg", tip: "Sculpt a teardrop body with a forked tail and water spout." }
    ]
  },
  {
    id: "p4",
    name: "Noah",
    pin: "1805",
    theme: "butter",
    items: [
      { title: "Clay Chicken", image: "photos/clay-chicken.jpg", tip: "Sculpt a plump egg body, tiny wing bumps, and a bright orange beak." },
      { title: "Slice of Pizza", image: "images/11-pizza-slice.svg", tip: "Roll a thick crust edge on a triangle and add tiny pepperoni discs." },
      { title: "Snail with Swirl Shell", image: "images/12-snail.svg", tip: "Coil a long clay snake into a spiral shell on a smooth body." }
    ]
  },
  {
    id: "p5",
    name: "Chloe",
    pin: "2309",
    theme: "pink",
    items: [
      { title: "Clay Rainbow", image: "photos/clay-rainbow.jpg", tip: "Roll colorful clay ropes, arch them together, and tuck fluffy clouds below." },
      { title: "Chubby Frog", image: "images/14-chubby-frog.svg", tip: "Add two big round eye bumps on top of a wide, happy head." },
      { title: "Teapot", image: "images/15-teapot.svg", tip: "Combine a round belly, a curved spout, a handle, and a knobbed lid." }
    ]
  },
  {
    id: "p6",
    name: "Arjun",
    pin: "0407",
    theme: "peach",
    items: [
      { title: "Clay Giraffe", image: "photos/clay-giraffe.jpg", tip: "Stretch a long neck, add tiny ossicones, and press flat brown spots." },
      { title: "Retro Camera", image: "images/16-retro-camera.svg", tip: "Build a rounded rectangle, a layered cylinder lens, and a shutter button." },
      { title: "Croissant", image: "images/17-croissant.svg", tip: "Roll a triangle, curl it inward, and score gentle curved ridges." }
    ]
  },
  {
    id: "p7",
    name: "Zoe",
    pin: "1512",
    theme: "mint",
    items: [
      { title: "Butterfly Clay Charm", image: "photos/clay-butterfly.jpg", tip: "Pinch four teardrop wings in pairs and join them with a slender body." },
      { title: "Boba Tea Cup", image: "images/20-boba-cup.svg", tip: "Add tiny dark pearls at the bottom and a thick angled straw." },
      { title: "Smiling Avocado", image: "images/02-smiling-avocado.svg", tip: "Press a round brown pit into a pear-shaped green base." }
    ]
  },
  {
    id: "p8",
    name: "Mateo",
    pin: "2601",
    theme: "lavender",
    items: [
      { title: "Ladybug on a Leaf", image: "photos/clay-ladybug-leaf.jpg", tip: "Flatten a veined green leaf base and perch a spotted red dome on top." },
      { title: "Mini Volcano", image: "images/22-volcano.svg", tip: "Hollow a crater at the peak of a cone and trickle red lava down." },
      { title: "Taco", image: "images/23-taco.svg", tip: "Fold a thin clay circle in half and tuck colorful fillings inside." }
    ]
  },
  {
    id: "p9",
    name: "Hana",
    pin: "3004",
    theme: "butter",
    items: [
      { title: "Flower Magnet", image: "photos/clay-flower-magnet.jpg", tip: "Arrange five rounded white petals around a sunny yellow center." },
      { title: "Matcha Bowl & Whisk", image: "images/25-matcha-bowl.svg", tip: "Pinch a wide, shallow ceramic bowl with a tiny bamboo-style whisk." },
      { title: "Origami-Style Fox", image: "images/26-little-fox.svg", tip: "Give a pointed snout a white tip and add a fluffy tail." }
    ]
  },
  {
    id: "p10",
    name: "Liam",
    pin: "1106",
    theme: "pink",
    items: [
      { title: "Clay Grapes", image: "photos/clay-grapes.jpg", tip: "Cluster tiny purple balls into a cone and top with a curly green stem." },
      { title: "Campfire", image: "images/28-campfire.svg", tip: "Cross three brown clay logs and twist orange-yellow flames above." },
      { title: "Burger", image: "images/29-burger.svg", tip: "Stack a bottom bun, patty, wavy cheese, lettuce, and sesame top bun." }
    ]
  },
  {
    id: "p11",
    name: "Priya",
    pin: "1902",
    theme: "peach",
    items: [
      { title: "Autumn Flower Frame", image: "photos/clay-autumn-frame.jpg", tip: "Shape a mini frame and decorate the corners with warm autumn blooms." },
      { title: "Ice Cream Cone", image: "images/32-ice-cream-cone.svg", tip: "Score a waffle grid on a cone and swirl two scoops on top." },
      { title: "Koala", image: "images/33-koala.svg", tip: "Make big fluffy ears and an oval dark nose on a round gray face." }
    ]
  },
  {
    id: "p12",
    name: "Felix",
    pin: "0810",
    theme: "mint",
    items: [
      { title: "Rocket Ship", image: "images/34-rocket.svg", tip: "Add three triangular fins, a round porthole, and fiery exhaust." },
      { title: "Pretzel", image: "images/35-pretzel.svg", tip: "Roll one long even rope, loop it into a twist, and dot with salt." },
      { title: "Hedgehog", image: "images/36-hedgehog.svg", tip: "Pinch tiny spikes across the back of a teardrop-shaped body." }
    ]
  },
  {
    id: "p13",
    name: "Nadia",
    pin: "2508",
    theme: "lavender",
    items: [
      { title: "Candle in Holder", image: "images/37-candle.svg", tip: "Set a tapered pillar with melted drips in a saucer with a handle." },
      { title: "Watermelon Slice", image: "images/38-watermelon.svg", tip: "Layer green rind, thin white strip, red wedge, and teardrop seeds." },
      { title: "Bumblebee", image: "images/39-bumblebee.svg", tip: "Wrap dark stripes around a plump oval and press on translucent wings." }
    ]
  }
];
