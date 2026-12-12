export interface Product {
  slug: string;
  /** Flavor group, used to link the different pack sizes of the same flavor */
  flavor: string;
  name: string;
  /** Pack size exactly as printed on the bottle, e.g. "1 Ltr", "1.8 Ltr", "250 ml" */
  size: string;
  tagline: string;
  short: string;
  long: string;
  /** Shown in the "Good to Know" box on the product page (label claims only) */
  healthFact?: string;
  image?: string;
  colors: {
    from: string;
    to: string;
    accent: string;
  };
}

const mango = {
  flavor: "mango",
  name: "Mango Drink",
  tagline: "Sunshine in a Bottle",
  short: "A golden mango drink made with real mango pulp and prebiotic fibre.",
  long: "Fruvita Mango Drink is made with real mango pulp — the taste of peak summer, any day of the year.",
  healthFact: "Made with real mango pulp. Contains prebiotic fibre.",
  colors: { from: "#ffc94a", to: "#ff8a1e", accent: "#f5620a" },
};

const guava = {
  flavor: "guava",
  name: "Guava Drink",
  tagline: "The Everyday Superfruit",
  short: "A pink guava drink made with real guava and prebiotic fibre.",
  long: "Fruvita Guava Drink is made with real guava, with that naturally tart-sweet guava taste people love.",
  healthFact: "Made with real guava. Contains prebiotic fibre.",
  colors: { from: "#ff8fae", to: "#ff2f6e", accent: "#d90d54" },
};

export const products: Product[] = [
  {
    ...mango,
    slug: "mango-1l",
    size: "1 Ltr",
    image: "/products/mango-1l.webp",
  },
  {
    ...mango,
    slug: "mango-1-8l",
    size: "1.8 Ltr",
    image: "/products/mango-1-8l.webp",
  },
  {
    ...guava,
    slug: "guava-1l",
    size: "1 Ltr",
    image: "/products/guava-1l.webp",
  },
  {
    ...guava,
    slug: "guava-1-8l",
    size: "1.8 Ltr",
    image: "/products/guava-1-8l.webp",
  },
  {
    slug: "mix-fruit-1l",
    flavor: "mix-fruit",
    name: "Mix Fruit Drink",
    size: "1 Ltr",
    tagline: "Everything Good, In One Glass",
    short: "A blend of fruit favorites in one bottle — balanced, never one-note.",
    long: "Can't pick just one? Fruvita Mix Fruit Drink brings several fruits together in a single bright, sunny bottle, with layered flavor and no single overpowering note.",
    healthFact: "Rich in vitamins.",
    image: "/products/mix-fruit-1l.webp",
    colors: { from: "#ff9500", to: "#ff2f6e", accent: "#9b2fd9" },
  },
  {
    slug: "litchi-1l",
    flavor: "litchi",
    name: "Litchi Drink",
    size: "1 Ltr",
    tagline: "Delicately Sweet, Deeply Refreshing",
    short: "Fragrant, floral, and lightly sweet — the quiet luxury of the Fruvita range.",
    long: "Litchi is prized for its delicate floral sweetness. Fruvita Litchi Drink captures that fragrance in a lightly sweet, refreshing drink.",
    healthFact: "Rich in vitamins.",
    image: "/products/litchi-1l.webp",
    colors: { from: "#ffc2d6", to: "#ff9fb5", accent: "#e8567f" },
  },
  {
    slug: "cranberry-250ml",
    flavor: "cranberry",
    name: "Cranberry",
    size: "250 ml",
    tagline: "Tart Meets Bold",
    short: "Tart, bold cranberry in a handy single-serve bottle, made with real cranberry.",
    long: "Cranberries bring a distinctive tartness that's less \"sweet treat,\" more \"wake-up call.\" Fruvita Cranberry is made with real cranberry, in a handy single-serve bottle for the drinker who wants flavor with a bit of an edge.",
    healthFact: "Made with real cranberry. Antioxidant rich.",
    image: "/products/cranberry-250ml.webp",
    colors: { from: "#e0184a", to: "#7a0326", accent: "#3a0716" },
  },
  {
    slug: "dragon-fruit-1l",
    flavor: "dragon-fruit",
    name: "Dragon Fruit Drink",
    size: "1 Ltr",
    tagline: "Exotic, Vivid, Refreshing",
    short: "A vivid magenta dragon fruit drink with a light, floral sweetness.",
    long: "Fruvita Dragon Fruit Drink is built around the pitaya's delicate, faintly sweet flavor and a show-stopping color — a lighter, more refreshing profile than the heavier tropical fruits.",
    healthFact: "Rich in antioxidants.",
    image: "/products/dragon-fruit-1l.webp",
    colors: { from: "#ff5fd6", to: "#e0009a", accent: "#8f0075" },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Other pack sizes of the same flavor (e.g. Mango 1 Ltr → Mango 1.8 Ltr) */
export function getSizeVariants(product: Product) {
  return products.filter((p) => p.flavor === product.flavor);
}
