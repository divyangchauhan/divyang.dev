import { env } from 'node:process'

export default {
  // Keep the port 3001 preview cache separate from default builds.
  distDir: env.HERO_VARIANT === 'layers' ? '.next-layers' : '.next',
}
