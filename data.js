/**
 * ============================================================================
 * CLAY CLUB — PARTICIPANTS & CHALLENGE ASSIGNMENTS
 * ============================================================================
 * Edit this file to customize your 12 friends' names, 4-digit DD-MM birthday
 * PINs, and their 2 pre-assigned clay challenges.
 *
 * Tips:
 * - `pin`: 4-digit birthday in DDMM format (e.g. "1408" for 14 Aug).
 * - `theme`: "peach" | "mint" | "lavender" | "butter" | "pink"
 * - `image`: Any local path in `photos/` or `images/`, or an image URL.
 * - Set `requirePin: false` in CLAY_CONFIG if you want open access without PINs.
 */

const CLAY_CONFIG = {
  activityTitle: "Squish & Sculpt",
  subtitle: "Tap your name to unwrap your 2 clay inspo pics—then squish, shape, and make them yours.",
  requirePin: true,
  fallbackPin: "1234",
};

const PARTICIPANTS = [
  {
    id: "p1",
    name: "Kiran Sir",
    pin: "2108",
    theme: "peach",
    items: [
      { title: "Mini Blue Octopus", image: "photos/Kiran sir/octo.jpg", tip: "Roll a smooth round dome head, attach big layered eyes, and tuck small ball tentacles underneath." },
      { title: "Smiling Green Snail", image: "photos/Kiran sir/snail.jpg", tip: "Shape a curved green body with two eye stalks and rosy cheeks, then coil a brown clay rope into a spiral shell." }
    ]
  },
  {
    id: "p2",
    name: "Sushil",
    pin: "1906",
    theme: "mint",
    items: [
      { title: "Daisy Flower Magnet", image: "photos/Sushil/Clay Flower Magnet _ Color_ White_Yellow _ Size_ Os.jpg", tip: "Press six rounded white petals around a textured yellow center." },
      { title: "Chubby Yellow Duckling", image: "photos/Sushil/duck.jpg", tip: "Stack a round head onto a plump body, add tiny wings, an orange beak, webbed feet, and a little head tuft." }
    ]
  },
  {
    id: "p3",
    name: "Namrata",
    pin: "1802",
    theme: "lavender",
    items: [
      { title: "Twisted-Tentacle Octopus", image: "photos/Namrata/pink octopus.png", tip: "Shape a rounded bell head with big expressive eyes and twist pairs of clay ropes together for the tentacles." },
      { title: "Flower-Crowned Star", image: "photos/Namrata/star.png", tip: "Flatten a chubby five-point star with a cute smile, rosy cheeks, and a five-petal pink flower on top." }
    ]
  },
  {
    id: "p4",
    name: "Munjal",
    pin: "2708",
    theme: "butter",
    items: [
      { title: "Clay Hello Kitty", image: "photos/Munjal/clay Hello kitty 💖.jpg", tip: "Shape a wide oval head with pointy ears, add a pink bow and outfit, tiny whiskers, and a yellow nose." },
      { title: "Clay Sunflower", image: "photos/Munjal/sunflower.jpg", tip: "Score a crisscross grid on a flat brown center and ring it with rounded yellow petals with center creases." }
    ]
  },
  {
    id: "p5",
    name: "Renee",
    pin: "2109",
    theme: "pink",
    items: [
      { title: "Pretty Bow Duck", image: "photos/Renee/duck.jpeg", tip: "Sculpt a sleek white duck body with a curved neck, bright orange beak and webbed feet, and a pastel pink bow." },
      { title: "Sitting Clay Panda", image: "photos/Renee/panda.jpg", tip: "Join a round white head and body, press on black ears, eye patches, arms, and feet with tiny white paw pads." }
    ]
  },
  {
    id: "p6",
    name: "Gurleen",
    pin: "3112",
    theme: "peach",
    items: [
      { title: "Ladybug on a Leaf", image: "photos/Gurleen/bug.jpg", tip: "Flatten a veined green leaf base, add tiny white daisy flowers, and perch a spotted red ladybug on top." },
      { title: "Smiling Clay Lemon", image: "photos/Gurleen/lime.jpg", tip: "Roll a slightly oval yellow fruit with pinched side tips, add a brown stem, a veined green leaf, and rosy cheeks." }
    ]
  },
  {
    id: "p7",
    name: "Sukruti",
    pin: "1805",
    theme: "mint",
    items: [
      { title: "Pastel Pink Octopus", image: "photos/Sukruti/Octo.jpg", tip: "Sculpt a smooth pink dome head over six round ball tentacles and top it off with a tiny bow." },
      { title: "Smiling Clay Orange", image: "photos/Sukruti/Orange.jpg", tip: "Flatten a plump orange circle, dimple the peel texture lightly, and add two veined green leaves and a sweet face." }
    ]
  },
  {
    id: "p8",
    name: "Ambuj",
    pin: "2010",
    theme: "lavender",
    items: [
      { title: "Spotted Caterpillar", image: "photos/Ambuj/caterpillar.jpg", tip: "Arch a row of graduating green spheres into a wiggly body, press flat pink spots on top, and add big eyes." },
      { title: "Clay Grapes", image: "photos/Ambuj/grape.jpg", tip: "Cluster tiny purple balls into a tapered bunch and top with a veined green leaf and stem." }
    ]
  },
  {
    id: "p9",
    name: "Rupesh",
    pin: "0701",
    theme: "butter",
    items: [
      { title: "Chubby Green Frog", image: "photos/Rupesh/frog.jpg", tip: "Roll a plump green sphere with two pop-up eye domes, tiny front feet, pink cheeks, and a happy smile." },
      { title: "Clay Pumpkin", image: "photos/Rupesh/pumpkin 🎃.jpg", tip: "Flatten an orange ball slightly, score vertical grooves all around, and add a curved green stem on top." }
    ]
  },
  {
    id: "p10",
    name: "Neeraj",
    pin: "1805",
    theme: "pink",
    items: [
      { title: "Happy Clay Carrot", image: "photos/Neeraj/carrot.jpg", tip: "Taper an orange cone, score horizontal lines, press on three green leaf drops, and add rosy cheeks." },
      { title: "Spotted Clay Mushroom", image: "photos/Neeraj/Mushroom 🍄.jpg", tip: "Sit a smooth dome red cap with flat cream spots onto a chubby smiling stem." }
    ]
  },
  {
    id: "p11",
    name: "Abbha",
    pin: "0708",
    theme: "peach",
    items: [
      { title: "Smiling Clay Crab", image: "photos/Abbha/Clay Crab 🦀.jpg", tip: "Shape a wide pink oval body, attach six little legs and two chunky split claws, then add a cute smile." },
      { title: "Cute Clay Strawberry", image: "photos/Abbha/strawberry.jpg", tip: "Taper a red berry shape, poke tiny seed dimples around it, top with green leaves, and add bright eyes." }
    ]
  },
  {
    id: "p12",
    name: "Pallavi",
    pin: "1908",
    theme: "mint",
    items: [
      { title: "Mini Christmas Tree", image: "photos/Pallavi/Christmas tree.jpg", tip: "Coil a tapered green rope upward into a swirled tree, dot with red ornaments, and crown with a yellow star." },
      { title: "Smiling Clay Cloud", image: "photos/Pallavi/Easy and cute fimo cloud.jpg", tip: "Blend puffy white clay mounds into a flat-bottomed cloud and press on shiny eyes, pink cheeks, and a smile." }
    ]
  }
];
