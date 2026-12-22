// Strips hidden files and source maps from the build output and adds a copy of
// index.html as 404.html so GitHub Pages serves the app on deep links.
import { copyFileSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

const dist = fileURLToPath(new URL('../dist', import.meta.url))
clean(dist)

const client = join(dist, 'client')
const index = join(client, 'index.html')
if (existsSync(index)) copyFileSync(index, join(client, '404.html'))
