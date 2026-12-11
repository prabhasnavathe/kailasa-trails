export interface KailasaEvent {
  id: string;
  title: string;
  subtitle: string;
  collaboration: string;
  tagline: string;
  dateDisplay: string;
  isoDate: string;
  timeDisplay: string;
  venueName: string;
  venueAddress: string;
  city: string;
  price: number;
  currency: string;
  priceNote: string;
  razorpayUrl: string;
  posterImage: string;
  qrImage: string;
  foodIncluded: string[];
  highlights: string[];
  passDeliveryNote: string;
  status: "live" | "upcoming" | "sold-out";
}

export const events: KailasaEvent[] = [
  {
    id: "campfire-nights-nizamabad-dec-2026",
    title: "Campfire Nights",
    subtitle: 'An Evening of "Fire, Music, Food & Good Vibes"',
    collaboration: "@kailasa.trails × Manna's Kitchen",
    tagline: "Campfire | Cozy Vibes | Jamming | Grill Making",
    dateDisplay: "13th December 2026 (Sunday)",
    isoDate: "2026-12-13",
    timeDisplay: "5:30 PM – 8:00 PM",
    venueName: "Manna's Kitchen",
    venueAddress: "Route 63, Drive In, Maruti Nagar, Nizamabad, Telangana – 503002",
    city: "Nizamabad, Telangana",
    price: 149,
    currency: "INR",
    priceNote: "Entry Pass · Food Included",
    razorpayUrl: "https://rzp.io/rzp/OwALcsIk",
    posterImage: "/manus-storage/campfire-nights-poster.jpg",
    qrImage: "/manus-storage/campfire-nights-qr.png",
    foodIncluded: ["Chicken Kebab (Non-Veg)", "Paneer Grill (Veg)"],
    highlights: [
      "Cozy open-air Campfire Setup under evening lights",
      "Live Acoustic Music & Open Group Jamming Session",
      "Make Your Own Grill Kebabs experience (Food Included)",
      "Meet fellow trekkers & adventure lovers in Nizamabad",
    ],
    passDeliveryNote:
      "All Passes Sold Out: Thank you for the overwhelming response! Bookings for Campfire Nights (13 Dec 2026) are officially closed. Confirmed pass holders should present their Razorpay PDF Entry Pass at the Manna's Kitchen entry gate.",
    status: "sold-out",
  },
];
