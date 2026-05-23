"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { playBellSound, spawnBellRipple, showFloatingText, startAmbientAtmosphere, addCustomKeyframes } from "@/lib/temple-utils"

interface GodSlide {
  id: number
  name: string
  mantra: string
  image: string
  description: string
}

const godSlides: GodSlide[] = [
  {
    id: 1,
    name: "Lord Ganesha",
    mantra: "Om Gan Ganapataye Namah",
    image: "/images/god-ganesha.png",
    description: "Remover of obstacles, Lord of new beginnings",
  },
  {
    id: 2,
    name: "Lord Shiva",
    mantra: "Om Namah Shivaya",
    image: "/images/god-shiva.png",
    description: "The Supreme Being, destroyer of evil",
  },
  {
    id: 3,
    name: "Lord Krishna",
    mantra: "Hare Krishna Hare Rama",
    image: "/images/god-krishna.png",
    description: "Divine protector, embodiment of love and wisdom",
  },
  {
    id: 4,
    name: "Lord Hanuman",
    mantra: "Jai Bajrang Bali",
    image: "/images/god-hanuman.png",
    description: "Symbol of strength, devotion, and courage",
  },
  {
    id: 5,
    name: "Lord Rama",
    mantra: "Jai Shri Ram",
    image: "/images/god-rama.png",
    description: "The ideal man, embodiment of dharma",
  },
  {
    id: 6,
    name: "Goddess Durga",
    mantra: "Jai Mata Di",
    image: "/images/god-durga.png",
    description: "Divine Mother, destroyer of evil forces",
  },
  {
    id: 7,
    name: "Goddess Lakshmi",
    mantra: "Om Shreem Mahalakshmiyei Namah",
    image: "/images/god-lakshmi.png",
    description: "Goddess of wealth, fortune, and prosperity",
  },
  {
    id: 8,
    name: "Sai Baba",
    mantra: "Om Sai Ram",
    image: "/images/god-saibaba.png",
    description: "Saint of Shirdi, embodiment of compassion",
  },
]

