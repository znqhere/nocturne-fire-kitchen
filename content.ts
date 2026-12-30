export type MenuCategory = "starters" | "mains" | "desserts" | "beverages";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  tags?: string[];
  signature?: boolean;
}

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: "s1",
    name: "Ember-baked celeriac",
    description: "Whole celeriac from the coals, brown butter, hazelnut, lovage oil",
    price: "145",
    category: "starters",
    tags: ["Vegetarian"],
    signature: true,
  },
  {
    id: "s2",
    name: "Cured trout, juniper & rye",
    description: "24-hour cured fjord trout, juniper berries, rye crisp, pickled mustard seed",
    price: "165",
    category: "starters",
  },
  {
    id: "s3",
    name: "Charred leek & whey",
    description: "Leek blackened over oak, cultured whey, sea herbs, smoked salt",
    price: "135",
    category: "starters",
    tags: ["Vegetarian", "Gluten-free"],
  },
  {
    id: "s4",
    name: "Hand-cut beef tartare",
    description: "Dry-aged beef, egg yolk, capers, shallot, grilled sourdough",
    price: "185",
    category: "starters",
    signature: true,
  },
  {
    id: "s5",
    name: "Oyster, green apple & dill",
    description: "Limfjord oyster, green apple, dill oil, frozen buttermilk",
    price: "155",
    category: "starters",
    tags: ["Gluten-free"],
  },
  {
    id: "s6",
    name: "Smoked eel & horseradish",
    description: "House-smoked eel, fresh horseradish, rye, brown butter crumb",
    price: "195",
    category: "starters",
  },
  // Mains
  {
    id: "m1",
    name: "Dry-aged duck, cherry & thyme",
    description: "14-day aged duck breast, grilled cherry, thyme jus, charred cabbage",
    price: "385",
    category: "mains",
    signature: true,
  },
  {
    id: "m2",
    name: "Hearth-roasted lamb",
    description: "Lamb saddle cooked over embers, celeriac, anchovy, rosemary ash",
    price: "425",
    category: "mains",
    signature: true,
  },
  {
    id: "m3",
    name: "Monkfish, fennel & saffron",
    description: "Monkfish tail, fennel pollen, saffron broth, mussels, sea herbs",
    price: "395",
    category: "mains",
    tags: ["Gluten-free"],
  },
  {
    id: "m4",
    name: "Whole turbot for two",
    description: "Whole fish roasted in the hearth, champagne beurre blanc, samphire",
    price: "890",
    category: "mains",
    tags: ["For two"],
  },
  {
    id: "m5",
    name: "Celeriac Wellington",
    description: "Whole roasted celeriac in puff pastry, mushroom duxelles, truffle jus",
    price: "295",
    category: "mains",
    tags: ["Vegetarian", "Vegan option"],
  },
  {
    id: "m6",
    name: "Aged beef, bone marrow & onion",
    description: "45-day aged beef, roasted bone marrow, burnt onion, beef-fat crumb",
    price: "465",
    category: "mains",
  },
  // Desserts
  {
    id: "d1",
    name: "Burnt honey & bee pollen",
    description: "Burnt honey ice cream, bee pollen, honeycomb, chamomile",
    price: "125",
    category: "desserts",
    signature: true,
  },
  {
    id: "d2",
    name: "Dark chocolate, ember & rye",
    description: "70% dark chocolate, ember ganache, rye crumb, sea salt",
    price: "135",
    category: "desserts",
  },
  {
    id: "d3",
    name: "Poached pear, brown butter & walnut",
    description: "Pear poached in spiced wine, brown butter, walnut, bay leaf cream",
    price: "120",
    category: "desserts",
    tags: ["Vegetarian"],
  },
  {
    id: "d4",
    name: "Cheese from the hearth",
    description: "Three Danish farmhouse cheeses, quince, grilled walnut bread",
    price: "165",
    category: "desserts",
    tags: ["Vegetarian"],
  },
  // Beverages
  {
    id: "b1",
    name: "Nocturne spritz",
    description: "Aquavit, elderflower, prosecco, juniper — our house aperitif",
    price: "130",
    category: "beverages",
    signature: true,
  },
  {
    id: "b2",
    name: "Smoked old fashioned",
    description: "Bourbon, demerara, bitters, oak smoke — finished tableside",
    price: "150",
    category: "beverages",
  },
  {
    id: "b3",
    name: "Chamomile & honey highball",
    description: "Chamomile tea, honey, gin, tonic — zero-proof available",
    price: "110",
    category: "beverages",
    tags: ["Zero-proof option"],
  },
  {
    id: "b4",
    name: "Cellar pour — by the glass",
    description: "Rotating selection of low-intervention wines, ask your server",
    price: "from 120",
    category: "beverages",
  },
];

