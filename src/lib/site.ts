export const SITE = {
  name: "Bharat Fire & Interior Services",
  shortName: "Bharat Fire & Interior",
  tagline: "Safety Today... Better Tomorrow...",
  subTagline: "Your Trusted Partner for Fire Safety & Interior Solutions",
  phonePrimary: "+91 9631868636",
  phonePrimaryRaw: "+919631868636",
  phonePrimaryDisplay: "+91 96318 68636",
  phoneSecondary: "+91 9818776266",
  phoneSecondaryRaw: "+919818776266",
  whatsapp: "919631868636",
  email: "contact@bharatfireinterior.in",
  address:
    "5GQ8+WR7 Kanta Per, Kohna Sarai Rd, Behind City Palace, Sherpur, Bihar Sharif, Bihar 803101",
  addressShort: "Kanta Per, Kohna Sarai Rd, Sherpur, Bihar Sharif, Bihar 803101",
  serviceAreas: "Serving Bihar Sharif, Nalanda, Patna & Across Bihar",
  mapsEmbed:
    "https://maps.google.com/maps?q=Kanta%20Per,%20Kohna%20Sarai%20Rd,%20Sherpur,%20Bihar%20Sharif,%20Bihar%20803101&t=&z=15&ie=UTF8&iwloc=&output=embed",
  directions:
    "https://www.google.com/maps/search/?api=1&query=5GQ8%2BWR7+Kanta+Per,+Kohna+Sarai+Rd,+Sherpur,+Bihar+Sharif,+Bihar+803101",
  hours: "Mon – Sun · 8:00 AM to 9:00 PM",
  established: "2016",
} as const;

export const telLink = `tel:${SITE.phonePrimaryRaw}`;
export const telLinkSecondary = `tel:${SITE.phoneSecondaryRaw}`;
export const waLink = `https://wa.me/${SITE.whatsapp}`;

export function waLinkWith(message: string) {
  return `${waLink}?text=${encodeURIComponent(message)}`;
}

