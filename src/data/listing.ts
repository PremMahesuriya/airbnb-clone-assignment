import livingRoom1 from "@/assets/living-room-1.jpg";
import livingRoom2 from "@/assets/living-room-2.jpg";
import livingRoom3 from "@/assets/living-room-3.jpg";
import kitchen from "@/assets/kitchen.jpg";
import bedroom from "@/assets/bedroom.jpg";
import bathroom from "@/assets/bathroom.jpg";
import jacuzzi from "@/assets/jacuzzi.jpg";
import gym from "@/assets/gym.jpg";
import exterior from "@/assets/exterior.jpg";
import pool from "@/assets/pool.jpg";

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
      photo("lr1-a", livingRoom1, "Living room with tan leather sofa and dining table", "Living room 1"),
      photo("lr1-b", livingRoom3, "Living area with wall-mounted TV and wooden console", "Living room 1"),
      photo("lr1-c", livingRoom2, "Balcony lounge with rattan armchairs", "Living room 1"),
    ],
  },
  {
    id: "living-room-2",
    name: "Living room 2",
    amenities: ["Outdoor seating", "Mood lighting", "Balcony"],
    photos: [
      photo("lr2-a", livingRoom2, "Balcony seating area lit by warm wall lights", "Living room 2"),
      photo("lr2-b", livingRoom1, "Open plan living and dining area", "Living room 2"),
    ],
  },
  {
    id: "full-kitchen",
    name: "Full kitchen",
    amenities: ["Refrigerator", "Microwave", "Cooking basics", "Kettle"],
    photos: [
      photo("kt-a", kitchen, "Compact kitchen with dark wood cabinets", "Full kitchen"),
      photo("kt-b", livingRoom1, "Kitchen open to the dining space", "Full kitchen"),
    ],
  },
  {
    id: "bedroom",
    name: "Bedroom",
    amenities: ["1 queen bed", "Wardrobe", "Air conditioning", "Blackout curtains"],
    photos: [
      photo("bd-a", bedroom, "Bedroom with queen bed and wooden wardrobe", "Bedroom"),
      photo("bd-b", bedroom, "Bedroom window with sheer curtains", "Bedroom"),
    ],
  },
  {
    id: "full-bathroom",
    name: "Full bathroom",
    amenities: ["Hot water", "Shower", "Shampoo", "Towels"],
    photos: [
      photo("ba-a", bathroom, "Grey microcement bathroom with round mirror", "Full bathroom"),
      photo("ba-b", jacuzzi, "Jacuzzi tub by the window", "Full bathroom"),
    ],
  },
  {
    id: "gym",
    name: "Gym",
    amenities: ["Treadmill", "Free weights", "Exercise bike"],
    photos: [photo("gy-a", gym, "Shared gym with treadmill and dumbbells", "Gym")],
  },
  {
    id: "exterior",
    name: "Exterior",
    amenities: ["Free parking", "Elevator", "Security"],
    photos: [photo("ex-a", exterior, "Aerial view of the apartment building", "Exterior")],
  },
  {
    id: "pool",
    name: "Pool",
    amenities: ["Shared outdoor pool", "Sun loungers"],
    photos: [photo("po-a", pool, "Shared outdoor swimming pool", "Pool")],
  },
  {
    id: "additional-photos",
    name: "Additional photos",
    amenities: [],
    photos: [
      photo("ad-a", livingRoom2, "Evening view of the balcony lounge", "Additional photos"),
      photo("ad-b", jacuzzi, "Private jacuzzi with mood lighting", "Additional photos"),
      photo("ad-c", exterior, "Building surrounded by palm trees", "Additional photos"),
    ],
  },
];

export const allPhotos: Photo[] = photoCategories.flatMap((c) => c.photos);

