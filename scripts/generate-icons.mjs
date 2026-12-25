import { writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { mark } from '../src/brand.js'

function icon(radius, scale) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="#244dff"/>
  <path fill="white" transform="translate(32 32) scale(${scale}) translate(-19 -17)" d="${mark}"/>
</svg>`
}

const svg = icon(14, 1.27)
writeFileSync('public/favicon.svg', svg)

function raster(source, size) {
  return sharp(Buffer.from(source)).resize(size, size).png()
}
const icoParts = {
  16: await raster(svg, 16).toBuffer(),
  32: await raster(svg, 32).toBuffer(),
}
writeFileSync('public/favicon-32.png', icoParts[32])
for (const [size, file] of [
  [180, 'apple-touch-icon'],
  [192, 'icon-192'],
  [512, 'icon-512'],
]) {
  await raster(icon(0, 1.27), size).toFile(`public/${file}.png`)
}
await raster(icon(0, 1), 512).toFile('public/icon-maskable-512.png')

// Pack 16px and 32px into an .ico. Modern browsers accept PNG-compressed
// entries inside the container, so the PNG bytes go in verbatim.
const blobs = [16, 32].map((size) => ({ size, png: icoParts[size] }))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0) // reserved
header.writeUInt16LE(1, 2) // type: icon
header.writeUInt16LE(blobs.length, 4)

let offset = header.length + 16 * blobs.length
const directory = blobs.map(({ size, png }) => {
  const entry = Buffer.alloc(16)
  entry.writeUInt8(size, 0) // width (0 means 256)
  entry.writeUInt8(size, 1) // height
  entry.writeUInt8(0, 2) // palette size
  entry.writeUInt8(0, 3) // reserved
  entry.writeUInt16LE(1, 4) // colour planes
  entry.writeUInt16LE(32, 6) // bits per pixel
  entry.writeUInt32LE(png.length, 8)
  entry.writeUInt32LE(offset, 12)
  offset += png.length
  return entry
})

writeFileSync(
  'public/favicon.ico',
  Buffer.concat([header, ...directory, ...blobs.map((b) => b.png)]),
)
console.log('wrote public/favicon.ico')
