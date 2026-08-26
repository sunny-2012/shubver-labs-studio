import littleGardenImg from "@/assets/work-little-garden.jpg";
import fitcoreImg from "@/assets/work-fitcore.jpg";
import careplusImg from "@/assets/work-careplus.jpg";
import urbannestImg from "@/assets/work-urbannest.jpg";

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "restaurants", label: "Restaurants" },
  { id: "healthcare", label: "Healthcare" },
  { id: "fitness", label: "Fitness" },
  { id: "realestate", label: "Real Estate" },
] as const;

export type FilterId = (typeof FILTERS)[number]["id"];

export type Project = {
  id: string;
  name: string;
  category: string;
  tag: string;
  filter: Exclude<FilterId, "all">;
  image: string;
  description: string;
  features: string[];
  tech: string[];
  liveUrl: string;
  caseStudy: {
    challenge: string;
    research: string;
    approach: string;
    featureCards: { icon: string; title: string; body: string }[];
    outcomes: string[];
  };
};

export const PROJECTS: Project[] = [
  {
    id: "little-garden",
    name: "Little Garden",
    category: "Restaurant",
    tag: "Restaurant",
    filter: "restaurants",
    image: littleGardenImg,
    liveUrl: "https://little-garden-y2r8.vercel.app/",
    description:
      "A modern website concept designed to help restaurants showcase their menu, attract new customers, and strengthen their online presence.",
    features: [
      "Food Gallery",
      "Menu Showcase",
      "Google Maps",
      "Swiggy & Zomato Integration Ready",
      "Mobile Responsive",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    caseStudy: {
      challenge:
        "Most neighbourhood restaurants live entirely on delivery apps. Their food is discovered, but their brand is not. Without an owned website, the menu is outdated in five different places, photography is compressed beyond recognition, and a first-time guest has no way to sense the room before booking a table.",
      research:
        "We studied how guests actually decide where to eat: they look for the menu, the price range, the photos, and the location — in that order, usually on a phone, usually in under a minute. That behaviour set the entire information hierarchy. Everything a hungry person needs sits above the fold; everything else supports the story.",
      approach:
        "A warm, editorial layout that treats food photography as the hero. Generous whitespace, a single accent colour for actions, and a menu built as readable typography rather than a downloadable PDF. Ordering links to delivery platforms stay visible but never overwhelm the restaurant's own identity.",
      featureCards: [
        { icon: "gallery", title: "Food Gallery", body: "Full-width imagery that lets the kitchen speak before the copy does." },
        { icon: "menu", title: "Menu Showcase", body: "A structured, searchable menu — no PDFs, no pinch-to-zoom." },
        { icon: "map", title: "Google Maps", body: "One-tap directions and clear opening hours for walk-in guests." },
        { icon: "link", title: "Delivery Ready", body: "Swiggy and Zomato links wired into the layout, ready on day one." },
      ],
      outcomes: [
        "Clearer online presence",
        "Improved customer experience",
        "Stronger brand presentation",
        "Mobile-first experience",
      ],
    },
  },
  {
    id: "fitcore",
    name: "Iron Forge Fitness",
    category: "Gym & Fitness",
    tag: "Fitness",
    filter: "fitness",
    image: fitcoreImg,
    liveUrl: "https://forge-fitness-demo-ten.vercel.app/",
    description:
      "A clean, energetic website concept for gyms focused on memberships, trainers, and class schedules.",
    features: ["Membership Plans", "Trainer Profiles", "Timetable", "Contact Form"],
    tech: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Supabase"],
    caseStudy: {
      challenge:
        "Gyms lose prospective members in the gap between interest and enquiry. Pricing is hidden, the class timetable lives in a chat group, and the people who actually make a gym worth joining — the trainers — are invisible online.",
      research:
        "Membership decisions are driven by three questions: what does it cost, when can I train, and who will coach me. We mapped those questions to three dedicated surfaces so a visitor can answer all of them without ever leaving the homepage.",
      approach:
        "High-contrast layout with strong motion cues and confident typography to carry the energy of the floor. Pricing is presented as honest, comparable tiers. Trainer profiles are treated like people, not thumbnails, and the timetable is legible at a glance on a phone between sets.",
      featureCards: [
        { icon: "pricing", title: "Membership Plans", body: "Transparent tiers that make choosing simple instead of stressful." },
        { icon: "users", title: "Trainer Profiles", body: "Real credentials and specialisms that build confidence before the first visit." },
        { icon: "calendar", title: "Timetable", body: "A weekly schedule that stays readable on the smallest screen." },
        { icon: "mail", title: "Contact Form", body: "A short enquiry flow that routes straight to the front desk." },
      ],
      outcomes: [
        "Improved customer experience",
        "Clearer online presence",
        "Better accessibility",
        "Mobile-first experience",
      ],
    },
  },
  {
    id: "careplus",
    name: "Aurelia Care",
    category: "Healthcare",
    tag: "Healthcare",
    filter: "healthcare",
    image: careplusImg,
    liveUrl: "https://aurelia-care-demo.vercel.app/",
    description:
      "A professional healthcare website designed to build trust and simplify appointment booking.",
    features: ["Doctor Profiles", "Appointment Booking", "Services", "Google Maps"],
    tech: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Supabase"],
    caseStudy: {
      challenge:
        "Patients arrive anxious and in a hurry. A clinic site that buries its services, hides its doctors' qualifications, or forces a phone call to book an appointment adds friction at exactly the wrong moment.",
      research:
        "We looked at the clinic visit as a journey that starts long before the waiting room. Trust signals — credentials, specialisms, clear service descriptions in plain language — do the reassurance work. Booking must be possible at 11pm, when most people remember to make one.",
      approach:
        "A calm, uncluttered layout with high legibility, generous line height, and restrained colour. Medical terminology is translated into plain language. Every page keeps the booking action within reach without shouting, and contrast levels are tuned for older visitors.",
      featureCards: [
        { icon: "users", title: "Doctor Profiles", body: "Qualifications and specialisms presented clearly and honestly." },
        { icon: "calendar", title: "Appointment Booking", body: "A short, guided flow that works any hour of the day." },
        { icon: "menu", title: "Services", body: "Treatments explained in plain language, not clinical jargon." },
        { icon: "map", title: "Google Maps", body: "Location, parking and hours where anxious visitors expect them." },
      ],
      outcomes: [
        "Better accessibility",
        "Improved customer experience",
        "Stronger brand presentation",
        "Clearer online presence",
      ],
    },
  },
  {
    id: "urbannest",
    name: "Estara Realty",
    category: "Real Estate",
    tag: "Real Estate",
    filter: "realestate",
    image: urbannestImg,
    liveUrl: "https://estara-prime-showcase.vercel.app/",
    description:
      "A modern property showcase helping buyers discover homes through an intuitive browsing experience.",
    features: ["Property Listings", "Gallery", "Search Filters", "Contact Agent"],
    tech: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Supabase"],
    caseStudy: {
      challenge:
        "Property browsing is an emotional process wrapped in a data problem. Listings are dense with numbers, photography is inconsistent, and buyers give up when filtering feels like filling in a form.",
      research:
        "Buyers shortlist visually first and rationalise second. We prioritised large imagery in the listing grid, kept only the four filters people actually use, and made contacting an agent possible from within the listing rather than a separate page.",
      approach:
        "An architectural grid with disciplined spacing lets photography breathe. Key figures sit in a consistent position on every card so comparison is effortless. Filters update the grid instantly, and the enquiry form carries the property context with it.",
      featureCards: [
        { icon: "gallery", title: "Property Listings", body: "A comparable card layout where every figure sits where you expect it." },
        { icon: "image", title: "Gallery", body: "Large, uncropped imagery that sells the space, not the spec sheet." },
        { icon: "filter", title: "Search Filters", body: "Only the filters buyers genuinely use, applied instantly." },
        { icon: "mail", title: "Contact Agent", body: "Enquiries sent in context, with the property attached automatically." },
      ],
      outcomes: [
        "Improved customer experience",
        "Stronger brand presentation",
        "Clearer online presence",
        "Mobile-first experience",
      ],
    },
  },
];
