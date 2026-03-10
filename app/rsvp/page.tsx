"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTrackFromStorage } from "@/lib/utils";
import { Track, RSVPData } from "@/lib/types";
import Container from "@/components/Container";
import StepIndicator from "@/components/StepIndicator";
import ChangePasswordLink from "@/components/ChangePasswordLink";

export default function RSVPPage() {
  const [track, setTrack] = useState<Track | null>(null);
  const [formData, setFormData] = useState<RSVPData>({
    name: "",
    weddingAttendance: undefined,
    dinnerAttendance: "yes",
    dinnerPax: undefined,
    notes: "",
    track: "DINNER_ONLY",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedTrack = getTrackFromStorage();
    if (!storedTrack) {
      router.push("/");
      return;
    }
    setTrack(storedTrack);
    setFormData((prev) => ({ ...prev, track: storedTrack }));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name";
    }

    if (track === "WEDDING_AND_DINNER" && !formData.weddingAttendance) {
      newErrors.weddingAttendance = "Please select an option";
    }

    if (!formData.dinnerAttendance) {
      newErrors.dinnerAttendance = "Please select an option";
    }

    if (formData.dinnerAttendance === "yes" && !formData.dinnerPax) {
      newErrors.dinnerPax = "Please enter number of attendees";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit RSVP");
      }

      // Store form data for thanks page
      sessionStorage.setItem("rsvp_data", JSON.stringify(formData));

      router.push("/thanks");
    } catch (error) {
      console.error("Error submitting RSVP:", error);
      setErrors({ submit: "Failed to submit RSVP. Please try again." });
      setIsSubmitting(false);
    }
  };

  if (!track) {
    return (
      <Container>
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="w-full max-w-2xl mx-auto">
        <StepIndicator currentStep={3} />

        <div className="text-center mb-6">
          <ChangePasswordLink />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-light text-gray-800 text-center mb-8">
            RSVP
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Guest Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:border-transparent ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Wedding Attendance (only for WEDDING_AND_DINNER) */}
            {track === "WEDDING_AND_DINNER" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Wedding Attendance <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="weddingAttendance"
                      value="yes"
                      checked={formData.weddingAttendance === "yes"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          weddingAttendance: e.target.value as "yes" | "no",
                        })
                      }
                      className="mr-2 h-4 w-4 text-[#8B7355] focus:ring-[#8B7355]"
                    />
                    <span className="text-gray-700">Yes, I will attend</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="weddingAttendance"
                      value="no"
                      checked={formData.weddingAttendance === "no"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          weddingAttendance: e.target.value as "yes" | "no",
                        })
                      }
                      className="mr-2 h-4 w-4 text-[#8B7355] focus:ring-[#8B7355]"
                    />
                    <span className="text-gray-700">No, I cannot attend</span>
                  </label>
                </div>
                {errors.weddingAttendance && (
                  <p className="mt-1 text-sm text-red-600" role="alert">
                    {errors.weddingAttendance}
                  </p>
                )}
              </div>
            )}

            {/* Dinner Attendance */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Dinner Attendance <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="dinnerAttendance"
                    value="yes"
                    checked={formData.dinnerAttendance === "yes"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dinnerAttendance: e.target.value as "yes" | "no",
                        dinnerPax: e.target.value === "yes" ? formData.dinnerPax : undefined,
                      })
                    }
                    className="mr-2 h-4 w-4 text-[#8B7355] focus:ring-[#8B7355]"
                  />
                  <span className="text-gray-700">Yes, I will attend</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="dinnerAttendance"
                    value="no"
                    checked={formData.dinnerAttendance === "no"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dinnerAttendance: e.target.value as "yes" | "no",
                        dinnerPax: undefined,
                      })
                    }
                    className="mr-2 h-4 w-4 text-[#8B7355] focus:ring-[#8B7355]"
                  />
                  <span className="text-gray-700">No, I cannot attend</span>
                </label>
              </div>
              {errors.dinnerAttendance && (
                <p className="mt-1 text-sm text-red-600" role="alert">
                  {errors.dinnerAttendance}
                </p>
              )}
            </div>

            {/* Dinner Pax (only if attending dinner) */}
            {formData.dinnerAttendance === "yes" && (
              <div>
                <label htmlFor="dinnerPax" className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Attendees <span className="text-red-500">*</span>
                </label>
                <input
                  id="dinnerPax"
                  type="number"
                  min="1"
                  value={formData.dinnerPax || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      dinnerPax: e.target.value ? parseInt(e.target.value, 10) : undefined,
                    })
                  }
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:border-transparent ${
                    errors.dinnerPax ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-invalid={errors.dinnerPax ? "true" : "false"}
                  aria-describedby={errors.dinnerPax ? "dinnerPax-error" : undefined}
                />
                {errors.dinnerPax && (
                  <p id="dinnerPax-error" className="mt-1 text-sm text-red-600" role="alert">
                    {errors.dinnerPax}
                  </p>
                )}
              </div>
            )}

            {/* Notes (Optional) */}
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                Notes (Optional)
              </label>
              <textarea
                id="notes"
                rows={4}
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:border-transparent"
              />
            </div>

            {/* Submit Error */}
            {errors.submit && (
              <p className="text-sm text-red-600" role="alert">
                {errors.submit}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#8B7355] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#6B5A44] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Submitting..." : "Submit RSVP"}
            </button>
          </form>
        </div>
      </div>
    </Container>
  );
}