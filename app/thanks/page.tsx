"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RSVPData, Track } from "@/lib/types";
import { EVENT_DETAILS } from "@/lib/config";
import Container from "@/components/Container";

export default function ThanksPage() {
  const [rsvpData, setRsvpData] = useState<RSVPData | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Retrieve RSVP data from session storage
    try {
      const stored = sessionStorage.getItem("rsvp_data");
      if (stored) {
        setRsvpData(JSON.parse(stored));
      } else {
        // If no data, redirect to home
        router.push("/");
      }
    } catch (error) {
      console.error("Error reading RSVP data:", error);
      router.push("/");
    }
  }, [router]);

  const generateCalendarLink = (eventType: "wedding" | "dinner") => {
    const event = EVENT_DETAILS[eventType];
    const startDate = eventType === "wedding" ? "20260808T110000" : "20260809T180000";
    const endDate = eventType === "wedding" ? "20260808T140000" : "20260809T230000";
    
    const title = encodeURIComponent(`${event.title} - Sathya Narayanan & Ashley Toh`);
    const details = encodeURIComponent(`${event.venueName}\n${event.address}`);
    const location = encodeURIComponent(event.address);
    
    // Google Calendar URL format
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}&sf=true&output=xml`;
  };

  if (!rsvpData) {
    return (
      <Container>
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  const weddingDetails = EVENT_DETAILS.wedding;
  const dinnerDetails = EVENT_DETAILS.dinner;

  return (
    <Container>
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8 text-center space-y-6">
          <div className="text-6xl mb-4">✓</div>
          
          <h1 className="text-3xl md:text-4xl font-light text-gray-800">
            Thank You, {rsvpData.name}!
          </h1>
          
          <p className="text-lg text-gray-600">
            Your RSVP has been received successfully.
          </p>

          <div className="border-t border-gray-200 pt-6 mt-6 text-left">
            <h2 className="text-xl font-medium text-gray-800 mb-4 text-center">
              Your RSVP Summary
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium text-gray-800">{rsvpData.name}</span>
              </div>

              {rsvpData.track === "WEDDING_AND_DINNER" && (
                <div className="flex justify-between items-start">
                  <span className="text-gray-600">Wedding Attendance:</span>
                  <span className="font-medium text-gray-800 capitalize">
                    {rsvpData.weddingAttendance === "yes" ? "Yes" : "No"}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-start">
                <span className="text-gray-600">Dinner Attendance:</span>
                <span className="font-medium text-gray-800 capitalize">
                  {rsvpData.dinnerAttendance === "yes" ? "Yes" : "No"}
                </span>
              </div>

              {rsvpData.dinnerAttendance === "yes" && rsvpData.dinnerPax && (
                <div className="flex justify-between items-start">
                  <span className="text-gray-600">Number of Attendees:</span>
                  <span className="font-medium text-gray-800">{rsvpData.dinnerPax}</span>
                </div>
              )}

              {rsvpData.notes && (
                <div className="flex flex-col">
                  <span className="text-gray-600 mb-1">Notes:</span>
                  <span className="font-medium text-gray-800">{rsvpData.notes}</span>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-medium text-gray-800 mb-4">
              Add to Calendar
            </h2>
            
            <div className="space-y-3">
              {rsvpData.track === "WEDDING_AND_DINNER" && 
               rsvpData.weddingAttendance === "yes" && (
                <a
                  href={generateCalendarLink("wedding")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#8B7355] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#6B5A44] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:ring-offset-2"
                >
                  Add Wedding to Calendar
                </a>
              )}
              
              {rsvpData.dinnerAttendance === "yes" && (
                <a
                  href={generateCalendarLink("dinner")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#8B7355] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#6B5A44] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:ring-offset-2"
                >
                  Add Dinner to Calendar
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}