export const heroPhotos: Photo[] = [
  allPhotos.find((p) => p.id === "lr2-a")!,
  allPhotos.find((p) => p.id === "lr1-a")!,
  allPhotos.find((p) => p.id === "ba-b")!,
  allPhotos.find((p) => p.id === "bd-a")!,
  allPhotos.find((p) => p.id === "ex-a")!,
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
  host: {
    name: "Mirashya",
    role: "Superhost",
    hostingYears: 4,
    initial: "M",
  },
  highlights: [
    {
      icon: "home" as const,
      title: "Entire home",
      description: "You'll have the apartment to yourself.",
    },
    {
      icon: "sparkles" as const,
      title: "Enhanced Clean",
      description: "This host committed to Airbnb's 5-step enhanced cleaning process.",
    },
    {
      icon: "calendar" as const,
      title: "Free cancellation for 48 hours",
      description: "Get a full refund if you change your mind.",
    },
  ],
  description:
    "Unwind in a bright one-bedroom apartment a few minutes from Candolim beach. The living room opens onto a lantern-lit balcony with a private jacuzzi, and the bedroom is air-conditioned with blackout curtains for slow mornings. The kitchen is stocked for simple meals, and the building has a pool, gym and free parking.",
  amenities: [
    { icon: "wifi" as const, label: "Fast wifi – 108 Mbps" },
    { icon: "waves" as const, label: "Private jacuzzi" },
    { icon: "car" as const, label: "Free parking on premises" },
    { icon: "tv" as const, label: "55\" HDTV with Netflix" },
    { icon: "wind" as const, label: "Air conditioning" },
    { icon: "utensils" as const, label: "Kitchen" },
    { icon: "dumbbell" as const, label: "Shared gym" },
    { icon: "shirt" as const, label: "Washing machine" },
    { icon: "shield" as const, label: "Smoke alarm" },
    { icon: "sun" as const, label: "Shared outdoor pool" },
  ],
  ratingBreakdown: [
    { label: "Cleanliness", value: 5.0 },
    { label: "Accuracy", value: 4.9 },
    { label: "Check-in", value: 5.0 },
    { label: "Communication", value: 5.0 },
    { label: "Location", value: 4.8 },
    { label: "Value", value: 4.9 },
  ],
  reviews: [
    {
      id: "r1",
      name: "Aditi",
      location: "Mumbai, India",
      date: "August 2026",
      body: "The balcony jacuzzi at night was the highlight of our trip. Spotless apartment, and the host answered every message within minutes.",
    },
    {
      id: "r2",
      name: "Daniel",
      location: "Lisbon, Portugal",
      date: "July 2026",
      body: "Great base for North Goa. Ten minutes to Candolim beach, quiet building, strong wifi so I could work in the mornings.",
    },
    {
      id: "r3",
      name: "Neha",
      location: "Bengaluru, India",
      date: "July 2026",
      body: "Exactly as pictured. The bedroom AC and blackout curtains made a real difference, and the pool was never crowded.",
    },
    {
      id: "r4",
      name: "Marcus",
      location: "Berlin, Germany",
      date: "June 2026",
      body: "Check-in was seamless and the kitchen had everything we needed. Would happily book again on our next trip.",
    },
  ],
  location: {
    name: "Candolim, Goa, India",
    blurb:
      "A quiet residential lane five minutes from Candolim beach, with cafés, scooter rentals and a supermarket within walking distance.",
  },
  sleepingArrangements: [
    { icon: "bed" as const, room: "Bedroom", detail: "1 double bed" },
    { icon: "sofa" as const, room: "Living room", detail: "1 sofa" },
  ],
  stayDates: {
    checkIn: "18 Oct 2026",
    checkOut: "23 Oct 2026",
    checkInISO: "2026-10-18",
    checkOutISO: "2026-10-23",
    location: "Candolim",
  },
  ratingTags: [
    { label: "Comfort", count: 6 },
    { label: "Accuracy", count: 5 },
    { label: "Hot tub", count: 5 },
    { label: "Condition", count: 4 },
    { label: "Hospitality", count: 8 },
    { label: "Cleanliness", count: 4 },
    { label: "Amenities", count: 2 },
  ],
  hostDetail: {
    companyName: "Mirashya Homes",
    reviewCount: 1463,
    rating: 4.68,
    hostingYears: 2,
    bornDecade: "80s",
    school: "NICMAR GOA",
    responseRate: "100%",
    responseTime: "within an hour",
    coHosts: ["Sharath", "Aman Dev Pahwa", "Maria Karen Priyanka", "Simran", "Pallavi", "Sanyukta", "Shruti", "Amisha"],
  },
  nearbyStays: [
    { title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: 4.91 },
    { title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: 4.95 },
    { title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: 4.94 },
    { title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: 4.96 },
    { title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: 4.95 },
  ],
};
