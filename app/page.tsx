"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { validatePassword, saveTrackToStorage, getTrackFromStorage } from "@/lib/utils";
import { Track } from "@/lib/types";
import Container from "@/components/Container";
import StepIndicator from "@/components/StepIndicator";

export default function Home() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Check if track already exists and redirect
  useEffect(() => {
    const existingTrack = getTrackFromStorage();
    if (existingTrack) {
      router.push("/info");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Small delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 300));

    const track = validatePassword(password);

    if (!track) {
      setError("Invalid entry, please check the message for the password");
      setIsLoading(false);
      return;
    }

    // Save track to session storage
    saveTrackToStorage(track);

    // Navigate to info page
    router.push("/info");
  };

  return (
    <Container>
      <div className="w-full max-w-md mx-auto text-center">
        <StepIndicator currentStep={1} />

        <h1 className="text-3xl md:text-4xl font-light text-gray-800 mb-6 leading-tight">
          You're warmly invited to the wedding of
          <br />
          <span className="font-medium">Sathya Narayanan</span> and{" "}
          <span className="font-medium">Ashley Toh</span>
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              type="text"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:border-transparent text-center text-lg"
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? "password-error" : undefined}
              autoComplete="off"
              disabled={isLoading}
            />
            {error && (
              <p id="password-error" className="mt-2 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}
          </div>

          <p className="text-sm text-gray-600 mt-2">
            Please see the accompanying message for the password
          </p>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#8B7355] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#6B5A44] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Checking..." : "Continue"}
          </button>
        </form>
      </div>
    </Container>
  );
}