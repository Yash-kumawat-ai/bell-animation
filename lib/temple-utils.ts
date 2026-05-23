"use client"

import { useState, useEffect } from "react"

// Web Audio API bell sound generator - no files needed, synthesized
export function playBellSound() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()

    // Create bell tone
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = "sine"
    oscillator.frequency.setValueAtTime(880, ctx.currentTime) // A5
    oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 1.5)

    gainNode.gain.setValueAtTime(0.8, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 2.0)
  } catch (e) {
    console.log("[v0] Bell sound unavailable", e)
  }
}

// Spawn ripple effect around bell
export function spawnBellRipple(element: HTMLElement) {
  const ripple = document.createElement("div")
  ripple.className = "bell-ripple"
  element.appendChild(ripple)
  setTimeout(() => ripple.remove(), 1000)
}

// Floating text effect - shows "+2 🪙" above bell
export function showFloatingText(text: string, startElement?: HTMLElement) {
  const floating = document.createElement("div")
  const x = startElement ? startElement.getBoundingClientRect().left : window.innerWidth / 2
  const y = startElement ? startElement.getBoundingClientRect().top : window.innerHeight / 2

  floating.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    font-weight: bold;
    font-size: 18px;
    color: #ffd700;
    pointer-events: none;
    z-index: 50;
    text-shadow: 0 2px 8px rgba(0,0,0,0.5);
    animation: floatingTextUp 2s ease-out forwards;
  `
  floating.textContent = text

  document.body.appendChild(floating)
  setTimeout(() => floating.remove(), 2000)
}

// Spawn ambient particles - marigolds and petals
export function spawnAmbientParticle(
  emoji: string,
  options: { startX: number; duration: number; opacity: number; size: number }
) {
  const el = document.createElement("div")
  el.textContent = emoji
  el.className = "ambient-particle"
  el.style.cssText = `
    left: ${options.startX}%;
    bottom: -30px;
    font-size: ${options.size}px;
    opacity: ${options.opacity};
    --op: ${options.opacity};
    animation: ambientRise ${options.duration}ms linear forwards;
  `
  document.body.appendChild(el)
  setTimeout(() => el.remove(), options.duration)
}

// Start ambient atmosphere - always-on background particles
export function startAmbientAtmosphere() {
  // Floating marigolds
  setInterval(() => {
    spawnAmbientParticle("🌼", {
      startX: Math.random() * 90 + 5,
      duration: 10000 + Math.random() * 5000,
      opacity: 0.35 + Math.random() * 0.2,
      size: 14 + Math.random() * 10,
    })
  }, 1800)

  // Occasional petals
  setInterval(() => {
    spawnAmbientParticle("🌸", {
      startX: Math.random() * 80 + 10,
      duration: 12000 + Math.random() * 4000,
      opacity: 0.2 + Math.random() * 0.15,
      size: 10 + Math.random() * 8,
    })
  }, 3000)
}

// Spawn petal fall animation
export function spawnPetal({
  emoji,
  size,
}: {
  emoji: string
  size: [number, number]
}) {
  const petal = document.createElement("div")
  petal.textContent = emoji
  petal.className = "petal"

  const startX = 10 + Math.random() * 80
  const petalSize = size[0] + Math.random() * (size[1] - size[0])
  const duration = 2800 + Math.random() * 1200
  const swayAmt = 20 + Math.random() * 30
  const swayDir = Math.random() > 0.5 ? 1 : -1
  const rotations = 180 + Math.random() * 360

  petal.style.cssText = `
    left: ${startX}%;
    top: -40px;
    font-size: ${petalSize}px;
    --sway: ${swayDir * swayAmt}px;
    --rotation: ${rotations}deg;
    animation: petalFall ${duration}ms ease-in forwards;
  `

  document.body.appendChild(petal)
  setTimeout(() => petal.remove(), duration)
}

// Trigger flower offering
export function offerFlower(type: "marigold" | "rose" | "lotus") {
  const configs = {
    marigold: { emoji: "🌼", count: 14, size: [18, 26] as [number, number] },
    rose: { emoji: "🌹", count: 12, size: [16, 22] as [number, number] },
    lotus: { emoji: "🪷", count: 10, size: [20, 30] as [number, number] },
  }

  const cfg = configs[type]

  for (let i = 0; i < cfg.count; i++) {
    setTimeout(() => spawnPetal(cfg), i * 80)
  }

  showFloatingText("+5 🪙")
}

// Add custom keyframe styles
export function addCustomKeyframes() {
  const style = document.createElement("style")
  style.textContent = `
    @keyframes floatingTextUp {
      0% {
        transform: translateY(0) scale(1);
        opacity: 1;
      }
      100% {
        transform: translateY(-60px) scale(0.5);
        opacity: 0;
      }
    }
  `
  document.head.appendChild(style)
}
