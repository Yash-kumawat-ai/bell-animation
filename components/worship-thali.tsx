"use client"

import { useState, useCallback, useRef } from "react"
import { motion, useAnimation } from "framer-motion"

export function WorshipThali() {
  const [isWorshiping, setIsWorshiping] = useState(false)
  const controls = useAnimation()
  const audioContextRef = useRef<AudioContext | null>(null)

  const playAartiSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }
      const ctx = audioContextRef.current
      const now = ctx.currentTime

      // Bell-like chime sounds for aarti
      for (let i = 0; i < 5; i++) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "sine"
        osc.frequency.setValueAtTime(600 + i * 100, now + i * 0.5)
        gain.gain.setValueAtTime(0.2, now + i * 0.5)
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.5 + 0.4)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + i * 0.5)
        osc.stop(now + i * 0.5 + 0.4)
      }
    } catch {
      // Web Audio API not supported
    }
  }, [])

  const startWorship = useCallback(async () => {
    if (isWorshiping) return
    setIsWorshiping(true)
    playAartiSound()

    // Circular motion animation - like doing aarti
    await controls.start({
      rotate: [0, 360, 720, 1080],
      scale: [1, 1.1, 1.1, 1],
      transition: {
        duration: 3,
        ease: "easeInOut",
        times: [0, 0.33, 0.66, 1],
      },
    })

    setIsWorshiping(false)
  }, [isWorshiping, controls, playAartiSound])

  return (
    <div className="flex flex-col items-center">
      <motion.div
        animate={controls}
        className="cursor-pointer select-none relative"
        onClick={startWorship}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <img
          src="/images/puja-thali.png"
          alt="Puja Thali - Tap to worship"
          className="w-24 h-24 object-contain drop-shadow-2xl"
          draggable={false}
        />
        
        {/* Glow effect when worshiping */}
        {isWorshiping && (
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle, rgba(255,215,0,0.6) 0%, rgba(255,140,0,0.3) 50%, transparent 70%)",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 0.5, repeat: 6 }}
          />
        )}
      </motion.div>

      {/* Instruction text */}
      <motion.p
        className="mt-2 text-xs tracking-widest uppercase"
        style={{ color: "#daa520" }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Tap for Aarti
      </motion.p>
    </div>
  )
}
