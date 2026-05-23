"use client"

import { useState, useCallback, useRef } from "react"
import { motion, useAnimation } from "framer-motion"

interface SideBellProps {
  side: "left" | "right"
}

function SideBell({ side }: SideBellProps) {
  const [isRinging, setIsRinging] = useState(false)
  const controls = useAnimation()
  const audioContextRef = useRef<AudioContext | null>(null)

  const playBellSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }
      const ctx = audioContextRef.current

      const now = ctx.currentTime

      // Main bell tone
      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.type = "sine"
      osc1.frequency.setValueAtTime(800, now)
      osc1.frequency.exponentialRampToValueAtTime(600, now + 0.5)
      gain1.gain.setValueAtTime(0.4, now)
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 2)
      osc1.connect(gain1)
      gain1.connect(ctx.destination)

      // Harmonic overtone
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = "sine"
      osc2.frequency.setValueAtTime(1600, now)
      osc2.frequency.exponentialRampToValueAtTime(1200, now + 0.3)
      gain2.gain.setValueAtTime(0.2, now)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)

      // Strike sound
      const osc3 = ctx.createOscillator()
      const gain3 = ctx.createGain()
      osc3.type = "triangle"
      osc3.frequency.setValueAtTime(2500, now)
      osc3.frequency.exponentialRampToValueAtTime(700, now + 0.05)
      gain3.gain.setValueAtTime(0.5, now)
      gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
      osc3.connect(gain3)
      gain3.connect(ctx.destination)

      osc1.start(now)
      osc2.start(now)
      osc3.start(now)

      osc1.stop(now + 2)
      osc2.stop(now + 1.2)
      osc3.stop(now + 0.12)
    } catch {
      // Web Audio API not supported
    }
  }, [])

  const ringBell = useCallback(async () => {
    if (isRinging) return
    setIsRinging(true)
    playBellSound()

    const swingDirection = side === "left" ? [0, 20, -15, 12, -8, 5, -3, 1, 0] : [0, -20, 15, -12, 8, -5, 3, -1, 0]

    await controls.start({
      rotate: swingDirection,
      transition: {
        duration: 1.8,
        ease: "easeOut",
        times: [0, 0.1, 0.2, 0.32, 0.44, 0.58, 0.72, 0.86, 1],
      },
    })

    setIsRinging(false)
  }, [isRinging, controls, playBellSound, side])

  return (
    <div className="flex flex-col items-center">
      {/* Curved rope/chain - scaled up */}
      <svg
        width="60"
        height="80"
        viewBox="0 0 40 60"
        className="mb-0 md:w-[70px] md:h-[90px]"
        style={{
          transform: side === "left" ? "scaleX(1)" : "scaleX(-1)",
        }}
      >
        <path
          d="M 20 0 Q 38 35, 20 58"
          stroke={`url(#ropeGradient-${side})`}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id={`ropeGradient-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B0000" />
            <stop offset="50%" stopColor="#DC143C" />
            <stop offset="100%" stopColor="#8B0000" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        animate={controls}
        style={{ originX: 0.5, originY: 0 }}
        className="cursor-pointer select-none -mt-3"
        onClick={ringBell}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Larger tap target area */}
        <div className="relative min-w-[80px] min-h-[80px] md:min-w-[90px] md:min-h-[90px] flex items-start justify-center">
          <img
            src="/images/temple-bell.png"
            alt="Temple Bell - Tap to ring"
            className="w-[70px] h-[95px] md:w-[90px] md:h-[120px] object-contain drop-shadow-xl"
            draggable={false}
          />
          {/* Glow effect on ring */}
          {isRinging && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,215,0,0.6) 0%, rgba(255,180,0,0.3) 50%, transparent 70%)",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0, 1, 0], scale: [0.8, 1.6, 2] }}
              transition={{ duration: 1.8 }}
            />
          )}
        </div>
      </motion.div>
    </div>
  )
}

export function SideBells() {
  return (
    <>
      {/* Left Bell */}
      <div className="absolute left-1 top-4 z-40 md:left-2 md:top-6">
        <SideBell side="left" />
      </div>
      
      {/* Right Bell */}
      <div className="absolute right-1 top-4 z-40 md:right-2 md:top-6">
        <SideBell side="right" />
      </div>
    </>
  )
}
