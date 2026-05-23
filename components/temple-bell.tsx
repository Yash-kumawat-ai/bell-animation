"use client"

import { useState, useCallback, useRef } from "react"
import { motion, useAnimation } from "framer-motion"

export function TempleBell() {
  const [isRinging, setIsRinging] = useState(false)
  const controls = useAnimation()
  const audioContextRef = useRef<AudioContext | null>(null)

  const playBellSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }
      const ctx = audioContextRef.current

      // Create a bell-like sound using multiple oscillators
      const now = ctx.currentTime

      // Main bell tone
      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.type = "sine"
      osc1.frequency.setValueAtTime(800, now)
      osc1.frequency.exponentialRampToValueAtTime(600, now + 0.5)
      gain1.gain.setValueAtTime(0.5, now)
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 2.5)
      osc1.connect(gain1)
      gain1.connect(ctx.destination)

      // Harmonic overtone
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = "sine"
      osc2.frequency.setValueAtTime(1600, now)
      osc2.frequency.exponentialRampToValueAtTime(1200, now + 0.3)
      gain2.gain.setValueAtTime(0.25, now)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.5)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)

      // Higher harmonic for shimmer
      const osc3 = ctx.createOscillator()
      const gain3 = ctx.createGain()
      osc3.type = "sine"
      osc3.frequency.setValueAtTime(2400, now)
      gain3.gain.setValueAtTime(0.1, now)
      gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.8)
      osc3.connect(gain3)
      gain3.connect(ctx.destination)

      // Strike sound (metallic hit)
      const osc4 = ctx.createOscillator()
      const gain4 = ctx.createGain()
      osc4.type = "triangle"
      osc4.frequency.setValueAtTime(3000, now)
      osc4.frequency.exponentialRampToValueAtTime(800, now + 0.05)
      gain4.gain.setValueAtTime(0.6, now)
      gain4.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
      osc4.connect(gain4)
      gain4.connect(ctx.destination)

      osc1.start(now)
      osc2.start(now)
      osc3.start(now)
      osc4.start(now)

      osc1.stop(now + 2.5)
      osc2.stop(now + 1.5)
      osc3.stop(now + 0.8)
      osc4.stop(now + 0.15)
    } catch {
      // Web Audio API not supported
    }
  }, [])

  const ringBell = useCallback(async () => {
    if (isRinging) return
    setIsRinging(true)
    playBellSound()

    await controls.start({
      rotate: [0, 15, -12, 10, -8, 6, -4, 2, -1, 0],
      transition: {
        duration: 2,
        ease: "easeOut",
        times: [0, 0.08, 0.16, 0.24, 0.32, 0.44, 0.56, 0.7, 0.85, 1],
      },
    })

    setIsRinging(false)
  }, [isRinging, controls, playBellSound])

  return (
    <div className="flex flex-col items-center">
      {/* Rope/chain attachment point */}
      <div className="w-1 h-6 rounded-full" style={{ background: "linear-gradient(180deg, #b8860b, #daa520)" }} />

      <motion.div
        animate={controls}
        style={{ originX: 0.5, originY: 0 }}
        className="cursor-pointer select-none"
        onClick={ringBell}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="relative">
          <img
            src="/images/temple-bell.png"
            alt="Temple Bell - Tap to ring"
            className="w-32 h-40 object-contain drop-shadow-2xl"
            draggable={false}
          />
          {/* Glow effect on ring */}
          {isRinging && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,215,0,0.4) 0%, transparent 70%)",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0, 1, 0], scale: [0.8, 1.3, 1.5] }}
              transition={{ duration: 2 }}
            />
          )}
        </div>
      </motion.div>

      {/* Instruction text */}
      <motion.p
        className="mt-2 text-xs tracking-widest uppercase"
        style={{ color: "#daa520" }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Tap the bell
      </motion.p>
    </div>
  )
}
