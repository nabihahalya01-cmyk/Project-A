"use client";

import { useValidate } from "@/src/hooks/useValidate";

export default function ValidatePage() {
  useValidate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-stone-50">
      <div className="w-10 h-10 border-4 border-stone-200 border-t-pink-600 rounded-full animate-spin"></div>
    </div>
  );
}
