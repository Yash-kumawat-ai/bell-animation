"use client"

import { motion } from "framer-motion"
import { TempleDoors } from "@/components/temple-doors"
import { FloatingDiyas } from "@/components/floating-diyas"
import { AmbientParticles } from "@/components/ambient-particles"
import { SideBells } from "@/components/side-bells"
import { WorshipThali } from "@/components/worship-thali"

export default function Page() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center overflow-hidden relative select-none"
      style={{
        background: "radial-gradient(ellipse at center top, #2d1810 0%, #1a0f08 40%, #0d0704 70%, #000000 100%)",
      }}
    >
      {/* Ambient light particles */}
      <AmbientParticles />

      {/* Side Bells */}
      <SideBells />

      {/* Om symbol */}
      <motion.div
        className="mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.p
          className="text-5xl font-serif"
          style={{
            color: "#daa520",
            textShadow: "0 0 30px rgba(218,165,32,0.5), 0 0 60px rgba(218,165,32,0.2)",
          }}
          animate={{
            textShadow: [
              "0 0 30px rgba(218,165,32,0.5), 0 0 60px rgba(218,165,32,0.2)",
              "0 0 40px rgba(218,165,32,0.7), 0 0 80px rgba(218,165,32,0.3)",
              "0 0 30px rgba(218,165,32,0.5), 0 0 60px rgba(218,165,32,0.2)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {"ॐ"}
        </motion.p>
      </motion.div>

      {/* Decorative divider */}
      <motion.div
        className="my-4 flex items-center gap-3"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #daa520)" }} />
        <div className="w-2 h-2 rotate-45" style={{ background: "#daa520" }} />
        <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #daa520)" }} />
      </motion.div>

      {/* Temple Doors with Gods */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="w-full max-w-lg px-4"
      >
        <TempleDoors />
      </motion.div>

      {/* Floating Diyas */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <FloatingDiyas />
      </motion.div>

      {/* Flower petals */}
      <motion.div
        className="mt-2 flex gap-3 mb-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        {["#ff6b6b", "#ffd700", "#ff8c42", "#ff6b6b", "#ffd700", "#ff8c42", "#ff6b6b"].map((color, i) => (
          <motion.div
            key={`petal-${i}`}
            className="w-2 h-2 rounded-full"
            style={{ background: color }}
            animate={{
              y: [0, -3, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Footer with Worship Thali */}
      <motion.footer
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-center items-end pb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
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
