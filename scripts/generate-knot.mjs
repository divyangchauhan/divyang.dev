// Render the trefoil once, so the home page needs no canvas or WebGL runtime.
import { writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

function drawKnot() {
  const { sin, cos, hypot, PI } = Math
  const canvas = document.createElement('canvas')
  canvas.width = 660 * 2
  canvas.height = 540 * 2
  const ctx = canvas.getContext('2d', { alpha: false })
  ctx.scale(2, 2)

  // A constant seed keeps the dust around the knot in the same place.
  let seed = 31
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  // A trefoil's centreline, tilted to leave space for the three labels.
  function position(t) {
    const x = 1.115 * sin(t) + 2 * sin(2 * t)
    const y = 1.115 * cos(t) - 2 * cos(2 * t)
    const z = -1.18 * sin(3 * t)
    const v = cos(-0.02) * y + sin(-0.02) * z
    const w = sin(-0.02) * y - cos(-0.02) * z
    const u = cos(0.16) * x + sin(0.16) * w
    return [
      cos(0.27) * u + sin(0.27) * v,
      -sin(0.27) * u + cos(0.27) * v,
      -sin(0.16) * x + cos(0.16) * w,
    ]
  }

  function unit(v) {
    const length = hypot(...v)
    return v.map((x) => x / length)
  }

  ctx.fillStyle = '#fff'
  function dot(x, y, r, alpha) {
    ctx.globalAlpha = Math.max(0.06, Math.min(1, alpha))
    ctx.beginPath()
    ctx.arc(x, y, r, 0, PI * 2)
    ctx.fill()
  }

  // Sweep a circle perpendicular to the tangent. Twist the rows of dots
  // slightly to keep the pattern continuous around each bend.
  for (let i = 0; i < 844; i++) {
    const t = (2 * PI * i) / 844
    const centre = position(t)
    const [tx, ty, tz] = unit(position(t + 0.0001).map((p, k) => p - centre[k]))
    const [ux, uy] = unit([ty, -tx])
    const [vx, vy] = [uy * tz, -ux * tz]
    for (let j = 0; j < 108; j++) {
      const a = (2 * PI * j) / 108 + 0.6 * sin(3 * t)
      const nx = ux * cos(a) + vx * sin(a)
      const ny = uy * cos(a) + vy * sin(a)
      const nz = (ux * ty - uy * tx) * sin(a)
      const x = 328 + 65 * (centre[0] + 0.714 * nx)
      const y = 286 + 65 * (centre[1] + 0.714 * ny)
      const shade = ny - 0.5 * nx - 0.15 * nz
      dot(
        x,
        y,
        0.94 + 0.15 * shade,
        0.68 + 0.31 * centre[2] + 0.27 * shade + 0.17 * nz,
      )
      if (random() < 0.09) {
        const d = (random() - 0.2) ** 3 * 115
        dot(x + nx * d, y + ny * d, 0.4 + random() * 0.63, random() * 0.53)
      }
    }
  }
  return canvas.toDataURL('image/webp', 0.88).split(',')[1]
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const image = await page.evaluate(drawKnot)
  writeFileSync('public/assets/trefoil.webp', Buffer.from(image, 'base64'))
} finally {
  await browser.close()
}
