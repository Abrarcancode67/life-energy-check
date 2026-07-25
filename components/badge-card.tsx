"use client"

import { useCallback, useEffect, useRef } from "react"
import { Download } from "lucide-react"
import type { TypeInfo } from "@/lib/quiz-data"

const W = 1000
const H = 1250

// Rounded rectangle path helper.
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export function BadgeCard({ type }: { type: TypeInfo }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, W, H)

    // Background gradient in the type color.
    const grad = ctx.createLinearGradient(0, 0, W, H)
    grad.addColorStop(0, type.hex)
    grad.addColorStop(1, type.hexDark)
    ctx.fillStyle = grad
    roundRect(ctx, 0, 0, W, H, 56)
    ctx.fill()

    // Soft decorative circles.
    ctx.save()
    roundRect(ctx, 0, 0, W, H, 56)
    ctx.clip()
    ctx.fillStyle = "rgba(255,255,255,0.08)"
    ctx.beginPath()
    ctx.arc(W - 60, 140, 220, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(90, H - 90, 180, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Inner panel.
    const pad = 60
    ctx.fillStyle = "rgba(255,255,255,0.12)"
    roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 40)
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = "rgba(255,255,255,0.35)"
    roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 40)
    ctx.stroke()

    ctx.textAlign = "center"

    // Header label.
    ctx.fillStyle = "rgba(255,255,255,0.85)"
    ctx.font = "700 34px Nunito, system-ui, sans-serif"
    ctx.fillText("LIFE ENERGY CHECK", W / 2, 190)

    // Divider dot.
    ctx.fillStyle = "rgba(255,255,255,0.5)"
    ctx.beginPath()
    ctx.arc(W / 2, 235, 6, 0, Math.PI * 2)
    ctx.fill()

    // Emoji badge circle.
    ctx.fillStyle = "rgba(255,255,255,0.95)"
    ctx.beginPath()
    ctx.arc(W / 2, 430, 150, 0, Math.PI * 2)
    ctx.fill()
    ctx.font = "160px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
    ctx.textBaseline = "middle"
    ctx.fillText(type.emoji, W / 2, 445)
    ctx.textBaseline = "alphabetic"

    // "YOUR TYPE"
    ctx.fillStyle = "rgba(255,255,255,0.8)"
    ctx.font = "700 30px Nunito, system-ui, sans-serif"
    ctx.fillText("YOU ARE", W / 2, 680)

    // Type name.
    ctx.fillStyle = "#ffffff"
    ctx.font = "800 84px 'Baloo 2', Nunito, system-ui, sans-serif"
    ctx.fillText(type.name, W / 2, 770)

    // Tagline.
    ctx.fillStyle = "rgba(255,255,255,0.9)"
    ctx.font = "italic 400 40px Nunito, system-ui, sans-serif"
    ctx.fillText(`"${type.tagline}"`, W / 2, 840)

    // Strengths pills.
    ctx.font = "700 30px Nunito, system-ui, sans-serif"
    let y = 960
    for (const s of type.strengths) {
      const textW = ctx.measureText(s).width
      const pillW = textW + 70
      const pillX = (W - pillW) / 2
      ctx.fillStyle = "rgba(255,255,255,0.18)"
      roundRect(ctx, pillX, y - 38, pillW, 58, 29)
      ctx.fill()
      ctx.fillStyle = "#ffffff"
      ctx.fillText(s, W / 2, y)
      y += 78
    }
  }, [type])

  useEffect(() => {
    // Draw once, then redraw shortly after in case web fonts finish loading.
    draw()
    const id = window.setTimeout(draw, 400)
    // @ts-expect-error - document.fonts is widely supported
    if (document.fonts?.ready) document.fonts.ready.then(draw)
    return () => window.clearTimeout(id)
  }, [draw])

  function download() {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement("a")
    link.download = `life-energy-${type.id}.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-[300px] overflow-hidden rounded-3xl shadow-xl">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="h-auto w-full"
          aria-label={`${type.name} achievement badge`}
          role="img"
        />
      </div>
      <button
        type="button"
        onClick={download}
        className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-5 py-2.5 text-sm font-bold text-foreground transition-all hover:scale-105 hover:border-primary active:scale-95"
      >
        <Download className="h-4 w-4" />
        Download Badge
      </button>
    </div>
  )
}
