"use client";

import { Construction } from "lucide-react";

export default function ComingSoon({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-4">
        <Construction size={32} className="text-[#f26b31]" />
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-sm text-gray-500 max-w-xs">
        {description ?? "Yeh section abhi develop ho raha hai. Jaldi available hoga."}
      </p>
      <div className="mt-4 px-4 py-1.5 bg-orange-50 border border-orange-200 rounded-full text-xs text-orange-600 font-medium">
        Coming Soon — Phase 2
      </div>
    </div>
  );
}
