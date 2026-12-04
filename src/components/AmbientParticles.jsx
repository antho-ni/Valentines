import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const PETAL_COUNT = 14

export default function AmbientParticles() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Create petals
    const petals = []
    for (let i = 0; i < PETAL_COUNT; i++) {
      const petal = document.createElement('div')
      petal.className = 'absolute rounded-full pointer-events-none'
      const size = Math.random() * 6 + 4
      petal.style.width = `${size}px`
      petal.style.height = `${size}px`
      petal.style.backgroundColor = ['#fce7f3', '#fef3c7', '#e9d5ff', '#f1f5f9'][Math.floor(Math.random() * 4)]
      petal.style.opacity = Math.random() * 0.6 + 0.2
      petal.style.left = Math.random() * 100 + '%'
      petal.style.top = Math.random() * 100 + '%'
      petal.style.borderRadius = '50% 40% 60% 50% / 50% 60% 40% 50%'
      container.appendChild(petal)
      petals.push(petal)
    }

    // Animate each petal drifting
    petals.forEach((petal) => {
      const tl = gsap.timeline({ repeat: -1, yoyo: true })
      tl.to(petal, {
        y: -(Math.random() * 40 + 20),
        x: (Math.random() - 0.5) * 40,
        rotation: Math.random() * 360,
        duration: Math.random() * 4 + 4,
        ease: 'sine.inOut',
        delay: Math.random() * 2,
      })
    })

    // Sparkles
    const sparkles = []
    for (let i = 0; i < 8; i++) {
      const sparkle = document.createElement('div')
      sparkle.className = 'absolute pointer-events-none'
      sparkle.style.width = '4px'
      sparkle.style.height = '4px'
      sparkle.style.backgroundColor = '#fbbf24'
      sparkle.style.borderRadius = '50%'
      sparkle.style.opacity = '0'
      sparkle.style.boxShadow = '0 0 8px #fbbf24'
      sparkle.style.left = Math.random() * 100 + '%'
      sparkle.style.top = Math.random() * 100 + '%'
      container.appendChild(sparkle)
      sparkles.push(sparkle)
    }

    sparkles.forEach((sparkle) => {
      gsap.to(sparkle, {
        opacity: Math.random() * 0.6 + 0.2,
        scale: Math.random() * 1.5 + 0.5,
        duration: Math.random() * 2 + 1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 2,
      })
    })

    return () => {
      petals.forEach((p) => gsap.killTweensOf(p))
      sparkles.forEach((s) => gsap.killTweensOf(s))
    }
  }, [])

  return <div className="pointer-events-none inset-0 z-0" ref={containerRef} />
}
