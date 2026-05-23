"use client"

import { motion } from "framer-motion"
import { TempleDoors } from "@/components/temple-doors"

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center overflow-hidden relative select-none bg-black">
      {/* Temple Doors with all elegance features */}
      <TempleDoors />
    </main>
  )
}
