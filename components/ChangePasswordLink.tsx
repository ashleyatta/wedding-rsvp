"use client";

import { clearTrackFromStorage } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function ChangePasswordLink() {
  const router = useRouter();

  const handleChangePassword = () => {
    clearTrackFromStorage();
    router.push("/");
  };

  return (
    <button
      onClick={handleChangePassword}
      className="text-sm text-[#8B7355] hover:text-[#6B5A44] underline transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:ring-offset-2 rounded"
    >
      Change password
    </button>
  );
}