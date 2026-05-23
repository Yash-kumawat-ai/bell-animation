"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { motion } from "framer-motion"

export function WorshipThali() {
  const [isWorshiping, setIsWorshiping] = useState(false)
  const [aartiProgress, setAartiProgress] = useState(0)
  const audioContextRef = useRef<AudioContext | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  const playAartiSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }
      const ctx = audioContextRef.current
      const now = ctx.currentTime

      // Bell-like chime sounds for aarti - continuous during rotation
      const playChime = (delay: number, frequency: number) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "sine"
        osc.frequency.setValueAtTime(frequency, now + delay)
        gain.gain.setValueAtTime(0.15, now + delay)
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.5)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + delay)
        osc.stop(now + delay + 0.5)
      }

      // Play chimes throughout the aarti
      for (let i = 0; i < 8; i++) {
        playChime(i * 0.6, 600 + (i % 4) * 100)
      }
    } catch {
      // Web Audio API not supported
    }
  }, [])

  const startWorship = useCallback(() => {
    if (isWorshiping) return
    setIsWorshiping(true)
    setAartiProgress(0)
    playAartiSound()

    // Start the circular motion animation
    let startTime: number | null = null
    const duration = 4000 // 4 seconds for complete aarti

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      setAartiProgress(progress)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        setIsWorshiping(false)
        setAartiProgress(0)
      }
    }

    animationRef.current = requestAnimationFrame(animate)
  }, [isWorshiping, playAartiSound])

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // Calculate position on circular path
  const getCircularPosition = (progress: number) => {
    const angle = progress * Math.PI * 4 // Two complete circles
    const radius = 40 // Radius of the circular path
    const x = Math.sin(angle) * radius
    const y = -Math.cos(angle) * radius
    const rotation = angle * (180 / Math.PI) // Tilt to follow path
    return { x, y, rotation }
  }

  const position = isWorshiping ? getCircularPosition(aartiProgress) : { x: 0, y: 0, rotation: 0 }

  return (
    <div 
      ref={containerRef}
      className="flex flex-col items-center relative"
    >
      {/* Aarti container with circular motion */}
      <div 
        className="relative cursor-pointer select-none"
        onClick={startWorship}
      >
        <motion.div
          className="relative"
          animate={{
            x: position.x,
            y: position.y,
            rotate: position.rotation * 0.3, // Subtle tilt
            scale: isWorshiping ? 1.1 : 1,
          }}
          transition={{
            type: "tween",
            duration: 0.05,
            ease: "linear",
          }}
          whileHover={{ scale: isWorshiping ? 1.1 : 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img
            src="/images/puja-thali.png"
            alt="Puja Thali - Tap to worship"
            className="w-28 h-28 object-contain drop-shadow-2xl"
            draggable={false}
            style={{
              filter: isWorshiping 
                ? "drop-shadow(0 0 12px rgba(255, 180, 0, 0.8)) drop-shadow(0 0 24px rgba(255, 120, 0, 0.5))" 
                : "none",
            }}
          />
          
          {/* Flame flicker effect */}
          {isWorshiping && (
            <motion.div
              className="absolute top-1/2 left-1/2 w-4 h-6 -translate-x-1/2 -translate-y-1/2"
              style={{
                background: "linear-gradient(to top, #ff6b00, #ffd700, #fff)",
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                filter: "blur(1px)",
                transformOrigin: "bottom center",
              }}
              animate={{
                scaleY: [1, 1.15, 0.95, 1.08, 1],
                scaleX: [1, 0.9, 1.05, 0.95, 1],
                opacity: [1, 0.9, 1, 0.95, 1],
              }}
              transition={{
                duration: 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
          
          {/* Glow effect when worshiping */}
          {isWorshiping && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(255,215,0,0.5) 0%, rgba(255,140,0,0.2) 50%, transparent 70%)",
              }}
              animate={{ 
                opacity: [0.4, 0.8, 0.4],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          )}
        </motion.div>
      </div>

      {/* Instruction text */}
      <motion.p
        className="mt-3 text-xs tracking-widest uppercase font-medium"
        style={{ color: "#daa520" }}
        animate={{ opacity: isWorshiping ? 1 : [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: isWorshiping ? 0 : Infinity }}
      >
        {isWorshiping ? "Performing Aarti..." : "Tap for Aarti"}
      </motion.p>

      {/* Progress indicator during aarti */}
      {isWorshiping && (
        <div className="mt-2 w-24 h-1 bg-amber-900/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(to right, #daa520, #ffd700)" }}
            initial={{ width: "0%" }}
            animate={{ width: `${aartiProgress * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      )}
    </div>
  )
}
