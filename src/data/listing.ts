import hero1 from "@/assets/ref/hero-1.jpg";
import hero2 from "@/assets/ref/hero-2.jpg";
import hero3 from "@/assets/ref/hero-3.jpg";
import heroBedroom from "@/assets/ref/hero-4-bedroom.jpg";
import hero5 from "@/assets/ref/hero-5.jpg";
import sleepLiving from "@/assets/ref/sleep-living.jpg";
import lr1b from "@/assets/ref/tour/lr1-2.jpg";
import lr1c from "@/assets/ref/tour/lr1-3.jpg";
import lr2c from "@/assets/ref/tour/lr2-4.jpg";
import lr2e from "@/assets/ref/tour/lr2-5.jpg";
import lr2f from "@/assets/ref/tour/lr2-6.jpg";
import lr2g from "@/assets/ref/tour/lr2-7.jpg";
import kta from "@/assets/ref/tour/kt-1.jpg";
import ktb from "@/assets/ref/tour/kt-2.jpg";
import bdb from "@/assets/ref/tour/bd-2.jpg";
import bdc from "@/assets/ref/tour/bd-3.jpg";
import bdd from "@/assets/ref/tour/bd-4.jpg";
import bde from "@/assets/ref/tour/bd-5.jpg";
import bdf from "@/assets/ref/tour/bd-6.jpg";
import baa from "@/assets/ref/tour/ba-1.jpg";
import gya from "@/assets/ref/tour/gy-1.jpg";
import gyb from "@/assets/ref/tour/gy-2.jpg";
import gyc from "@/assets/ref/tour/gy-3.jpg";
import gyd from "@/assets/ref/tour/gy-4.jpg";
import gye from "@/assets/ref/tour/gy-5.jpg";
import exa from "@/assets/ref/tour/ex-2.jpg";
import exb from "@/assets/ref/tour/ex-3.jpg";
import exc from "@/assets/ref/tour/ex-4.jpg";
import exd from "@/assets/ref/tour/ex-5.jpg";
import exf from "@/assets/ref/tour/ex-6.jpg";
import poa from "@/assets/ref/tour/po-1.jpg";
import pob from "@/assets/ref/tour/po-2.jpg";
import poc from "@/assets/ref/tour/po-3.jpg";
import ad1 from "@/assets/ref/tour/ad-1.jpg";
import ad2 from "@/assets/ref/tour/ad-2.jpg";
import ad3 from "@/assets/ref/tour/ad-3.jpg";
import ad4 from "@/assets/ref/tour/ad-4.jpg";
import ad5 from "@/assets/ref/tour/ad-5.jpg";
import ad6 from "@/assets/ref/tour/ad-6.jpg";
import ad7 from "@/assets/ref/tour/ad-7.jpg";
import ad8 from "@/assets/ref/tour/ad-8.jpg";
import ad9 from "@/assets/ref/tour/ad-9.jpg";
import ad10 from "@/assets/ref/tour/ad-10.jpg";
import nearbyS1 from "@/assets/ref/nearby-s1.jpg";
import nearbyS2 from "@/assets/ref/nearby-s2.jpg";
import nearbyS3 from "@/assets/ref/nearby-s3.jpg";
import nearbyS4 from "@/assets/ref/nearby-s4.jpg";
import nearbyS5 from "@/assets/ref/nearby-s5.jpg";
import nearbyS6 from "@/assets/ref/nearby-s6.jpg";
import avatarHost from "@/assets/ref/avatar-host.jpg";
import avatarRev1 from "@/assets/ref/avatar-rev1.jpg";
import avatarRev2 from "@/assets/ref/avatar-rev2.jpg";
import avatarRev3 from "@/assets/ref/avatar-rev3.jpg";
import avatarRev4 from "@/assets/ref/avatar-rev4.jpg";
import avatarRev5 from "@/assets/ref/avatar-rev5.jpg";
import avatarCo1 from "@/assets/ref/avatar-co1.jpg";
import avatarCo2 from "@/assets/ref/avatar-co2.jpg";
import avatarCo3 from "@/assets/ref/avatar-co3.jpg";

