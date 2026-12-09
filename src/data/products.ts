export type BottleType =
  | "angled-harpic"
  | "trigger-spray"
  | "pump-dispenser"
  | "waist-squeeze"
  | "handled-jug"
  | "ribbed-floor"
  | "auto-sport"
  | "classic-phenyl";

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: string;
  heroBackdrop: string;
  tagline: string;
  desc: string;
  features: string[];
  sizes: string[];
  bottleType: BottleType;
  shellColor: string;
  liquidColor: string;
  capColor: string;
  accentHex: string;
  opaque: boolean;
  actionImage: string;
  surfaceTag: string;
}

export interface BeforeAfterCase {
  id: string;
  category: string;
  badgeText: string;
  title: string;
  description: string;
  usedLabel: string;
  productIndex: number;
  image: string;
  fallbackTextAfter: string;
  fallbackTextBefore: string;
  beforeLabel: string;
  beforeFilter: string;
}

export interface Testimonial {
  initials: string;
  badge: string;
  quote: string;
  name: string;
  location: string;
}

export const COMPANY_INFO = {
  brandPrefix: "ULTRA",
  brandSuffix: "WASH+",
  tagline: "Powerful Cleaning. Healthier Living.",
  subMotto: "Power of Cleanness, Trust of Quality",
  hindiMotto: "Saaf Safai, Behtar Zindagi",
  proprietor: "Sunil Jaiman (Sonu)",
  phones: ["8586889494", "9643623262"] as const,
  whatsappNumber: "918586889494",
  addressLine1: "K-48, Gali No. 13, Bala Ji Enclave,",
  addressLine2: "Govindpuram, Ghaziabad - 201013",
  shortLocation: "Ghaziabad",
};