export function TempleDoors() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isArtiSpinning, setIsArtiSpinning] = useState(false)
  const [aartiProgress, setAartiProgress] = useState(0)
  const [aartiSeconds, setAartiSeconds] = useState(0)
  const leftDoorControls = useAnimation()
  const rightDoorControls = useAnimation()
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartY = useRef(0)
  const lastScrollTime = useRef(0)
  const aartiIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const AARTI_DURATION = 108

  useEffect(() => {
    addCustomKeyframes()
    startAmbientAtmosphere()

    // Open doors on mount
    openDoors()

    // Touch handling
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY
      const diff = touchStartY.current - touchEndY

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          navigateSlide("next")
        } else {
          navigateSlide("prev")
        }
      }
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const now = Date.now()
      if (now - lastScrollTime.current < 1000) return
      lastScrollTime.current = now

      if (e.deltaY > 0) {
        navigateSlide("next")
      } else {
        navigateSlide("prev")
      }
    }

    if (containerRef.current) {
      containerRef.current.addEventListener("touchstart", handleTouchStart)
      containerRef.current.addEventListener("touchend", handleTouchEnd)
      containerRef.current.addEventListener("wheel", handleWheel, { passive: false })
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener("touchstart", handleTouchStart)
        containerRef.current.removeEventListener("touchend", handleTouchEnd)
        containerRef.current.removeEventListener("wheel", handleWheel)
      }
    }
  }, [])

  const openDoors = useCallback(async () => {
    await Promise.all([
      leftDoorControls.start({
        rotateY: -88,
        transition: { duration: 0.7, ease: "easeOut" },
      }),
      rightDoorControls.start({
        rotateY: 88,
        transition: { duration: 0.7, ease: "easeOut" },
      }),
    ])
  }, [leftDoorControls, rightDoorControls])

  const closeDoors = useCallback(async () => {
    await Promise.all([
      leftDoorControls.start({
        rotateY: 0,
        transition: { duration: 0.5, ease: "easeIn" },
      }),
      rightDoorControls.start({
        rotateY: 0,
        transition: { duration: 0.5, ease: "easeIn" },
      }),
    ])
  }, [leftDoorControls, rightDoorControls])

  const navigateSlide = useCallback(
    async (direction: "next" | "prev") => {
      if (isTransitioning || isArtiSpinning) return
      setIsTransitioning(true)

      // Close doors
      await closeDoors()
      await new Promise((resolve) => setTimeout(resolve, 400))

      // Change content
      setCurrentSlide((prev) => {
        if (direction === "next") return (prev + 1) % godSlides.length
        return prev === 0 ? godSlides.length - 1 : prev - 1
      })

      // Open doors
      await openDoors()
      setIsTransitioning(false)
    },
    [isTransitioning, isArtiSpinning, closeDoors, openDoors]
  )

  const navigateToSlide = useCallback(
    async (index: number) => {
      if (isTransitioning || index === currentSlide || isArtiSpinning) return
      setIsTransitioning(true)

      await closeDoors()
      await new Promise((resolve) => setTimeout(resolve, 400))

      setCurrentSlide(index)

      await openDoors()
      setIsTransitioning(false)
    },
    [isTransitioning, currentSlide, isArtiSpinning, closeDoors, openDoors]
  )

  const startAarti = useCallback(() => {
    if (isArtiSpinning) {
      // Stop aarti
      if (aartiIntervalRef.current) clearInterval(aartiIntervalRef.current)
      setIsArtiSpinning(false)
      setAartiSeconds(0)
      setAartiProgress(0)
      return
    }

    // Start aarti
    setIsArtiSpinning(true)
    playBellSound()

    let seconds = 0
    aartiIntervalRef.current = setInterval(() => {
      seconds++
      const progress = (seconds / AARTI_DURATION) * 100
      setAartiProgress(progress)
      setAartiSeconds(seconds)

      if (seconds >= AARTI_DURATION) {
        if (aartiIntervalRef.current) clearInterval(aartiIntervalRef.current)
        setIsArtiSpinning(false)
        showFloatingText("✨ Aarti Complete! ✨")
        setAartiSeconds(0)
        setAartiProgress(0)
      }
    }, 1000)
  }, [isArtiSpinning])

  const ringBell = useCallback((side: "left" | "right") => {
    const bellElement = document.getElementById(`bell-${side}`)
    if (!bellElement) return

    // Swing animation
    bellElement.classList.remove("ringing")
    void bellElement.offsetWidth
    bellElement.classList.add("ringing")

    // Play sound
    playBellSound()

    // Ripple effect
    spawnBellRipple(bellElement)

    // Floating text
    showFloatingText("+2 🪙", bellElement)

    // Remove class after animation
    bellElement.addEventListener(
      "animationend",
      () => {
        bellElement.classList.remove("ringing")
      },
      { once: true }
    )
  }, [])

  const currentGod = godSlides[currentSlide]

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50 overflow-hidden"
    >
      {/* Background glow */}
      <div className="temple-arch-glow absolute inset-0" />

      {/* Side Bells */}
      <div id="bell-left" className="bell-assembly bell-assembly-left cursor-pointer" onClick={() => ringBell("left")}>
        <div className="bell-chain">
          <div className="chain-link" />
          <div className="chain-link" />
          <div className="chain-link" />
        </div>
        <div className="bell-body">
          <div className="bell-dome" />
          <div className="bell-skirt" />
          <div className="bell-rim" />
          <div className="bell-clapper" />
        </div>
        <div className="bell-garland">🌼🌸🌼</div>
      </div>

      <div id="bell-right" className="bell-assembly bell-assembly-right cursor-pointer" onClick={() => ringBell("right")}>
        <div className="bell-chain">
          <div className="chain-link" />
          <div className="chain-link" />
          <div className="chain-link" />
        </div>
        <div className="bell-body">
          <div className="bell-dome" />
          <div className="bell-skirt" />
          <div className="bell-rim" />
          <div className="bell-clapper" />
        </div>
        <div className="bell-garland">🌼🌸🌼</div>
      </div>

      {/* Gate Wrapper */}
      <div className="gate-wrapper relative h-full">
        {/* Left Door */}
        <motion.div animate={leftDoorControls} className="gate-door gate-left absolute left-0 top-0 w-1/2 h-full">
          <svg viewBox="0 0 100 200" className="w-full h-full">
            <rect width="100" height="200" fill="url(#doorGradient)" />
            <circle cx="50" cy="50" r="8" fill="#c8860a" opacity="0.6" />
            <circle cx="50" cy="150" r="8" fill="#c8860a" opacity="0.6" />
            <defs>
              <linearGradient id="doorGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B4513" />
                <stop offset="50%" stopColor="#A0522D" />
                <stop offset="100%" stopColor="#8B4513" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Right Door */}
        <motion.div
          animate={rightDoorControls}
          className="gate-door gate-right absolute right-0 top-0 w-1/2 h-full"
        >
          <svg viewBox="0 0 100 200" className="w-full h-full">
            <rect width="100" height="200" fill="url(#doorGradient)" />
            <circle cx="50" cy="50" r="8" fill="#c8860a" opacity="0.6" />
            <circle cx="50" cy="150" r="8" fill="#c8860a" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Deity Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center perspective z-5">
          {/* Aura glow */}
          <div className="deity-aura" />

          {/* Deity Image Container */}
          <div className="deity-image-container">
            <img src={currentGod.image} alt={currentGod.name} className="deity-image" />
          </div>

          {/* Aarti Orbit */}
          <div className="aarti-orbit-container" id="aartiOrbit">
            <div className={`aarti-thali ${isArtiSpinning ? "spinning" : ""}`}>
              <img src="/images/aarti-thali.png" alt="Aarti Thali" />
              <div className="flame-glow" />
            </div>
          </div>

          {/* Deity Info */}
          <div className="absolute bottom-24 text-center">
            <h2 className="text-2xl font-bold text-amber-900 mb-2">{currentGod.name}</h2>
            <p className="text-lg text-amber-700 italic mb-2">{currentGod.mantra}</p>
            <p className="text-base text-amber-600">{currentGod.description}</p>
          </div>

          {/* Aarti Button */}
          <div className="absolute bottom-8 flex flex-col items-center gap-2">
            <button
              onClick={startAarti}
              className="px-6 py-2 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full text-amber-900 font-bold hover:shadow-lg transition-shadow"
            >
              {isArtiSpinning ? `AARTI... (${aartiSeconds}s)` : "TAP FOR AARTI"}
            </button>

            {/* Aarti Progress Bar */}
            {isArtiSpinning && (
              <div className="w-48 h-2 bg-amber-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 transition-all duration-300"
                  style={{ width: `${aartiProgress}%` }}
                />
              </div>
            )}
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-2 flex gap-2">
            {godSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => navigateToSlide(i)}
                className="indicator-dot transition-all duration-300"
                style={{
                  width: i === currentSlide ? "10px" : "6px",
                  height: i === currentSlide ? "10px" : "6px",
                  background: i === currentSlide ? "#ffd700" : "transparent",
                  border: i === currentSlide ? "none" : "1.5px solid #daa520",
                }}
                aria-label={`Go to ${godSlides[i].name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