export type Photo = {
  id: string;
  src: string;
  alt: string;
  category: string;
};

export type PhotoCategory = {
  id: string;
  name: string;
  amenities: string[];
  photos: Photo[];
};

const photo = (id: string, src: string, alt: string, category: string): Photo => ({
  id,
  src,
  alt,
  category,
});

export const photoCategories: PhotoCategory[] = [
  {
    id: "living-room-1",
    name: "Living room 1",
    amenities: ["Sofa", "Air conditioning", "Ceiling fan", "TV"],
    photos: [
      photo(
        "lr1-a",
        sleepLiving,
        "Living room with tan leather sofa and dining table",
        "Living room 1",
      ),
      photo("lr1-b", lr1b, "Living room seating area", "Living room 1"),
      photo("lr1-c", lr1c, "Living room dining corner", "Living room 1"),
    ],
  },
  {
    id: "living-room-2",
    name: "Living room 2",
    amenities: ["Ceiling fan", "Hot tub"],
    photos: [
      photo("lr2-a", hero2, "Balcony seating area with rattan armchairs", "Living room 2"),
      photo("lr2-b", hero3, "Jacuzzi tub by the window", "Living room 2"),
      photo("lr2-c", lr2c, "Balcony lounge detail", "Living room 2"),
      photo("lr2-d", hero1, "Living area with wall-mounted TV and wooden console", "Living room 2"),
      photo("lr2-e", lr2e, "Balcony seating at dusk", "Living room 2"),
      photo("lr2-f", lr2f, "Living room balcony view", "Living room 2"),
      photo("lr2-g", lr2g, "Living room balcony corner", "Living room 2"),
    ],
  },
  {
    id: "full-kitchen",
    name: "Full kitchen",
    amenities: [
      "Freezer",
      "Fridge",
      "Blender",
      "Cooker",
      "Cooking basics",
      "Kettle",
      "Microwave",
      "Toaster",
      "Wine glasses",
      "Coffee",
      "Crockery and cutlery",
    ],
    photos: [
      photo("kt-a", kta, "Compact kitchen with dark wood cabinets", "Full kitchen"),
      photo("kt-b", ktb, "Kitchen open to the dining space", "Full kitchen"),
    ],
  },
  {
    id: "bedroom",
    name: "Bedroom",
    amenities: [
      "Double bed",
      "Air conditioning",
      "Bed linen",
      "Ceiling fan",
      "Clothes storage",
      "Cot",
      "Hangers",
      "Iron",
      "Room-darkening blinds",
      "Cleaning available during stay",
      "Cleaning products",
      "Long-term stays allowed",
      "Private entrance",
      "Wifi",
    ],
    photos: [
      photo("bd-a", heroBedroom, "Bedroom with double bed and wooden wardrobe", "Bedroom"),
      photo("bd-b", bdb, "Bedroom window with sheer curtains", "Bedroom"),
      photo("bd-c", bdc, "Bedroom wardrobe corner", "Bedroom"),
      photo("bd-d", bdd, "Bedroom seating nook", "Bedroom"),
      photo("bd-e", bde, "Bedroom view towards the door", "Bedroom"),
      photo("bd-f", bdf, "Bedroom detail", "Bedroom"),
    ],
  },
  {
    id: "full-bathroom",
    name: "Full bathroom",
    amenities: ["Hairdryer", "Hot water", "Shampoo", "Shower gel"],
    photos: [photo("ba-a", baa, "Grey microcement bathroom with round mirror", "Full bathroom")],
  },
  {
    id: "gym",
    name: "Gym",
    amenities: ["Air conditioning", "Gym", "Exercise equipment", "Ceiling fan"],
    photos: [
      photo("gy-a", gya, "Shared gym with treadmill and dumbbells", "Gym"),
      photo("gy-b", gyb, "Gym exercise equipment", "Gym"),
      photo("gy-c", gyc, "Gym weights corner", "Gym"),
      photo("gy-d", gyd, "Gym cardio machines", "Gym"),
      photo("gy-e", gye, "Gym floor detail", "Gym"),
    ],
  },
  {
    id: "exterior",
    name: "Exterior",
    amenities: [],
    photos: [
      photo("ex-a", exa, "Building entrance", "Exterior"),
      photo("ex-b", exb, "Building facade", "Exterior"),
      photo("ex-c", exc, "Building courtyard", "Exterior"),
      photo("ex-d", exd, "Building corridor", "Exterior"),
      photo("ex-e", hero5, "Aerial view of the apartment building", "Exterior"),
      photo("ex-f", exf, "Building surroundings", "Exterior"),
    ],
  },
  {
    id: "pool",
    name: "Pool",
    amenities: ["Pool"],
    photos: [
      photo("po-a", poa, "Shared outdoor swimming pool", "Pool"),
      photo("po-b", pob, "Pool deck with sun loungers", "Pool"),
      photo("po-c", poc, "Poolside view", "Pool"),
    ],
  },
  {
    id: "additional-photos",
    name: "Additional photos",
    amenities: [],
    photos: [
      photo("ad-a", ad1, "Additional interior photo", "Additional photos"),
      photo("ad-b", ad2, "Additional interior photo", "Additional photos"),
      photo("ad-c", ad3, "Additional interior photo", "Additional photos"),
      photo("ad-d", ad4, "Additional interior photo", "Additional photos"),
      photo("ad-e", ad5, "Additional interior photo", "Additional photos"),
      photo("ad-f", ad6, "Additional interior photo", "Additional photos"),
      photo("ad-g", ad7, "Additional interior photo", "Additional photos"),
      photo("ad-h", ad8, "Additional interior photo", "Additional photos"),
      photo("ad-i", ad9, "Additional interior photo", "Additional photos"),
      photo("ad-j", ad10, "Additional interior photo", "Additional photos"),
    ],
  },
];