export function inr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatINRShort(value: number) {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export const IMAGES = {
  heroInterior:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80",
  heroFire:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/World-class_firefighting_training_at_the_Urlas_Firefighting_Training_Center_160830-A-IY962-001.jpg/1280px-World-class_firefighting_training_at_the_Urlas_Firefighting_Training_Center_160830-A-IY962-001.jpg",
  modularKitchen:
    "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1400&q=80",
  falseCeiling:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
  masterBedroom:
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
  livingRoom:
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80",
  wardrobe:
    "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1400&q=80",
  dining:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
  lounge:
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1400&q=80",
  fireExtinguisher:
    "https://upload.wikimedia.org/wikipedia/commons/5/50/Red_Fire_Extinguisher.jpg",
  fireExtinguisherProduct:
    "https://upload.wikimedia.org/wikipedia/commons/f/fa/Fire_extinguisher_with_sign.JPG",
  fireExtinguisherCabinet:
    "https://upload.wikimedia.org/wikipedia/commons/7/7d/Fire_extinguisher_cabinet_-_geograph.org.uk_-_7428015.jpg",
  smokeDetector:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/FireAngel_smoke_detector_system_-_2021-07-07_-_Andy_Mabbett_-_03.jpg/960px-FireAngel_smoke_detector_system_-_2021-07-07_-_Andy_Mabbett_-_03.jpg",
  alarmPanel:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/SMS_Senator_Fire_Alarm_Control_Panel.jpg/1280px-SMS_Senator_Fire_Alarm_Control_Panel.jpg",
  sprinkler:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Fire_Sprinkler_Head_with_Red_Fluid_%2855563049651%29.jpg/1280px-Fire_Sprinkler_Head_with_Red_Fluid_%2855563049651%29.jpg",
  hoseReel:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Fire_Hose_Reel_and_Fire_Hydrant_in_Brisbane%2C_Australia.jpg/1280px-Fire_Hose_Reel_and_Fire_Hydrant_in_Brisbane%2C_Australia.jpg",
  audit:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Conference_center_receives_USACE_safety_inspection_%284884534393%29.jpg/1280px-Conference_center_receives_USACE_safety_inspection_%284884534393%29.jpg",
  firefighter:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/World-class_firefighting_training_at_the_Urlas_Firefighting_Training_Center_160830-A-IY962-001.jpg/1280px-World-class_firefighting_training_at_the_Urlas_Firefighting_Training_Center_160830-A-IY962-001.jpg",
} as const;

export const SEED_PROJECTS = [
  {
    title: "Turnkey 3BHK Residence",
    division: "INTERIOR",
    description:
      "Warm oak veneer, fluted wall paneling and a bespoke TV console in Bihar Sharif.",
    imageUrl: IMAGES.livingRoom,
    featured: true,
  },
  {
    title: "Handleless Modular Kitchen",
    division: "INTERIOR",
    description:
      "Marine ply carcass with acrylic shutters, quartz counter and tall-unit storage.",
    imageUrl: IMAGES.modularKitchen,
    featured: true,
  },
  {
    title: "Cove-Lit False Ceiling",
    division: "INTERIOR",
    description:
      "Gypsum ceiling with concealed LED cove lighting for a soft evening glow.",
    imageUrl: IMAGES.falseCeiling,
    featured: true,
  },
  {
    title: "Master Bedroom Suite",
    division: "INTERIOR",
    description:
      "Sliding wardrobe, upholstered headboard and layered ambient lighting.",
    imageUrl: IMAGES.masterBedroom,
    featured: true,
  },
  {
    title: "Addressable Fire Alarm System",
    division: "FIRE",
    description:
      "Conventional-to-addressable upgrade with smoke detectors and a control panel.",
    imageUrl: IMAGES.alarmPanel,
    featured: true,
  },
  {
    title: "Hydrant & Sprinkler Pipeline",
    division: "FIRE",
    description:
      "Commercial-grade hydrant network with hose reel and sprinkler head layout.",
    imageUrl: IMAGES.hoseReel,
    featured: true,
  },
  {
    title: "ISI Extinguisher Refilling",
    division: "FIRE",
    description:
      "ABC dry powder and CO2 cylinder refilling with pressure-tested seals.",
    imageUrl: IMAGES.fireExtinguisher,
    featured: true,
  },
  {
    title: "Fire Safety Audit & NOC",
    division: "FIRE",
    description:
      "On-site inspection, compliance report and documentation for NOC filing.",
    imageUrl: IMAGES.audit,
    featured: true,
  },
];

export const SEED_TESTIMONIALS = [
  {
    name: "Rakesh Kumar",
    location: "Bihar Sharif",
    message:
      "They installed our entire fire alarm and hydrant system for a commercial complex. The team was punctual, ISI materials were used, and documentation for NOC was handled smoothly.",
    rating: 5,
    division: "FIRE",
    status: "APPROVED",
  },
  {
    name: "Sneha Verma",
    location: "Nalanda",
    message:
      "Our modular kitchen and false ceiling were completed in 28 days. The finish quality and cove lighting are exactly like the 3D design they showed us.",
    rating: 5,
    division: "INTERIOR",
    status: "APPROVED",
  },
  {
    name: "Md. Imran Alam",
    location: "Patna",
    message:
      "Called them for extinguisher refilling across our factory. They arrived the same week, refilled 40 cylinders and gave a proper 12-month due-date register.",
    rating: 5,
    division: "FIRE",
    status: "APPROVED",
  },
  {
    name: "Priya Sinha",
    location: "Bihar Sharif",
    message:
      "Turnkey interiors for our 3BHK — wardrobes, TV unit and wall paneling. Clean site, transparent pricing, and they personally followed up after handover.",
    rating: 5,
    division: "INTERIOR",
    status: "APPROVED",
  },
];
