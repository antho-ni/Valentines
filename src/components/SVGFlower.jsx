import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { getFlower } from '../utils/data'

const petalColors = {
  rose: '#e11d48',
  tulip: '#d946ef',
  sunflower: '#fbbf24',
  lily: '#f1f5f9',
  daisy: '#fef3c7',
  lavender: '#a78bfa',
}

const centerColors = {
  rose: '#7f1d1d',
  tulip: '#7e227',
  sunflower: '#78350f',
  lily: '#94a3b8',
  daisy: '#d97706',
  lavender: '#5b21b6',
}

export default function SVGFlower({ id, size = 220, bloom = 1 }) {
  const ref = useRef(null)
  const flower = getFlower(id)
  const color = petalColors[id] || flower.color
  const centerColor = centerColors[id] || '#6b7280'

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Kill any existing animations
    gsap.killTweensOf(el)

    const petals = el.querySelectorAll('.petal')
    const center = el.querySelector('.center')
    const leaves = el.querySelectorAll('.leaf')
    const stem = el.querySelector('.stem')

    const tl = gsap.timeline({ paused: true })

    // Stem grows up
    tl.from(stem, {
      scaleY: 0,
      transformOrigin: 'bottom',
      duration: 0.8,
      ease: 'power2.out',
    }, 0)

    // Leaves unfurl
    tl.fromTo(leaves, {
      scale: 0,
      rotation: -20,
      transformOrigin: 'bottom',
      opacity: 0,
    }, {
      scale: 1,
      rotation: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)',
    }, 0.3)

    // Petals bloom from closed to open
    tl.fromTo(petals, {
      scale: 0.15,
      rotation: (i) => i * 60 - 30,
      transformOrigin: 'center',
      opacity: 0.6,
    }, {
      scale: bloom,
      rotation: (i) => i * 60,
      opacity: 1,
      duration: 1,
      stagger: 0.06,
      ease: 'elastic.out(1, 0.5)',
    }, 0.5)

    // Center reveals
    tl.from(center, {
      scale: 0,
      opacity: 0,
      transformOrigin: 'center',
      duration: 0.5,
      ease: 'back.out(1.7)',
    }, 0.9)

    tl.play()

    // Gentle sway loop
    gsap.to(el, {
      rotation: Math.sin(Date.now() / 1000) * 2,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => {
      tl.kill()
      gsap.killTweensOf(el)
    }
  }, [id, size, bloom])

  return (
    <svg
      ref={ref}
      className="flower-svg"
      width={size}
      height={size * 1.35}
      viewBox="0 0 200 270"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', margin: '0 auto' }}
    >
      <defs>
        <linearGradient id={`grad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        className="stem"
        d="M 100 260 Q 90 200 110 140 Q 130 100 100 60"
        stroke="#86bc25"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />

      {/* Leaves */}
      <path className="leaf" d="M 100 170 Q 70 140 60 110 Q 50 90 70 100 Q 90 110 100 170" fill="#6aa84f" opacity="0.9" />
      <path className="leaf" d="M 100 130 Q 130 100 140 110 Q 150 120 130 140 Q 110 130 100 130" fill="#6aa84f" opacity="0.9" />

      {/* Petals */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          className="petal"
          d={`M 100 60 Q ${100 + Math.cos(i * Math.PI / 3) * 45} ${60 - Math.sin(i * Math.PI / 3) * 45} 100 ${60 - 30}`}
          fill={`url(#grad-${id})`}
          stroke="#fff"
          strokeWidth="1.5"
          opacity="0.95"
        />
      ))}

      {/* Center */}
      <circle
        className="center"
        cx="100"
        cy="60"
        r={12}
        fill={centerColor}
        opacity="0.95"
      />
    </svg>
  )
}
