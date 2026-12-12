import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import webpack from 'webpack'
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'

const source = fileURLToPath(new URL('.', import.meta.url))
const output = fileURLToPath(new URL('../../public/bundle-optimization/', import.meta.url))
const katex = fileURLToPath(new URL('../../node_modules/katex/', import.meta.url))
await mkdir(output, { recursive: true })
const template = await readFile(source + 'index.html', 'utf8')
const styles = await postcss([tailwind({ base: source })]).process(
  '@import "tailwindcss" source(none); @source "./index.html";',
  { from: source + 'demo.css' }
)
await writeFile(output + 'demo.css', styles.css)
await cp(katex + 'dist/katex.min.css', output + 'katex.min.css')
await cp(katex + 'dist/fonts', output + 'fonts', { recursive: true })
await cp(katex + 'LICENSE', output + 'LICENSE.txt')

for (const variant of ['static', 'dynamic']) {
  const path = output + variant
  const entry = source + variant + '.js'
  await new Promise((resolve, reject) => {
    webpack(
      { mode: 'production', entry, output: { path, filename: 'main.js', clean: true } },
      (error, stats) => {
        if (error) return reject(error)
        if (stats.hasErrors()) return reject(new Error(stats.toString('errors-only')))
        resolve()
      }
    )
  })
  const other = variant === 'static' ? 'dynamic' : 'static'
  const html = template.replaceAll('{{variant}}', variant).replaceAll('{{other}}', other)
  await writeFile(path + '/index.html', html)
}
