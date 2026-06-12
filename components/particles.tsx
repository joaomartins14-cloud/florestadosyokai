'use client'

import { useEffect, useRef } from 'react'

type Props = {
  color: string
  /* visual variant per station */
  variant?: 'leaves' | 'heal' | 'embers' | 'snow' | 'default'
  count?: number
}

/* Lightweight canvas particle field, tinted per station. */
export function Particles({ color, variant = 'default', count = 28 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)
    let frame = 0

    type P = {
      x: number
      y: number
      r: number
      vx: number
      vy: number
      a: number
      spin: number
    }

    const particles: P[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * (variant === 'leaves' ? 5 : 3),
      vx: (Math.random() - 0.5) * 0.5,
      vy:
        variant === 'embers'
          ? -(0.2 + Math.random() * 0.6)
          : 0.15 + Math.random() * 0.5,
      a: 0.2 + Math.random() * 0.6,
      spin: Math.random() * Math.PI,
    }))

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx + Math.sin((p.y + p.spin) * 0.01) * 0.3
        p.y += p.vy
        if (variant === 'embers' && p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        } else if (variant !== 'embers' && p.y > h + 10) {
          p.y = -10
          p.x = Math.random() * w
        }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10

        ctx.globalAlpha = p.a
        ctx.fillStyle = color
        if (variant === 'leaves') {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.spin + frame * 0.01)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r, p.r * 0.45, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
          if (variant === 'heal' || variant === 'embers') {
            ctx.globalAlpha = p.a * 0.4
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }

    function onResize() {
      w = canvas!.width = canvas!.offsetWidth
      h = canvas!.height = canvas!.offsetHeight
    }
    window.addEventListener('resize', onResize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
    }
  }, [color, variant, count])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
