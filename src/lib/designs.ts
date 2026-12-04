export type DesignCategory =
  | "Modular Kitchens"
  | "Bedrooms"
  | "Home Interiors"
  | "Exterior & Facade";

export type DesignStyle = "Indian" | "Western" | "Fusion";

export type DesignItem = {
  id: string;
  category: DesignCategory;
  title: string;
  description: string;
  image: string;
  style: DesignStyle;
  spec: string;
};

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const DESIGN_CATEGORIES: Array<"All" | DesignCategory> = [
  "All",
  "Modular Kitchens",
  "Bedrooms",
  "Home Interiors",
  "Exterior & Facade",
];

export const DESIGN_ITEMS: DesignItem[] = [
  /* ------------------------------ 6 Kitchens ------------------------------ */
  {
    id: "kitchen-straight",
    category: "Modular Kitchens",
    title: "Straight / One-Wall Kitchen",
    description:
      "A single, uninterrupted run of base and wall units — the most efficient choice for narrow plots and rental apartments. Full-height tall units at one end absorb the fridge and pantry.",
    image: u("photo-1556912172-45b7abe8b7e1"),
    style: "Fusion",
    spec: "Best for 6–8 ft wide kitchens",
  },
  {
    id: "kitchen-l",
    category: "Modular Kitchens",
    title: "L-Shaped Kitchen",
    description:
      "Two counters meeting at a corner — the classic Indian layout. The corner carousel or pull-out keeps dead space usable while the work triangle stays short.",
    image: u("photo-1484154218962-a197022b5858"),
    style: "Indian",
    spec: "Best for 8×10 ft kitchens",
  },
  {
    id: "kitchen-u",
    category: "Modular Kitchens",
    title: "U-Shaped Kitchen",
    description:
      "Three sides of storage with a generous working deck under the window. Ideal when two people cook together and you need maximum counter, drawer and loft space.",
    image: u("photo-1600585154526-990dced4db0d"),
    style: "Indian",
    spec: "Best for 10×10 ft and above",
  },
  {
    id: "kitchen-parallel",
    category: "Modular Kitchens",
    title: "Parallel / Galley Kitchen",
    description:
      "Twin counters facing each other with a clear central aisle — the workhorse of industrial-style and Western lofts. Everything is within one turn.",
    image: u("photo-1600607687920-4e2a09cf159d"),
    style: "Western",
    spec: "Best for long, narrow kitchens",
  },
  {
    id: "kitchen-island",
    category: "Modular Kitchens",
    title: "Island Kitchen",
    description:
      "A freestanding island doubles as prep counter, breakfast bar and hosting station, with pendant lighting and a hob or sink mounted directly on the island.",
    image: u("photo-1600585154340-be6161a56a0c"),
    style: "Western",
    spec: "Needs 12×12 ft open kitchen",
  },
  {
    id: "kitchen-peninsula",
    category: "Modular Kitchens",
    title: "Peninsula / G-Shaped Kitchen",
    description:
      "A G-shaped run closes the loop with a peninsula that separates the cooking zone from the dining area — all the storage of a U-shape without an island footprint.",
    image: u("photo-1560448204-e02f11c3d0e2"),
    style: "Fusion",
    spec: "Best for open-plan dining",
  },

  /* ------------------------------ 5 Bedrooms ------------------------------ */
  {
    id: "bed-master",
    category: "Bedrooms",
    title: "Master Bedroom",
    description:
      "The full suite: sliding wardrobe with internal organisers, upholstered headboard panelling, floating side tables and a profile-lit ceiling with reading lights.",
    image: u("photo-1616594039964-ae9021a400a0"),
    style: "Fusion",
    spec: "Wardrobe + headboard + lighting",
  },
  {
    id: "bed-kids",
    category: "Bedrooms",
    title: "Kids Bedroom",
    description:
      "Built-in study desk, bunk or single bed with storage drawers, soft rounded edges, wipe-clean laminate finishes and a bright accent wall that grows with them.",
    image: u("photo-1615529182904-14819c35db37"),
    style: "Western",
    spec: "Study + storage + play zone",
  },
  {
    id: "bed-guest",
    category: "Bedrooms",
    title: "Guest Bedroom",
    description:
      "A calm, hotel-like room: compact wardrobe, luggage niche, side tables and warm layered lighting — comfortable for a week, effortless to maintain.",
    image: u("photo-1600047509807-ba8f99d2cdde"),
    style: "Indian",
    spec: "Compact wardrobe + luggage space",
  },
  {
    id: "bed-parents",
    category: "Bedrooms",
    title: "Parents / Grandparents Bedroom",
    description:
      "Elder-friendly ground-floor planning — low bed height, anti-skid flooring, grab bars, night-path lighting and wider wardrobe access without deep bending.",
    image: u("photo-1522708323590-d24dbb6b0267"),
    style: "Indian",
    spec: "Elder-friendly, ground floor",
  },
  {
    id: "bed-compact",
    category: "Bedrooms",
    title: "Single / Compact Bedroom & Study",
    description:
      "A wall bed or single cot with a fold-away desk, overhead loft storage and a slim wardrobe — a guest room that works as a home office on weekdays.",
    image: u("photo-1560448204-e02f11c3d0e2"),
    style: "Western",
    spec: "Bed + desk + loft storage",
  },

  /* --------------------------- 6 Home Interiors --------------------------- */
  {
    id: "int-living",
    category: "Home Interiors",
    title: "Living Room & Dining Area",
    description:
      "A coordinated living-dining zone: TV panelling with concealed cabling, a crockery unit, dining bench seating and layered ambient lighting above a stone or wood floor.",
    image: u("photo-1600566753086-00f18fb6b3ea"),
    style: "Fusion",
    spec: "TV unit + crockery + seating",
  },
  {
    id: "int-bathroom",
    category: "Home Interiors",
    title: "Bathroom / Washroom",
    description:
      "Dry-and-wet zoning with a glass partition, moisture-resistant false ceiling, concealed cistern vanity, anti-skid tiles and warm mirror lighting.",
    image: u("photo-1584622650111-993a426fbf0a"),
    style: "Western",
    spec: "Concealed plumbing + vanity",
  },
  {
    id: "int-pooja",
    category: "Home Interiors",
    title: "Pooja Room / Mandir",
    description:
      "A dedicated mandir with carved teak or white marble jaali, backlit panels, brass detailing and a diya niche — designed for daily aarti and easy cleaning.",
    image: u("photo-1600585154340-be6161a56a0c"),
    style: "Indian",
    spec: "Marble / teak + jaali + backlight",
  },
  {
    id: "int-ceiling",
    category: "Home Interiors",
    title: "False Ceiling & Cove Lighting",
    description:
      "Gypsum and POP ceilings detailed around your furniture layout, with concealed LED cove lighting, shadow gaps and recessed spots for a glare-free evening glow.",
    image: u("photo-1600210492486-724fe5c67fb0"),
    style: "Western",
    spec: "Gypsum + LED cove + spots",
  },
  {
    id: "int-walls",
    category: "Home Interiors",
    title: "Walls, Flooring & Custom Furniture",
    description:
      "PVC, fluted wood or natural stone cladding paired with engineered-wood flooring, a custom TV console and a wardrobe built to the exact millimetre of your room.",
    image: u("photo-1616486338812-3dadae4b4ace"),
    style: "Fusion",
    spec: "Cladding + flooring + joinery",
  },
  {
    id: "int-office",
    category: "Home Interiors",
    title: "Home Office / Study Area",
    description:
      "An ergonomic work corner with a wall-mounted desk, cable trunking, task lighting, acoustic panelling and a bookshelf that hides the printer.",
    image: u("photo-1497366754035-f200968a6e72"),
    style: "Western",
    spec: "Desk + storage + acoustics",
  },

  /* ------------------------- 5 Exterior & Facade -------------------------- */
  {
    id: "ext-facade",
    category: "Exterior & Facade",
    title: "Front Elevation / Facade",
    description:
      "A contemporary facade in HPL, stone, textured paint and MS fins — with a shaded porch, address lighting and proportions tuned to your plot and street.",
    image: u("photo-1600596542815-ffad4c1539a9"),
    style: "Western",
    spec: "HPL / stone / textured finish",
  },
  {
    id: "ext-gate",
    category: "Exterior & Facade",
    title: "Main Gate & Boundary Wall",
    description:
      "Iron, solid wood or CNC laser-cut MS gates on a sliding or swing track, matched to a plastered, stone-clad or railing-topped boundary wall.",
    image: u("photo-1416331108676-a22ccb276e35"),
    style: "Indian",
    spec: "Iron / wood / CNC laser-cut",
  },
  {
    id: "ext-balcony",
    category: "Exterior & Facade",
    title: "Balcony & Terrace Garden with Swing",
    description:
      "A covered terrace with a wooden jhula swing, planters, pergola shading and weatherproof seating — the family's favourite evening corner.",
    image: u("photo-1512917774080-9991f1c4c750"),
    style: "Indian",
    spec: "Swing + pergola + planters",
  },
  {
    id: "ext-landscape",
    category: "Exterior & Facade",
    title: "Landscaping & Garden",
    description:
      "Lawn and paver zoning, native planting, a small water feature and path lighting — a garden that survives Bihar summers without daily watering.",
    image: u("photo-1416879595882-3373a0480b5b"),
    style: "Fusion",
    spec: "Lawn + paving + planting",
  },
  {
    id: "ext-lighting",
    category: "Exterior & Facade",
    title: "Exterior Lighting & Car Porch",
    description:
      "A cantilevered car porch shed with polycarbonate or MS sheet roofing, hidden strip lighting, bollards and a lit name plate on the gate pillar.",
    image: u("photo-1580587771525-78b9dba3b914"),
    style: "Western",
    spec: "Porch shed + facade lighting",
  },
];

export const styleChip: Record<DesignStyle, string> = {
  Indian: "Indian",
  Western: "Western",
  Fusion: "Indo-Western",
};
