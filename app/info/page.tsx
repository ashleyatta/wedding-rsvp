"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTrackFromStorage, clearTrackFromStorage } from "@/lib/utils";
import { Track } from "@/lib/types";
import { EVENT_DETAILS } from "@/lib/config";
import Container from "@/components/Container";
import StepIndicator from "@/components/StepIndicator";
import ChangePasswordLink from "@/components/ChangePasswordLink";

export default function InfoPage() {
  const [track, setTrack] = useState<Track | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedTrack = getTrackFromStorage();
    if (!storedTrack) {
      router.push("/");
      return;
    }
    setTrack(storedTrack);
  }, [router]);

  const handleProceed = () => {
    router.push("/rsvp");
  };

  if (!track) {
    return (
      <Container>
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  const dinnerDetails = EVENT_DETAILS.dinner;
  const weddingDetails = EVENT_DETAILS.wedding;

  return (
    <Container>
      <div className="w-full max-w-2xl mx-auto">
        <StepIndicator currentStep={2} />

        <div className="text-center mb-6">
          <ChangePasswordLink />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8 space-y-8">
          <h1 className="text-3xl md:text-4xl font-light text-gray-800 text-center mb-2">
            The wedding of{" "}
            <span className="font-medium">Sathya Narayanan</span> &{" "}
            <span className="font-medium">Ashley Toh</span>
          </h1>

          {track === "DINNER_ONLY" ? (
            <div className="space-y-6">
              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-2xl font-medium text-gray-800 mb-4">
                  {dinnerDetails.title}
                </h2>
                <div className="space-y-3 text-gray-700">
                  <p className="text-lg">{dinnerDetails.date}</p>
                  <p className="text-lg">{dinnerDetails.time}</p>
                  <p className="text-lg font-medium mt-4">{dinnerDetails.venueName}</p>
                  <p className="text-base">{dinnerDetails.address}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-2xl font-medium text-gray-800 mb-4">
                  {weddingDetails.title}
                </h2>
                <div className="space-y-3 text-gray-700">
                  <p className="text-lg">{weddingDetails.date}</p>
                  <p className="text-lg">{weddingDetails.time}</p>
                  <p className="text-lg font-medium mt-4">{weddingDetails.venueName}</p>
                  <p className="text-base">{weddingDetails.address}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-2xl font-medium text-gray-800 mb-4">
                  {dinnerDetails.title}
                </h2>
                <div className="space-y-3 text-gray-700">
                  <p className="text-lg">{dinnerDetails.date}</p>
                  <p className="text-lg">{dinnerDetails.time}</p>
                  <p className="text-lg font-medium mt-4">{dinnerDetails.venueName}</p>
                  <p className="text-base">{dinnerDetails.address}</p>
                </div>
              </div>
            </div>
          )}

          <div className="pt-6">
            <button
              onClick={handleProceed}
              className="w-full bg-[#8B7355] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#6B5A44] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:ring-offset-2"
            >
              Proceed to RSVP
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
}