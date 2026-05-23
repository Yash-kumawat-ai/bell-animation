"use client"

import { motion } from "framer-motion"

export function FloatingDiyas() {
  return (
    <div className="flex justify-center gap-12 items-end">
      {/* Left diya */}
      <motion.div
        className="relative"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="/images/diya.png"
          alt="Diya lamp"
          className="w-16 h-12 object-contain"
          draggable={false}
        />
        {/* Flame glow */}
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,200,50,0.8) 0%, rgba(255,165,0,0.3) 50%, transparent 100%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Right diya */}
      <motion.div
        className="relative"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <img
          src="/images/diya.png"
          alt="Diya lamp"
          className="w-16 h-12 object-contain"
          draggable={false}
        />
        {/* Flame glow */}
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,200,50,0.8) 0%, rgba(255,165,0,0.3) 50%, transparent 100%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        />
      </motion.div>
    </div>
  )
}
