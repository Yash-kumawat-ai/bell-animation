"use client"

import { motion } from "framer-motion"
import { TempleDoors } from "@/components/temple-doors"
import { WorshipThali } from "@/components/worship-thali"

export default function Page() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center overflow-hidden relative select-none"
      style={{
        background: "radial-gradient(ellipse at center top, #2d1810 0%, #1a0f08 40%, #0d0704 70%, #000000 100%)",
      }}
    >
      {/* Temple Doors */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-sm px-4 mb-24"
      >
        <TempleDoors />
      </motion.div>

      {/* Footer with Worship Thali */}
      <motion.footer
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-center items-end pb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {/* Gradient background for footer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.6) 50%, transparent)",
          }}
        />
        
        {/* Thali */}
        <div className="relative z-10">
          <WorshipThali />
        </div>
      </motion.footer>
    </main>
  )
}
