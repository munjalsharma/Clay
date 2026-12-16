/**
 * ============================================================================
 * CLAY CLUB — PARTICIPANTS & CHALLENGE ASSIGNMENTS
 * ============================================================================
 * Edit this file to customize your 12 friends' names, 4-digit DD-MM birthday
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
    name: "Kiran Sir",
    pin: "2108",
    theme: "peach",
    items: [
      { title: "Clay Hello Kitty", image: "photos/clay-hello-kitty.jpg", tip: "Shape a smooth oval head, add pointy ears, and a tiny pink bow." },
      { title: "Spotted Mushroom", image: "photos/clay-mushroom.jpg", tip: "Roll a chubby stem and a dome cap with tiny clay spots." },
      { title: "Mini Clay Acorn", image: "photos/clay-acorn.jpg", tip: "Texture a rounded cap on top of a smooth oval nut." }
    ]
  },
  {
    id: "p2",
    name: "Sushil",
    pin: "1906",
    theme: "mint",
    items: [
      { title: "Clay Crab", image: "photos/clay-crab.jpg", tip: "Roll a flat round shell, six tiny legs, and two chunky front claws." },
      { title: "Cute Clay Cloud", image: "photos/clay-cloud.jpg", tip: "Join fluffy white clay puffs together and add a tiny smile." },
      { title: "Clay Pear", image: "photos/clay-pear.jpg", tip: "Taper one end of a green ball and top with a tiny brown stem." }
    ]
  },
  {
    id: "p3",
    name: "Namrata",
    pin: "1234",
    theme: "lavender",
    items: [
      { title: "Purple Clay Monster", image: "photos/clay-purple-monster.jpg", tip: "Make one big eye in the center and press lime-green spikes down the back." },
      { title: "Clay Octopus", image: "photos/clay-octopus.jpg", tip: "Roll eight curly tentacles and tuck them under a round head." },
      { title: "Clay Charm #1", image: "photos/clay-charm-1.jpg", tip: "Sculpt the key shapes first, then press on tiny surface details." }
    ]
  },
  {
    id: "p4",
    name: "Munjal",
    pin: "1805",
    theme: "butter",
    items: [
      { title: "Clay Chicken", image: "photos/clay-chicken.jpg", tip: "Sculpt a plump egg body, tiny wing bumps, and a bright orange beak." },
      { title: "Clay Penguin", image: "photos/clay-penguin.jpg", tip: "Layer a white belly onto a dark oval body and add tiny flippers." },
      { title: "Clay Charm #2", image: "photos/clay-charm-2.jpg", tip: "Start with simple spheres and cylinders, then blend the seams." }
    ]
  },
  {
    id: "p5",
    name: "Renee",
    pin: "2109",
    theme: "pink",
    items: [
      { title: "Clay Rainbow", image: "photos/clay-rainbow.jpg", tip: "Roll colorful clay ropes, arch them together, and tuck fluffy clouds below." },
      { title: "Clay Pumpkin", image: "photos/clay-pumpkin.jpg", tip: "Score vertical ridges around an orange ball and twist a green stem." },
      { title: "Clay Charm #3", image: "photos/clay-charm-3.jpg", tip: "Keep proportions balanced and use a toothpick for crisp textures." }
    ]
  },
  {
    id: "p6",
    name: "Gurleen",
    pin: "3112",
    theme: "peach",
    items: [
      { title: "Clay Giraffe", image: "photos/clay-giraffe.jpg", tip: "Stretch a long neck, add tiny ossicones, and press flat brown spots." },
      { title: "Clay Owl", image: "photos/clay-owl.jpg", tip: "Press two big round eyes and a tiny beak onto a plump teardrop body." },
      { title: "Clay Charm #4", image: "photos/clay-charm-4.jpg", tip: "Smooth out fingerprints gently before adding tiny finishing accents." }
    ]
  },
  {
    id: "p7",
    name: "Sukruti",
    pin: "1805",
    theme: "mint",
    items: [
      { title: "Butterfly Clay Charm", image: "photos/clay-butterfly.jpg", tip: "Pinch four teardrop wings in pairs and join them with a slender body." },
      { title: "Colorful Clay Fish", image: "photos/clay-fish.jpg", tip: "Shape a plump body, fan out a tail fin, and add bright scale dots." },
      { title: "Clay Charm #5", image: "photos/clay-charm-5.jpg", tip: "Build from largest base shape to smallest details." }
    ]
  },
  {
    id: "p8",
    name: "Ambuj",
    pin: "2010",
    theme: "lavender",
    items: [
      { title: "Ladybug on a Leaf", image: "photos/clay-ladybug-leaf.jpg", tip: "Flatten a veined green leaf base and perch a spotted red dome on top." },
      { title: "Clay Orange", image: "photos/clay-orange.jpg", tip: "Roll a bright sphere, dimple the peel lightly, and add a tiny leaf." },
      { title: "Clay Charm #6", image: "photos/clay-charm-6.jpg", tip: "Press pieces firmly together so they hold while drying." }
    ]
  },
  {
    id: "p9",
    name: "Rupesh",
    pin: "0701",
    theme: "butter",
    items: [
      { title: "Flower Magnet", image: "photos/clay-flower-magnet.jpg", tip: "Arrange five rounded petals around a sunny yellow center." },
      { title: "Christmas Tree", image: "photos/clay-christmas-tree.jpg", tip: "Stack tiered green cones and dot them with colorful mini ornaments." },
      { title: "Clay Charm #7", image: "photos/clay-charm-7.jpg", tip: "Take your time shaping clean curves and playful facial details." }
    ]
  },
  {
    id: "p10",
    name: "Neeraj",
    pin: "1805",
    theme: "pink",
    items: [
      { title: "Clay Grapes", image: "photos/clay-grapes.jpg", tip: "Cluster tiny purple balls into a cone and top with a curly green stem." },
      { title: "Clay Figure Pick #1", image: "photos/clay-idea-1.png", tip: "Recreate your favorite character or object from this reference!" },
      { title: "Clay Mini Figure Set", image: "photos/clay-mini-figures.jpg", tip: "Pick one mini figure from the sheet and sculpt it in your style." }
    ]
  },
  {
    id: "p11",
    name: "Abbha",
    pin: "0708",
    theme: "peach",
    items: [
      { title: "Autumn Flower Frame", image: "photos/clay-autumn-frame.jpg", tip: "Shape a mini frame and decorate the corners with warm autumn blooms." },
      { title: "Clay Figure Pick #2", image: "photos/clay-idea-2.png", tip: "Recreate the featured figure with clean, bold clay shapes." },
      { title: "Clay Animal Pick", image: "photos/clay-animals-set.jpg", tip: "Choose one adorable creature from this guide to sculpt." }
    ]
  },
  {
    id: "p12",
    name: "Pallavi",
    pin: "1908",
    theme: "mint",
    items: [
      { title: "Clay Collection Pick", image: "photos/clay-collection.jpg", tip: "Pick one standout piece from this collection to recreate in clay." },
      { title: "Clay Creation Pick", image: "photos/clay-creations-1.jpg", tip: "Choose one fun creation from the sheet and make it yours." },
      { title: "Clay Project Pick", image: "photos/clay-projects-1.jpg", tip: "Pick a project from this set and sculpt it step by step." }
    ]
  }
];
