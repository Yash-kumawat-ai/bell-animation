"use client"

import { useState, useCallback, useRef, useEffect, useMemo } from "react"
import { motion, AnimatePresence, useAnimation } from "framer-motion"

interface ContentSlide {
  id: number
  title: string
  subtitle: string
  image: string
  description: string
}

const defaultSlides: ContentSlide[] = [
  {
    id: 1,
    title: "Om Namah Shivaya",
    subtitle: "The Sacred Mantra",
    image: "/images/puja-thali.png",
    description: "Begin your spiritual journey with devotion and prayer",
  },
  {
    id: 2,
    title: "Jai Shree Ganesh",
    subtitle: "Remover of Obstacles",
    image: "/images/diya.png",
    description: "Light the lamp of wisdom in your heart",
  },
  {
    id: 3,
    title: "Har Har Mahadev",
    subtitle: "The Divine Light",
    image: "/images/puja-thali.png",
    description: "Seek blessings for peace and prosperity",
  },
  {
    id: 4,
    title: "Jai Mata Di",
    subtitle: "The Divine Mother",
    image: "/images/diya.png",
    description: "The eternal flame of devotion burns bright",
  },
]

export function TempleDoors({ slides = defaultSlides }: { slides?: ContentSlide[] }) {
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
        rotateY: -75,
        transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
      }),
      rightDoorControls.start({
        rotateY: 75,
        transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
      }),
    ])

    setIsOpen(true)
    setTimeout(() => setShowLight(false), 800)
  }, [isTransitioning, leftDoorControls, rightDoorControls])

  const closeDoors = useCallback(async () => {
    if (isTransitioning) return
    setIsTransitioning(true)

    await Promise.all([
      leftDoorControls.start({
        rotateY: 0,
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
      }),
      rightDoorControls.start({
        rotateY: 0,
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
      }),
    ])

    setIsOpen(false)
    setIsTransitioning(false)
  }, [isTransitioning, leftDoorControls, rightDoorControls])

  const navigateSlide = useCallback(
    async (direction: "next" | "prev") => {
      if (isTransitioning) return
      setIsTransitioning(true)

      // Close doors
      await Promise.all([
        leftDoorControls.start({
          rotateY: 0,
          transition: { duration: 0.6, ease: "easeInOut" },
        }),
        rightDoorControls.start({
          rotateY: 0,
          transition: { duration: 0.6, ease: "easeInOut" },
        }),
      ])

      setIsOpen(false)

      // Wait a beat
      await new Promise((resolve) => setTimeout(resolve, 300))

      // Change content
      setCurrentSlide((prev) => {
        if (direction === "next") return (prev + 1) % slides.length
        return prev === 0 ? slides.length - 1 : prev - 1
      })

      // Light burst
      setShowLight(true)

      // Open doors again
      await Promise.all([
        leftDoorControls.start({
          rotateY: -75,
          transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
        }),
        rightDoorControls.start({
          rotateY: 75,
          transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
        }),
      ])

      setIsOpen(true)
      setTimeout(() => setShowLight(false), 600)
      setIsTransitioning(false)
    },
    [isTransitioning, leftDoorControls, rightDoorControls, slides.length]
  )

  // Handle scroll/swipe for shorts-like navigation
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const now = Date.now()
      if (now - lastScrollTime.current < 2500) return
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
      if (now - lastScrollTime.current < 2500) return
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

  const currentContent = slides[currentSlide]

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

        {/* Content area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentContent.id}
            className="relative z-20 flex flex-col items-center gap-4 px-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.img
              src={currentContent.image}
              alt={currentContent.title}
              className="w-36 h-36 object-contain drop-shadow-lg"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <h2
              className="text-2xl font-bold tracking-wide"
              style={{ color: "#8B4513", textShadow: "0 0 20px rgba(255,215,0,0.5)" }}
            >
              {currentContent.title}
            </h2>
            <p className="text-sm font-medium" style={{ color: "#b8860b" }}>
              {currentContent.subtitle}
            </p>
            <p className="text-xs max-w-xs" style={{ color: "#a0522d" }}>
              {currentContent.description}
            </p>

            {/* Slide indicator */}
            <div className="flex gap-2 mt-4">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: i === currentSlide ? "#daa520" : "rgba(218,165,32,0.3)",
                    transform: i === currentSlide ? "scale(1.3)" : "scale(1)",
                  }}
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
          {/* Door edge shadow */}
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
          {/* Door edge shadow */}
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

      {/* Tap/scroll instruction */}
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
            className="absolute bottom-4 left-0 right-0 z-40 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg
                width="24"
                height="24"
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
              Scroll for next
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