export const allPhotos: Photo[] = photoCategories.flatMap((c) => c.photos);

export const heroPhotos: Photo[] = [
  allPhotos.find((p) => p.id === "lr2-d")!,
  allPhotos.find((p) => p.id === "lr2-a")!,
  allPhotos.find((p) => p.id === "lr2-b")!,
  allPhotos.find((p) => p.id === "bd-a")!,
  allPhotos.find((p) => p.id === "ex-e")!,
];

export const listing = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  subtitle: "Entire serviced apartment in Candolim, India",
  specs: ["3 guests", "1 bedroom", "1 bed", "1 bathroom"],
  rating: 4.95,
  reviewCount: 19,
  priceTotal: "₹28,499",
  nights: 5,
  nightly: "₹5,700",
  cleaningFee: "₹1,200",
  serviceFee: "₹3,819",
  pricing: {
    nightlyRate: 4700,
    cleaningFee: 1200,
    serviceFeeRate: 0.1626,
    minNights: 1,
    maxGuests: 3,
  },
  host: {
    name: "Mirashya Homes",
    role: "Superhost",
    hostingYears: 2,
    initial: "M",
  },
  highlights: [
    {
      icon: "outdoor" as const,
      title: "Outdoor entertainment",
      description: "The pool and alfresco dining are great for summer trips.",
    },
    {
      icon: "cool" as const,
      title: "Designed for staying cool",
      description: "Beat the heat with the A/C and ceiling fan.",
    },
    {
      icon: "selfCheckin" as const,
      title: "Self check-in",
      description: "You can check in with the building staff.",
    },
  ],
  description:
    "🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴",
  translatedNote: "Some info has been automatically translated.",
  amenities: [
    { icon: "utensils" as const, label: "Kitchen" },
    { icon: "wifi" as const, label: "Wifi" },
    { icon: "laptop" as const, label: "Dedicated workspace" },
    { icon: "car" as const, label: "Free parking on premises" },
    { icon: "waves" as const, label: "Pool" },
    { icon: "bath" as const, label: "Hot tub" },
    { icon: "paw" as const, label: "Pets allowed" },
    { icon: "video" as const, label: "Exterior security cameras on property" },
    { icon: "alarmOff" as const, label: "Carbon monoxide alarm", unavailable: true },
    { icon: "alarmOff" as const, label: "Smoke alarm", unavailable: true },
  ],
  amenitiesModal: [
    {
      category: "Bathroom",
      items: ["Hairdryer", "Cleaning products", "Shampoo", "Hot water", "Shower gel"],
    },
    { category: "Bedroom and laundry", items: ["Washing machine", "Hangers", "Bed linen"] },
    {
      category: "Kitchen and dining",
      items: [
        "Kitchen",
        "Fridge",
        "Freezer",
        "Microwave",
        "Cooking basics",
        "Crockery and cutlery",
        "Kettle",
        "Coffee",
        "Wine glasses",
      ],
    },
    { category: "Heating and cooling", items: ["Air conditioning", "Ceiling fan"] },
    {
      category: "Home safety",
      items: ["Exterior security cameras on property", "Carbon monoxide alarm", "Smoke alarm"],
      unavailable: ["Carbon monoxide alarm", "Smoke alarm"],
    },
    { category: "Internet and office", items: ["Wifi", "Dedicated workspace"] },
    {
      category: "Parking and facilities",
      items: ["Free parking on premises", "Pool", "Hot tub", "Gym"],
    },
    {
      category: "Services",
      items: [
        "Pets allowed",
        "Cleaning available during stay",
        "Long-term stays allowed",
        "Self check-in",
      ],
    },
    { category: "Location features", items: ["Private entrance"] },
  ],
  overallRatingDistribution: [
    { stars: 5, pct: 92 },
    { stars: 4, pct: 8 },
    { stars: 3, pct: 0 },
    { stars: 2, pct: 0 },
    { stars: 1, pct: 0 },
  ],
  ratingBreakdown: [
    { icon: "cleanliness" as const, label: "Cleanliness", value: 5.0 },
    { icon: "accuracy" as const, label: "Accuracy", value: 5.0 },
    { icon: "checkin" as const, label: "Check-in", value: 5.0 },
    { icon: "communication" as const, label: "Communication", value: 5.0 },
    { icon: "location" as const, label: "Location", value: 4.8 },
    { icon: "value" as const, label: "Value", value: 4.8 },
  ],
  reviews: [
    {
      id: "r1",
      name: "Amit",
      joinedOn: "2 months on Airbnb",
      rating: 5,
      date: "1 week ago",
      body: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
    },
    {
      id: "r2",
      name: "Aheesh",
      joinedOn: "3 years on Airbnb",
      rating: 5,
      date: "2 weeks ago",
      avatar: avatarRev1,
      body: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    },
    {
      id: "r3",
      name: "Samiksha",
      joinedOn: "8 months on Airbnb",
      rating: 5,
      date: "May 2026",
      avatar: avatarRev2,
      body: "the host nitish was really great help",
    },
    {
      id: "r4",
      name: "Vedant",
      joinedOn: "4 years on Airbnb",
      rating: 5,
      date: "May 2026",
      body: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine.\n\nThe highlight of our stay was definitely the jacuzzi. It was clean, well-kept, and the perfect place to relax after a day of exploring Goa. It added a luxurious touch to our vacation and made our experience even more memorable.\n\nThe property was exactly as described, well-equipped, and offered a peaceful atmosphere. We would highly recommend this place to anyone looking for a comfortable, clean, and relaxing stay in Goa. Looking forward to visiting again!",
    },
    {
      id: "r5",
      name: "Vaibhav S",
      joinedOn: "3 years on Airbnb",
      rating: 5,
      date: "May 2026",
      avatar: avatarRev3,
      body: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
    },
    {
      id: "r6",
      name: "Mohd",
      joinedOn: "5 years on Airbnb",
      rating: 5,
      date: "May 2026",
      avatar: avatarRev4,
      body: "Great place. Exactly as described in the listing.",
    },
  ],
  location: {
    name: "Candolim, Goa, India",
    neighbourhoodHighlights:
      "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafes, and popular attractions. Candolim Beach is a five-minute walk away, with Calangute and Baga just a short scooter ride further north. The lane is lined with cafés, boutique stores, and casual seafood spots, and the area stays walkable while feeling calmer than the busier stretches of North Goa nightlife.",
    exactLocationNote: "Exact location will be provided after booking.",
  },
  sleepingArrangements: [
    {
      room: "Bedroom",
      detail: "1 double bed",
      photo: heroBedroom,
      alt: "Bedroom with double bed and wooden wardrobe",
    },
    {
      room: "Living room",
      detail: "1 sofa",
      photo: sleepLiving,
      alt: "Living room with tan leather sofa and dining table",
    },
  ],
  stayDates: {
    checkIn: "18 Oct 2026",
    checkOut: "23 Oct 2026",
    checkInISO: "2026-10-18",
    checkOutISO: "2026-10-23",
    location: "Candolim",
  },
  ratingTags: [
    { icon: "bed" as const, label: "Comfort", count: 6 },
    { icon: "check" as const, label: "Accuracy", count: 5 },
    { icon: "bath" as const, label: "Hot tub", count: 5 },
    { icon: "shirt" as const, label: "Condition", count: 4 },
    { icon: "briefcase" as const, label: "Hospitality", count: 8 },
    { icon: "book" as const, label: "Cleanliness", count: 4 },
    { icon: "image" as const, label: "Amenities", count: 2 },
    { icon: "palette" as const, label: "Decor", count: 2 },
    { icon: "sofa" as const, label: "Indoor spaces", count: 2 },
    { icon: "location" as const, label: "Location", count: 2 },
  ],
  hostDetail: {
    companyName: "Mirashya Homes",
    avatar: avatarHost,
    reviewCount: 1463,
    rating: 4.68,
    hostingYears: 2,
    bornDecade: "80s",
    school: "NICMAR GOA",
    responseRate: "100%",
    responseTime: "within an hour",
    coHosts: [
      { name: "Sharath", avatar: avatarCo1 },
      { name: "Aman Dev Pahwa", avatar: avatarCo2 },
      { name: "Maria Karen Priyanka", avatar: avatarCo3 },
      { name: "Simran", avatar: avatarRev5 },
      { name: "Pallavi", avatar: avatarRev1 },
      { name: "Sanyukta", avatar: avatarRev2 },
      { name: "Shruti" },
      { name: "Amisha" },
    ],
  },
  nearbyStays: [
    {
      title: "Beautiful Studio with a view to die for",
      price: "₹23,600",
      rating: 4.91,
      photo: nearbyS1,
    },
    { title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: 4.95, photo: nearbyS2 },
    {
      title: "Greentique Luxury Flat with plunge pool, Calangute",
      price: "₹44,506",
      rating: 4.94,
      photo: nearbyS3,
    },
    {
      title: "The Tropical Studio | 5 mins to Beach",
      price: "₹22,824",
      rating: 4.96,
      photo: nearbyS4,
    },
    {
      title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
      price: "₹39,942",
      rating: 4.95,
      photo: nearbyS5,
    },
    {
      title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool",
      price: "₹45,648",
      rating: 5.0,
      photo: nearbyS6,
    },
    {
      title: "Luxury Apt | Private Pool | 6 Mins from Beach",
      price: "₹48,786",
      rating: 4.93,
      photo: nearbyS2,
    },
    {
      title: "Serendipity Cottage - Calm Stay in Calangute-Baga.",
      price: "₹22,824",
      rating: 4.92,
      photo: nearbyS4,
    },
  ],
};
