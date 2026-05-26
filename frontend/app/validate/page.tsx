"use client";
import { useValidate } from "@/src/services/useValidate";

export default function ValidatePage() {
  const data = useValidate(); // Gunakan custom hook di sini

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="p-8 bg-white border border-gray-200 rounded-xl shadow-sm text-center">
        <h1 className="text-xl font-semibold text-gray-800">
          {data.message}
        </h1>
      </div>
    </div>
  );
}