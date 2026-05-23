"use client"

import { useState, useCallback } from "react"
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

  const openDoors = useCallback(async () => {
    if (isTransitioning || isOpen) return
    setIsTransitioning(true)
    setShowLight(true)

    await Promise.all([
      leftDoorControls.start({
        rotateY: -85,
        transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
      }),
      rightDoorControls.start({
        rotateY: 85,
        transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
      }),
    ])

    setIsOpen(true)
    setTimeout(() => setShowLight(false), 800)
    setIsTransitioning(false)
  }, [isTransitioning, isOpen, leftDoorControls, rightDoorControls])

  const currentGod = godSlides[currentSlide]

  return (
    <div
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
          animate={{ opacity: [0, 1, 0.5] }}
          transition={{ duration: 1.5 }}
          style={{
            background: "radial-gradient(circle at center, rgba(255,215,0,0.9) 0%, rgba(255,180,0,0.5) 30%, transparent 70%)",
          }}
        />
      )}

      {/* Temple container */}
      <div className="relative overflow-hidden" style={{ minHeight: "450px" }}>
        {/* God content behind doors */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{
            background: "radial-gradient(ellipse at center, #fff9e6 0%, #ffe4b3 50%, #ffd699 100%)",
          }}
        >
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
              className="w-40 h-40 md:w-52 md:h-52 object-contain"
              style={{
                filter: "drop-shadow(0 0 30px rgba(255,215,0,0.6))",
              }}
            />
          </motion.div>

          {/* God info */}
          <motion.div
            key={`info-${currentGod.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mt-4 z-10 px-4"
          >
            <h3
              className="text-xl md:text-2xl font-bold"
              style={{
                color: "#8B4513",
                textShadow: "0 1px 2px rgba(255,255,255,0.5)",
              }}
            >
              {currentGod.name}
            </h3>
            <p
              className="text-base md:text-lg italic mt-1"
              style={{ color: "#b8860b" }}
            >
              {currentGod.mantra}
            </p>
            <p
              className="text-sm mt-2 max-w-[250px]"
              style={{ color: "#996515" }}
            >
              {currentGod.description}
            </p>
          </motion.div>
        </div>

        {/* Left Door */}
        <motion.div
          animate={leftDoorControls}
          initial={{ rotateY: 0 }}
          className="absolute left-0 top-0 w-1/2 h-full origin-left z-20 overflow-hidden"
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <div
            className="w-[200%] h-full"
            style={{
              backgroundImage: "url('/images/temple-door.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "inset -5px 0 20px rgba(0,0,0,0.4)",
            }}
          />
        </motion.div>

        {/* Right Door */}
        <motion.div
          animate={rightDoorControls}
          initial={{ rotateY: 0 }}
          className="absolute right-0 top-0 w-1/2 h-full origin-right z-20 overflow-hidden"
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <div
            className="w-[200%] h-full"
            style={{
              backgroundImage: "url('/images/temple-door.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              marginLeft: "-100%",
              boxShadow: "inset 5px 0 20px rgba(0,0,0,0.4)",
            }}
          />
        </motion.div>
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
    </div>
  )
}