export interface SignatureDish {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  alt: string;
}

export const signatureDishes: SignatureDish[] = [
  {
    id: "dish-1",
    number: "01",
    name: "Ember-baked celeriac",
    subtitle: "From the coals · Brown butter · Hazelnut",
    description:
      "A whole celeriac buried in embers for four hours until the skin blackens and the flesh turns to silk. Split at the table, finished with brown butter, toasted hazelnut and lovage oil. The dish that started the kitchen.",
    price: "145 DKK",
    image:
      "https://images.pexels.com/photos/17205240/pexels-photo-17205240.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Ember-roasted vegetables plated with herbs and sauce, close-up",
  },
  {
    id: "dish-2",
    number: "02",
    name: "Dry-aged duck, cherry & thyme",
    subtitle: "14-day aged · Grilled cherry · Thyme jus",
    description:
      "Duck aged in our own cabinet, skin crisped over oak embers, rested in thyme jus. Grilled cherries and charred cabbage cut through the richness. Served medium-rare, carved tableside on request.",
    price: "385 DKK",
    image:
      "https://images.pexels.com/photos/15997566/pexels-photo-15997566.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Sliced dry-aged duck with radish and sauce on a ceramic plate",
  },
  {
    id: "dish-3",
    number: "03",
    name: "Hand-cut beef tartare",
    subtitle: "Dry-aged beef · Egg yolk · Grilled sourdough",
    description:
      "Beef cut to order with a knife, never minced. Seasoned with capers, shallot and mustard, crowned with a cured yolk. Grilled sourdough from the hearth edge carries it to the table still warm.",
    price: "185 DKK",
    image:
      "https://images.pexels.com/photos/17311778/pexels-photo-17311778.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Beef tartare topped with sauce in a decorative bowl, close-up",
  },
  {
    id: "dish-4",
    number: "04",
    name: "Burnt honey & bee pollen",
    subtitle: "Burnt honey · Bee pollen · Honeycomb",
    description:
      "Honey darkened over the coals until it turns bitter-sweet, churned into ice cream and set against raw honeycomb and bee pollen. Chamomile softens the smoke. A quiet ending, as it should be.",
    price: "125 DKK",
    image:
      "https://images.pexels.com/photos/35708376/pexels-photo-35708376.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Artistic dessert with honeycomb and cream on a dark plate",
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  span?: string;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.pexels.com/photos/39268201/pexels-photo-39268201.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "The Nocturne dining room with warm ambient lighting and set tables",
    caption: "The dining room, evening service",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.pexels.com/photos/36073021/pexels-photo-36073021.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Chef cooking beside an open fire in a dim kitchen at night",
    caption: "The hearth, after dark",
  },
  {
    src: "https://images.pexels.com/photos/22994309/pexels-photo-22994309.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Seafood plated artistically with herbs, close-up",
    caption: "From the fjord",
  },
  {
    src: "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Dark atmospheric table setting with wine glasses and linen",
    caption: "Table for two, low light",
  },
  {
    src: "https://images.pexels.com/photos/39472548/pexels-photo-39472548.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Chef performing a flambé with a burst of flame in the kitchen",
    caption: "Flambé, tableside",
  },
  {
    src: "https://images.pexels.com/photos/34981128/pexels-photo-34981128.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Sommelier pouring red wine into a glass",
    caption: "The cellar pour",
  },
  {
    src: "https://images.pexels.com/photos/31815432/pexels-photo-31815432.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Chocolate dessert with raspberries on a dark plate",
    caption: "To finish",
    span: "md:col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/37968303/pexels-photo-37968303.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Candlelit fine dining table with elegant tableware",
    caption: "Candlelight service",
  },
  {
    src: "https://images.pexels.com/photos/18058361/pexels-photo-18058361.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Elegant chicken dish plated with vegetables and sauce",
    caption: "From the hearth",
  },
];

export const openingHours = [
  { days: "Tuesday — Thursday", time: "17:30 – 23:00" },
  { days: "Friday — Saturday", time: "17:30 – 00:00" },
  { days: "Sunday — Monday", time: "Closed" },
];

export const timeSlots = [
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];
