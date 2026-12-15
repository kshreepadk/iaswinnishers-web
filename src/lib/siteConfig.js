// Single source for the institution's name, address and phone (NAP).
// Keep this exactly consistent everywhere and with your Google Business Profile,
// because matching details are what local search rewards.

export const ADDRESS = {
  line1: "#1218, First Floor, OJPlex Complex",
  line2: "Chandra Layout",
  streetAddress: "#1218, First Floor, OJPlex Complex, Chandra Layout",
  locality: "Bengaluru",
  region: "Karnataka",
  postalCode: "560040",
  country: "IN",
};

export const ADDRESS_ONE_LINE = `${ADDRESS.streetAddress}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`;

// Paste your Google Maps share link and opening hours here when you have them.
// MAPS_URL feeds the "Get directions" link and the hasMap structured data.
// OPENING_HOURS: e.g. [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "09:00", closes: "18:00" }]
export const MAPS_URL = "";
export const OPENING_HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
];

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_ONE_LINE)}&output=embed`;
export const MAPS_DIRECTIONS_URL =
  MAPS_URL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_ONE_LINE)}`;
