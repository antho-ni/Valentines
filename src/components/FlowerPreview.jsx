import ASCIIFlower from './ASCIIFlower'
import { FLOWERS } from '../utils/data'

export default function FlowerPreview({ flowerId, id }) {
  const flower = FLOWERS.find((item) => item.id === flowerId) || FLOWERS[0]
  return (
    <div id={id} className="builder-preview dotted-field relative flex-1 min-h-[420px] lg:min-h-0 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fffaf6] via-[#fff2f7] to-[#f6f0ff]">
      <div className="preview-canvas-shell absolute inset-x-3 sm:inset-x-5 top-0 bottom-4 overflow-hidden rounded-[24px] border border-pink-100/70 bg-gradient-to-br from-[#fff9fb] via-[#fffdf9] to-[#f8f3ff] shadow-[0_12px_34px_rgba(190,24,93,.08)]">
        <div className="builder-preview-heading absolute left-4 top-4 z-10">
          <p className="text-[10px] uppercase tracking-[0.24em] text-pink-400 font-bold">Your bouquet</p>
          <h1 className="font-title text-3xl sm:text-4xl font-bold leading-tight text-soft-ink mt-1">{flower.name} in bloom</h1>
        </div>
        <div className="absolute inset-x-0 bottom-0 top-24 overflow-hidden">
          <ASCIIFlower flowerId={flowerId} />
        </div>
      </div>
    </div>
  )
}
