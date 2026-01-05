"use client"

import { Phone } from "lucide-react"
import TrackedLink from "./track"
import { MOBILE_NUM } from "@/lib/env"

export default function FloatingCallButton() {
  return (
    <TrackedLink href={`tel:${MOBILE_NUM}`} className="fixed bottom-6 right-6 z-50 group" aria-label="Call Customer Care">
      <div className="absolute -top-8 right-0 animate-bounce">
        <div className="relative bg-white text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-md whitespace-nowrap">
          Need Help?
          {/* Speech bubble tail */}
          <span className="absolute -bottom-1.5 right-4 w-3 h-3 bg-white rotate-45 shadow-sm" />
        </div>
      </div>

      <div className="relative">
        {/* Pulse animation behind bubble */}
        <span className="absolute inset-0 rounded-[28px] bg-red-500 animate-ping opacity-25" />

        {/* Main speech bubble button */}
        <div className="relative flex items-center gap-2 bg-gradient-to-br from-red-500 via-red-500 to-red-600 pl-4 pr-5 py-3 rounded-[28px] shadow-lg shadow-red-500/40 hover:shadow-xl hover:shadow-red-500/50 hover:scale-105 transition-all duration-300 border border-red-400/30">
          {/* Glossy overlay effect */}
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />

          {/* Phone icon with wiggle animation */}
          <Phone className="w-5 h-5 text-white animate-[wiggle_1s_ease-in-out_infinite] relative z-10" />

          {/* Call Now text */}
          <span className="text-white font-semibold text-sm relative z-10">Call Now</span>

          {/* Speech bubble tail */}
          <span className="absolute -bottom-2 right-6 w-4 h-4 bg-red-600 rotate-45 shadow-lg" />
        </div>
      </div>
    </TrackedLink>
  )
}