export const PRODUCTS: Product[] = [
  {
    id: "bathroom-cleaner",
    name: "Bathroom Cleaner",
    shortName: "Bathroom",
    category: "Bathroom Care",
    heroBackdrop: "#0D2B6B",
    tagline: "Removes yellow stains, rust & hard-water scale",
    desc: "Thick liquid cleaner with an angled nozzle that reaches under rims to clear stubborn stains, limescale, and bad odor.",
    features: [
      "Angled nozzle for easy reach under toilet & sink rims",
      "Thick gel clings to tiles and ceramic surfaces",
      "Leaves a clean, fresh fragrance",
    ],
    sizes: ["500 ml", "1 Litre", "5 Litre Can"],
    bottleType: "angled-harpic",
    shellColor: "#0D2B6B",
    liquidColor: "#1D4ED8",
    capColor: "#DC2626",
    accentHex: "#0D2B6B",
    opaque: true,
    actionImage:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For ceramic bowls, bathroom tiles & taps",
  },
  {
    id: "glass-cleaner",
    name: "Glass Cleaner",
    shortName: "Glass",
    category: "Glass & Mirrors",
    heroBackdrop: "#0E7490",
    tagline: "Clear, streak-free shine for mirrors & windows",
    desc: "Quick-drying spray formula that wipes away dust, fingerprints, and oil marks from mirrors, windows, and glass tables.",
    features: [
      "Trigger spray bottle for even mist coverage",
      "No white marks or water streaks left behind",
      "Works on mirrors, windows, glass tables & TV screens",
    ],
    sizes: ["500 ml Spray", "1 Litre Refill", "5 Litre Can"],
    bottleType: "trigger-spray",
    shellColor: "#E0F2FE",
    liquidColor: "#0284C7",
    capColor: "#0D2B6B",
    accentHex: "#0284C7",
    opaque: false,
    actionImage:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For mirrors, windows, glass tables & showcases",
  },
  {
    id: "hand-wash",
    name: "Hand Wash",
    shortName: "Hand Wash",
    category: "Personal Care",
    heroBackdrop: "#15803D",
    tagline: "Gentle on skin, tough on everyday dirt & germs",
    desc: "Smooth foaming liquid hand wash that cleans effectively while keeping hands soft during frequent daily use.",
    features: [
      "Easy-press pump bottle for home and office sinks",
      "Balanced formula that does not dry out skin",
      "Mild, pleasant fragrance",
    ],
    sizes: ["250 ml Pump", "750 ml Pouch", "5 Litre Can"],
    bottleType: "pump-dispenser",
    shellColor: "#ECFDF5",
    liquidColor: "#16A34A",
    capColor: "#F8FAFC",
    accentHex: "#16A34A",
    opaque: false,
    actionImage:
      "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For home washbasins, clinics, schools & offices",
  },
  {
    id: "dish-wash",
    name: "Dish Wash",
    shortName: "Dish Wash",
    category: "Kitchen Care",
    heroBackdrop: "#166534",
    tagline: "Cuts heavy cooking oil & masala stains easily",
    desc: "Concentrated lemon-fresh dishwashing gel that removes stubborn grease from steel utensils, kadhai, and crockery with minimal scrubbing.",
    features: [
      "Easy-grip squeeze bottle with flip cap",
      "Rinses clean without leaving soap residue",
      "Gentle on hands with a fresh lemon scent",
    ],
    sizes: ["500 ml", "1 Litre", "5 Litre Can"],
    bottleType: "waist-squeeze",
    shellColor: "#FEFCE8",
    liquidColor: "#CA8A04",
    capColor: "#16A34A",
    accentHex: "#CA8A04",
    opaque: false,
    actionImage:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For steel utensils, non-stick pans & crockery",
  },
  {
    id: "detergent-liquid",
    name: "Detergent Liquid",
    shortName: "Detergent",
    category: "Laundry Care",
    heroBackdrop: "#1E3A8A",
    tagline: "For front-load, top-load & bucket wash",
    desc: "Dissolves quickly in water to lift collar dirt and food stains while keeping daily clothes bright and soft.",
    features: [
      "Sturdy handled jug with measuring cap",
      "Leaves no chalky powder marks on dark clothes",
      "Safe for cotton, synthetic & daily wear",
    ],
    sizes: ["1 Litre Jug", "2 Litre Jug", "5 Litre Can"],
    bottleType: "handled-jug",
    shellColor: "#1E3A8A",
    liquidColor: "#1D4ED8",
    capColor: "#0D2B6B",
    accentHex: "#1D4ED8",
    opaque: true,
    actionImage:
      "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For washing machines & hand bucket wash",
  },
  {
    id: "floor-cleaner",
    name: "Floor Cleaner",
    shortName: "Floor",
    category: "Floor Care",
    heroBackdrop: "#16A34A",
    tagline: "Clean, hygienic floors with a lasting fresh scent",
    desc: "Everyday floor disinfectant suitable for marble, granite, and tiles—removes sticky spills and keeps rooms smelling fresh.",
    features: [
      "Ribbed grip bottle for safe handling",
      "Cleans footprints, grease & everyday floor dust",
      "Safe for marble, granite & vitrified tiles",
    ],
    sizes: ["1 Litre", "2 Litre", "5 Litre Can"],
    bottleType: "ribbed-floor",
    shellColor: "#F0FDF4",
    liquidColor: "#16A34A",
    capColor: "#064E3B",
    accentHex: "#16A34A",
    opaque: false,
    actionImage:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For marble, granite, tiles & mosaic floors",
  },
  {
    id: "car-wash",
    name: "Car Wash",
    shortName: "Car Wash",
    category: "Vehicle Care",
    heroBackdrop: "#06152D",
    tagline: "Rich foam shampoo for a clean, glossy finish",
    desc: "Thick-lather car and bike wash that lifts road dust and mud smoothly without dulling paint or leaving water spots.",
    features: [
      "Works well with bucket wash and foam sprayers",
      "pH-balanced formula gentle on vehicle paint",
      "Rinses off cleanly for a neat shine",
    ],
    sizes: ["500 ml", "1 Litre", "5 Litre Can"],
    bottleType: "auto-sport",
    shellColor: "#06152D",
    liquidColor: "#DC2626",
    capColor: "#DC2626",
    accentHex: "#B91C1C",
    opaque: true,
    actionImage:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For cars, bikes, scooters & washing centres",
  },
  {
    id: "white-phenyl",
    name: "White Phenyl",
    shortName: "White Phenyl",
    category: "Sanitation",
    heroBackdrop: "#1E293B",
    tagline: "Strong pine disinfectant for homes & institutions",
    desc: "Concentrated milky white phenyl trusted by households, schools, offices, and societies for daily mopping and odor control.",
    features: [
      "Sealed opaque bottle for long shelf life",
      "Mixes evenly into a thick milky solution",
      "Keeps drains and corridors fresh",
    ],
    sizes: ["1 Litre", "5 Litre Jar", "20 Litre Drum"],
    bottleType: "classic-phenyl",
    shellColor: "#FFFFFF",
    liquidColor: "#F1F5F9",
    capColor: "#16A34A",
    accentHex: "#475569",
    opaque: true,
    actionImage:
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=900&q=80",
    surfaceTag: "For homes, hospitals, offices & societies",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "bathroom-limescale",
    category: "Bathroom Care",
    badgeText: "Bathroom Cleaner",
    title: "Hard-Water Scale & Tile Stains",
    description:
      "Clears yellow scale, soap marks, and rust around ceramic basins, tiles, and taps without harsh fumes.",
    usedLabel: "ULTRAWASH+ Bathroom Cleaner",
    productIndex: 0,
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
    fallbackTextAfter: "AFTER:+Clean+Bathroom+Tiles",
    fallbackTextBefore: "BEFORE:+Hard+Water+Stains",
    beforeLabel: "Before",
    beforeFilter: "sepia(0.65) brightness(0.62) contrast(1.25) saturate(0.7)",
  },
  {
    id: "kitchen-grease",
    category: "Kitchen & Glass",
    badgeText: "Dish & Glass",
    title: "Cooking Oil & Mirror Smudges",
    description:
      "Cuts heavy cooking grease on stoves and utensils while Glass Cleaner leaves mirrors and windows clear.",
    usedLabel: "Dish Wash & Glass Cleaner",
    productIndex: 3,
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
    fallbackTextAfter: "AFTER:+Clean+Kitchen",
    fallbackTextBefore: "BEFORE:+Kitchen+Grease",
    beforeLabel: "Before",
    beforeFilter: "sepia(0.75) brightness(0.58) contrast(1.15) blur(0.6px)",
  },
  {
    id: "car-gloss",
    category: "Vehicle Care",
    badgeText: "Car Wash",
    title: "Road Dust to Clean Finish",
    description:
      "Thick foam lifts mud and dust smoothly so cars and two-wheelers rinse clean without swirl marks.",
    usedLabel: "ULTRAWASH+ Car Wash",
    productIndex: 6,
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=85",
    fallbackTextAfter: "AFTER:+Clean+Car",
    fallbackTextBefore: "BEFORE:+Dusty+Car",
    beforeLabel: "Before",
    beforeFilter: "sepia(0.55) brightness(0.62) saturate(0.45) contrast(1.1)",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    initials: "RS",
    badge: "Home Customer",
    quote:
      "“ULTRAWASH+ Bathroom Cleaner aur Dish Wash ek baar use karne ke baad humne baaki mehenge brands band kar diye. Bathroom ke yellow stains aasani se saaf ho jaate hain.”",
    name: "Rajesh Sharma",
    location: "Govindpuram, Ghaziabad",
  },
  {
    initials: "AK",
    badge: "Retail Store",
    quote:
      "“Sunil bhai direct manufacturer hain isliye quality thick aur consistent milti hai. Hamare store par White Phenyl, Floor Cleaner aur Detergent Liquid ki repeat demand sabse zyada hai.”",
    name: "Amit Kumar Traders",
    location: "Indirapuram, Ghaziabad",
  },
  {
    initials: "MV",
    badge: "Washing Centre",
    quote:
      "“Hum apne car washing centre aur banquet hall ke liye 5L bulk cans lete hain. Car Wash ka foam aur Glass Cleaner ki safai badhiya hai—direct factory rate milta hai.”",
    name: "Manish Verma",
    location: "Noida",
  },
];
