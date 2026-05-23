"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { motion, AnimatePresence, useAnimation } from "framer-motion"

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
  const [isOpen, setIsOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showLight, setShowLight] = useState(false)
  const leftDoorControls = useAnimation()
  const rightDoorControls = useAnimation()
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartY = useRef(0)
  const lastScrollTime = useRef(0)

  const openDoors = useCallback(async () => {
    if (isTransitioning) return
    setShowLight(true)

    await Promise.all([
      leftDoorControls.start({
        rotateY: -85,
        transition: { duration: 0.6, ease: "easeOut" },
      }),
      rightDoorControls.start({
        rotateY: 85,
        transition: { duration: 0.6, ease: "easeOut" },
      }),
    ])

    setIsOpen(true)
    setTimeout(() => setShowLight(false), 800)
  }, [isTransitioning, leftDoorControls, rightDoorControls])

  const navigateSlide = useCallback(
    async (direction: "next" | "prev") => {
      if (isTransitioning) return
      setIsTransitioning(true)

      // Close doors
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

      setIsOpen(false)

      // Wait for doors to close
      await new Promise((resolve) => setTimeout(resolve, 400))

      // Change content
      setCurrentSlide((prev) => {
        if (direction === "next") return (prev + 1) % godSlides.length
        return prev === 0 ? godSlides.length - 1 : prev - 1
      })

      // Light burst
      setShowLight(true)

      // Open doors again
      await Promise.all([
        leftDoorControls.start({
          rotateY: -85,
          transition: { duration: 0.6, ease: "easeOut" },
        }),
        rightDoorControls.start({
          rotateY: 85,
          transition: { duration: 0.6, ease: "easeOut" },
        }),
      ])

      setIsOpen(true)
      setTimeout(() => setShowLight(false), 600)
      setIsTransitioning(false)
    },
    [isTransitioning, leftDoorControls, rightDoorControls]
  )

  // Navigate directly to specific slide (for dot click)
  const navigateToSlide = useCallback(
    async (index: number) => {
      if (isTransitioning || index === currentSlide) return
      setIsTransitioning(true)

      // Close doors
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

      setIsOpen(false)

      // Wait for doors to close
      await new Promise((resolve) => setTimeout(resolve, 400))

      // Change content
      setCurrentSlide(index)

      // Light burst
      setShowLight(true)

      // Open doors again
      await Promise.all([
        leftDoorControls.start({
          rotateY: -85,
          transition: { duration: 0.6, ease: "easeOut" },
        }),
        rightDoorControls.start({
          rotateY: 85,
          transition: { duration: 0.6, ease: "easeOut" },
        }),
      ])

      setIsOpen(true)
      setTimeout(() => setShowLight(false), 600)
      setIsTransitioning(false)
    },
    [isTransitioning, currentSlide, leftDoorControls, rightDoorControls]
  )

  // Handle scroll/swipe for navigation
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const now = Date.now()
      if (now - lastScrollTime.current < 2000) return
      lastScrollTime.current = now

      if (!isOpen) {
        openDoors()
        return
      }

      if (e.deltaY > 30) {
        navigateSlide("next")
      } else if (e.deltaY < -30) {
        navigateSlide("prev")
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      const now = Date.now()
      if (now - lastScrollTime.current < 2000) return
      lastScrollTime.current = now

      const deltaY = touchStartY.current - e.changedTouches[0].clientY

      if (!isOpen) {
        openDoors()
        return
      }

      if (Math.abs(deltaY) > 50) {
        if (deltaY > 0) {
          navigateSlide("next")
        } else {
          navigateSlide("prev")
        }
      }
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    container.addEventListener("touchstart", handleTouchStart, { passive: true })
    container.addEventListener("touchend", handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener("wheel", handleWheel)
      container.removeEventListener("touchstart", handleTouchStart)
      container.removeEventListener("touchend", handleTouchEnd)
    }
  }, [isOpen, navigateSlide, openDoors])

  const currentGod = godSlides[currentSlide]

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-lg mx-auto overflow-hidden"
      style={{ perspective: "1200px", aspectRatio: "3/4" }}
    >
      {/* Inner content (behind doors) */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          background: "radial-gradient(ellipse at center, #fff8e1 0%, #ffecb3 30%, #ffe082 60%, #1a0f00 100%)",
        }}
      >
        {/* Bright light burst */}
        <AnimatePresence>
          {showLight && (
            <motion.div
              className="absolute inset-0 z-10"
              style={{
                background: "radial-gradient(circle at center, rgba(255,255,255,0.95) 0%, rgba(255,215,0,0.6) 30%, transparent 70%)",
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            />
          )}
        </AnimatePresence>

        {/* God image and content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentGod.id}
            className="relative z-20 flex flex-col items-center gap-2 px-4 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* God Image */}
            <motion.div
              className="relative"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Divine glow behind image */}
              <div
                className="absolute inset-0 -m-4 rounded-full blur-xl"
                style={{
                  background: "radial-gradient(circle, rgba(255,215,0,0.4) 0%, rgba(255,140,0,0.2) 50%, transparent 70%)",
                }}
              />
              <img
                src={currentGod.image}
                alt={currentGod.name}
                className="w-44 h-44 object-contain drop-shadow-2xl relative z-10"
              />
            </motion.div>

            {/* God Name */}
            <h2
              className="text-xl font-bold tracking-wide mt-2"
              style={{ color: "#8B4513", textShadow: "0 0 20px rgba(255,215,0,0.5)" }}
            >
              {currentGod.name}
            </h2>

            {/* Mantra */}
            <p
              className="text-sm font-semibold"
              style={{ color: "#b8860b", fontStyle: "italic" }}
            >
              {currentGod.mantra}
            </p>

            {/* Description */}
            <p className="text-xs max-w-xs mt-1" style={{ color: "#a0522d" }}>
              {currentGod.description}
            </p>

            {/* Slide indicator - clickable dots */}
            <div className="flex gap-2 mt-3">
              {godSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation()
                    navigateToSlide(i)
                  }}
                  className="rounded-full transition-all duration-300 cursor-pointer hover:opacity-80"
                  style={{
                    width: i === currentSlide ? "10px" : "6px",
                    height: i === currentSlide ? "10px" : "6px",
                    background: i === currentSlide ? "#FFD700" : "transparent",
                    border: i === currentSlide ? "none" : "1.5px solid #daa520",
                    transform: i === currentSlide ? "scale(1)" : "scale(1)",
                  }}
                  aria-label={`Go to ${godSlides[i].name}`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating particles */}
        {isOpen &&
          Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                width: 3 + Math.random() * 4,
                height: 3 + Math.random() * 4,
                background: "rgba(255,215,0,0.7)",
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                y: [0, -30 - Math.random() * 40],
                opacity: [0.7, 0],
                scale: [1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
      </div>

      {/* LEFT DOOR */}
      <motion.div
        className="absolute top-0 left-0 w-1/2 h-full cursor-pointer z-30"
        style={{
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
        }}
        animate={leftDoorControls}
        onClick={() => {
          if (!isOpen) openDoors()
        }}
      >
        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            backgroundImage: "url(/images/temple-door.png)",
            backgroundSize: "200% 100%",
            backgroundPosition: "left center",
          }}
        >
          <div
            className="absolute top-0 right-0 w-4 h-full"
            style={{
              background: "linear-gradient(to left, rgba(0,0,0,0.4), transparent)",
            }}
          />
        </div>
      </motion.div>

      {/* RIGHT DOOR */}
      <motion.div
        className="absolute top-0 right-0 w-1/2 h-full cursor-pointer z-30"
        style={{
          transformOrigin: "right center",
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
        }}
        animate={rightDoorControls}
        onClick={() => {
          if (!isOpen) openDoors()
        }}
      >
        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            backgroundImage: "url(/images/temple-door.png)",
            backgroundSize: "200% 100%",
            backgroundPosition: "right center",
          }}
        >
          <div
            className="absolute top-0 left-0 w-4 h-full"
            style={{
              background: "linear-gradient(to right, rgba(0,0,0,0.4), transparent)",
            }}
          />
        </div>
      </motion.div>

      {/* Door frame shadow overlay when open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Tap instruction */}
      <AnimatePresence>
        {!isOpen && !isTransitioning && (
          <motion.div
            className="absolute bottom-8 left-0 right-0 z-40 flex flex-col items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.p
              className="text-xs tracking-widest uppercase font-medium"
              style={{
                color: "#ffd700",
                textShadow: "0 2px 4px rgba(0,0,0,0.8)",
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Tap or scroll to open
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll hint when open */}
      <AnimatePresence>
        {isOpen && !isTransitioning && (
          <motion.div
            className="absolute bottom-3 left-0 right-0 z-40 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#daa520"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 13l5 5 5-5" />
                <path d="M7 7l5 5 5-5" />
              </svg>
            </motion.div>
            <p className="text-xs" style={{ color: "#daa520", textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>
              Scroll for next darshan
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
