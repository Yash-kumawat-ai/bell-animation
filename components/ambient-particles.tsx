"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface Particle {
  id: number
  width: number
  height: number
  left: string
  top: string
  yEnd: number
  xEnd: number
  duration: number
  delay: number
}

export function AmbientParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      width: 2 + Math.random() * 3,
      height: 2 + Math.random() * 3,
      left: `${10 + Math.random() * 80}%`,
      top: `${10 + Math.random() * 80}%`,
      yEnd: -40 - Math.random() * 60,
      xEnd: (Math.random() - 0.5) * 30,
      duration: 4 + Math.random() * 4,
      delay: Math.random() * 5,
    }))
    setParticles(generated)
  }, [])

  if (particles.length === 0) return null

  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={`ambient-${p.id}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.width,
            height: p.height,
            background: "rgba(255,215,0,0.4)",
            left: p.left,
            top: p.top,
          }}
          animate={{
            y: [0, p.yEnd],
            x: [0, p.xEnd],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </>
  )
}
