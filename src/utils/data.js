import roseImg from '../components/icons/rose.png'
import tulipImg from '../components/icons/tulip.png'
import sunflowerImg from '../components/icons/sunflower.png'
import lilyImg from '../components/icons/lily.png'
import daisyImg from '../components/icons/daisy.png'
import lavenderImg from '../components/icons/lavender.png'

export const FLOWERS = [
  {
    id: 'rose',
    name: 'Rose',
    image: roseImg,
    color: '#e11d48',
    accent: '#fbcfe8',
    desc: 'Timeless romance',
  },
  {
    id: 'tulip',
    name: 'Tulip',
    image: tulipImg,
    color: '#d946ef',
    accent: '#f0abfc',
    desc: 'Simple elegance',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    image: sunflowerImg,
    color: '#eab308',
    accent: '#fef3c7',
    desc: 'Bright & cheerful',
  },
  {
    id: 'lily',
    name: 'Lily',
    image: lilyImg,
    color: '#f1f5f9',
    accent: '#ffffff',
    desc: 'Pure devotion',
  },
  {
    id: 'daisy',
    name: 'Daisy',
    image: daisyImg,
    color: '#fbbf24',
    accent: '#fef9c3',
    desc: 'Innocent charm',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    image: lavenderImg,
    color: '#a78bfa',
    accent: '#e9d5ff',
    desc: 'Calm & graceful',
  },
]

export const NOTE_DESIGNS = [
  {
    id: 'vintage',
    name: 'Vintage Parchment',
    bg: 'bg-[#f5ecd5]',
    text: 'text-soft-ink',
    border: 'border-[#d9c3a3]',
    accent: 'text-[#8b5a2b]',
    shadow: 'shadow-[0_20px_50px_rgba(139,90,43,0.15)]',
  },
  {
    id: 'pressed',
    name: 'Pressed Petals',
    bg: 'bg-[#fdf2f8]',
    text: 'text-[#7e227]',
    border: 'border-[#f2a9d9]',
    accent: 'text-[#be185d]',
    shadow: 'shadow-[0_20px_50px_rgba(190,24,93,0.12)]',
  },
  {
    id: 'gingham',
    name: 'Pastel Gingham',
    bg: 'bg-[#fce7f3]',
    text: 'text-[#6b21a8]',
    border: 'border-[#c4b5fd]',
    accent: 'text-[#7c3aed]',
    shadow: 'shadow-[0_20px_50px_rgba(124,58,237,0.12)]',
  },
  {
    id: 'starry',
    name: 'Starry Night',
    bg: 'bg-[#eef2ff]',
    text: 'text-[#3730a3]',
    border: 'border-[#a5b4fc]',
    accent: 'text-[#5b21b6]',
    shadow: 'shadow-[0_20px_50px_rgba(91,33,182,0.12)]',
  },
  {
    id: 'classic',
    name: 'Classic Cream',
    bg: 'bg-cream-dark',
    text: 'text-soft-ink',
    border: 'border-[#e2d8cf]',
    accent: 'text-[#5c4a4a]',
    shadow: 'shadow-[0_20px_50px_rgba(92,74,74,0.1)]',
  },
]

export function getFlower(id) {
  return FLOWERS.find((f) => f.id === id) || FLOWERS[0]
}

export function getNoteDesign(id) {
  return NOTE_DESIGNS.find((n) => n.id === id) || NOTE_DESIGNS[0]
}
