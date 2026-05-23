"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { motion, useAnimation } from "framer-motion"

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
  const [isOpen, setIsOpen] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showLight, setShowLight] = useState(false)
  const leftDoorControls = useAnimation()
  const rightDoorControls = useAnimation()
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartY = useRef(0)
  const lastScrollTime = useRef(0)

  // Handle scroll/swipe to change deity
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY
      const diff = touchStartY.current - touchEndY

      if (Math.abs(diff) > 50 && isOpen) {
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
      if (now - lastScrollTime.current < 1200) return
      lastScrollTime.current = now

      if (isOpen && !isTransitioning) {
        if (e.deltaY > 0) {
          navigateSlide("next")
        } else {
          navigateSlide("prev")
        }
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("touchstart", handleTouchStart)
      container.addEventListener("touchend", handleTouchEnd)
      container.addEventListener("wheel", handleWheel, { passive: false })
    }

    return () => {
      if (container) {
        container.removeEventListener("touchstart", handleTouchStart)
        container.removeEventListener("touchend", handleTouchEnd)
        container.removeEventListener("wheel", handleWheel)
      }
    }
  }, [isOpen, isTransitioning])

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

  const currentGod = godSlides[currentSlide]

  return (
    <div
      ref={containerRef}
      className="relative w-full cursor-pointer"
      style={{
        perspective: "1400px",
        perspectiveOrigin: "center center",
      }}
      onClick={() => !isOpen && !isTransitioning && openDoors()}
    >
      {/* Divine light burst effect */}
      {showLight && (
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 1.2 }}
          style={{
            background: "radial-gradient(circle at center, rgba(255,215,0,0.8) 0%, rgba(255,180,0,0.4) 30%, transparent 70%)",
          }}
        />
      )}

      {/* Temple frame */}
      <div
        className="relative rounded-t-[50%] overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #8B4513 0%, #654321 50%, #4a3520 100%)",
          padding: "8px",
          boxShadow: "inset 0 0 30px rgba(0,0,0,0.5), 0 10px 40px rgba(0,0,0,0.4)",
        }}
      >
        {/* Inner temple area */}
        <div
          className="relative rounded-t-[50%] overflow-hidden"
          style={{
            background: "radial-gradient(ellipse at center, #fff9e6 0%, #ffe4b3 50%, #ffd699 100%)",
            minHeight: "320px",
          }}
        >
          {/* God content behind doors */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            {/* Divine aura */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "radial-gradient(circle at center 40%, rgba(255,215,0,0.3) 0%, transparent 60%)",
                  "radial-gradient(circle at center 40%, rgba(255,215,0,0.5) 0%, transparent 70%)",
                  "radial-gradient(circle at center 40%, rgba(255,215,0,0.3) 0%, transparent 60%)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* God image */}
            <motion.div
              key={currentGod.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-10"
            >
              <img
                src={currentGod.image}
                alt={currentGod.name}
                className="w-36 h-36 md:w-44 md:h-44 object-contain drop-shadow-xl"
                style={{
                  filter: "drop-shadow(0 0 20px rgba(255,215,0,0.5))",
                }}
              />
            </motion.div>

            {/* God info */}
            <motion.div
              key={`info-${currentGod.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mt-3 z-10"
            >
              <h3
                className="text-lg md:text-xl font-bold"
                style={{
                  color: "#8B4513",
                  textShadow: "0 1px 2px rgba(255,255,255,0.5)",
                }}
              >
                {currentGod.name}
              </h3>
              <p
                className="text-sm md:text-base italic mt-1"
                style={{ color: "#b8860b" }}
              >
                {currentGod.mantra}
              </p>
              <p
                className="text-xs md:text-sm mt-1 max-w-[200px]"
                style={{ color: "#996515" }}
              >
                {currentGod.description}
              </p>
            </motion.div>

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
          </div>

          {/* Left Door */}
          <motion.div
            animate={leftDoorControls}
            initial={{ rotateY: 0 }}
            className="absolute left-0 top-0 w-1/2 h-full origin-left"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            <div
              className="w-full h-full"
              style={{
                background: `url('/images/temple-door-left.png') no-repeat center center`,
                backgroundSize: "cover",
                boxShadow: "inset -5px 0 15px rgba(0,0,0,0.3)",
              }}
            >
              {/* Door pattern overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(90deg, rgba(139,69,19,0.1) 0%, rgba(139,69,19,0.3) 100%)",
                }}
              />
              {/* Door handle */}
              <div
                className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-8 rounded-full"
                style={{
                  background: "linear-gradient(180deg, #ffd700 0%, #b8860b 50%, #8b6914 100%)",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              />
            </div>
          </motion.div>

          {/* Right Door */}
          <motion.div
            animate={rightDoorControls}
            initial={{ rotateY: 0 }}
            className="absolute right-0 top-0 w-1/2 h-full origin-right"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            <div
              className="w-full h-full"
              style={{
                background: `url('/images/temple-door-right.png') no-repeat center center`,
                backgroundSize: "cover",
                boxShadow: "inset 5px 0 15px rgba(0,0,0,0.3)",
              }}
            >
              {/* Door pattern overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(270deg, rgba(139,69,19,0.1) 0%, rgba(139,69,19,0.3) 100%)",
                }}
              />
              {/* Door handle */}
              <div
                className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-8 rounded-full"
                style={{
                  background: "linear-gradient(180deg, #ffd700 0%, #b8860b 50%, #8b6914 100%)",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Temple base */}
        <div
          className="h-4 mt-1"
          style={{
            background: "linear-gradient(180deg, #8B4513 0%, #654321 100%)",
            borderRadius: "0 0 4px 4px",
          }}
        />
      </div>

      {/* Tap instruction */}
      {!isOpen && (
        <motion.p
          className="text-center mt-4 text-sm"
          style={{ color: "#daa520" }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Tap to open the divine doors
        </motion.p>
      )}

      {/* Scroll instruction */}
      {isOpen && (
        <motion.p
          className="text-center mt-4 text-xs"
          style={{ color: "#b8860b" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
        >
          Scroll or swipe to see other deities
        </motion.p>
      )}
    </div>
  )
}
