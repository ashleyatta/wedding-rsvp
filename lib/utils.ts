import { Track } from "./types";
import { PASSWORDS, STORAGE_KEY } from "./config";

/**
 * Validates password and returns corresponding track
 */
export function validatePassword(password: string): Track | null {
  const normalized = password.toLowerCase().trim();
  
  if (normalized === PASSWORDS.DINNER_ONLY.toLowerCase()) {
    return "DINNER_ONLY";
  }
  
  if (normalized === PASSWORDS.WEDDING_AND_DINNER.toLowerCase()) {
    return "WEDDING_AND_DINNER";
  }
  
  return null;
}

/**
 * Gets track from session storage
 */
export function getTrackFromStorage(): Track | null {
  if (typeof window === "undefined") return null;
  
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored === "DINNER_ONLY" || stored === "WEDDING_AND_DINNER") {
      return stored;
    }
  } catch (error) {
    console.error("Error reading from sessionStorage:", error);
  }
  
  return null;
}

/**
 * Saves track to session storage
 */
export function saveTrackToStorage(track: Track): void {
  if (typeof window === "undefined") return;
  
  try {
    sessionStorage.setItem(STORAGE_KEY, track);
  } catch (error) {
    console.error("Error writing to sessionStorage:", error);
  }
}

/**
 * Clears track from session storage
 */
export function clearTrackFromStorage(): void {
  if (typeof window === "undefined") return;
  
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing sessionStorage:", error);
  }
}