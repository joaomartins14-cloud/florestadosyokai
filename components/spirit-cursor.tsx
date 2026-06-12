'use client'

import { useEffect, useRef } from 'react'
import { useJourney } from './journey-context'

export function SpiritCursor() {
  const { accent, hovering, setHovering } = useJourney()
  const orbRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const accentRef = useRef(accent)
  const hoverRef = useRef(hovering)

  accentRef.current = accent
  hoverRef.current = hovering

  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches === false) return
    document.body.classList.add('spirit-cursor-active')

    function onOver(e: MouseEvent) {
      const t = e.target as HTMLElement | null
      if (
        t?.closest('a, button, [data-cursor-hover], input, [role="button"]')
      ) {
        setHovering(true)
      }
    }
    function onOut(e: MouseEvent) {
      const t = e.target as HTMLElement | null
      if (
        t?.closest('a, button, [data-cursor-hover], input, [role="button"]')
      ) {
        setHovering(false)
      }
    }
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const pos = { ...target }
    const ringPos = { ...target }
    let frame = 0
    let visible = false

    function onMove(e: MouseEvent) {
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) {
        visible = true
        if (orbRef.current) orbRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }
    }

    function onLeave() {
      visible = false
      if (orbRef.current) orbRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    function loop() {
      pos.x += (target.x - pos.x) * 0.22
      pos.y += (target.y - pos.y) * 0.22
      ringPos.x += (target.x - ringPos.x) * 0.1
      ringPos.y += (target.y - ringPos.y) * 0.1

      const scale = hoverRef.current ? 1.8 : 1
      const ringScale = hoverRef.current ? 2.6 : 1

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`
        orbRef.current.style.backgroundColor = accentRef.current
        orbRef.current.style.boxShadow = `0 0 16px 4px ${accentRef.current}, 0 0 40px 8px ${accentRef.current}80`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${ringScale})`
        ringRef.current.style.borderColor = `${accentRef.current}99`
      }
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(frame)
      document.body.classList.remove('spirit-cursor-active')
    }
  }, [setHovering])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border opacity-0 transition-[opacity] duration-300"
        style={{ animation: 'spirit-float 4s ease-in-out infinite' }}
      />
      <div
        ref={orbRef}
        className="absolute left-0 top-0 h-3 w-3 rounded-full opacity-0 transition-[opacity] duration-300"
      />
    </div>
  )
}
