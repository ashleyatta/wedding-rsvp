// Track types for different invitation levels
export type Track = "DINNER_ONLY" | "WEDDING_AND_DINNER";

// Attendance response type
export type AttendanceResponse = "yes" | "no" | "na";

// RSVP form data type
export interface RSVPData {
  name: string;
  weddingAttendance?: AttendanceResponse;
  dinnerAttendance: AttendanceResponse;
  dinnerPax?: number;
  notes?: string;
  track: Track;
}

// Event details configuration
export interface EventDetail {
  title: string;
  date: string;
  time: string;
  venueName: string;
  address: string;
  mapLink?: string;
  notes?: string;
}

export interface EventDetailsConfig {
  wedding: EventDetail;
  dinner: EventDetail;
}