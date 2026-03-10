import { EventDetailsConfig } from "./types";

// Password configuration - change passwords here
export const PASSWORDS = {
  DINNER_ONLY: "dinner",
  WEDDING_AND_DINNER: "wedding",
} as const;

// Event details configuration - edit these easily
export const EVENT_DETAILS: EventDetailsConfig = {
  wedding: {
    title: "Holy Matrimony",
    date: "Saturday 8 Aug 2026",
    time: "11am - 2pm",
    venueName: "Church of the Holy Spirit",
    address: "248 Upper Thomson Road, Singapore 574371",
    mapLink: "https://maps.google.com/?q=248+Upper+Thomson+Road+Singapore+574371",
  },
  dinner: {
    title: "Dinner Reception",
    date: "Sunday 9 Aug 2026",
    time: "6pm - late",
    venueName: "Singapore Island Country Club (Island Location)",
    address: "180 Island Club Rd, Singapore 578744",
    mapLink: "https://maps.google.com/?q=180+Island+Club+Rd+Singapore+578744",
  },
};

// Session storage key
export const STORAGE_KEY = "wedding_track";