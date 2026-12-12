import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { chromium } from 'playwright-core'

const channel = process.env.BROWSER_CHANNEL || 'msedge'
const browser = await chromium.launch({ channel })
const runs = { static: [], dynamic: [] }

async function measure(variant) {
  const page = await browser.newPage()
  try {
    const session = await page.context().newCDPSession(page)
    await session.send('Performance.enable')
    const scripts = []
    page.on('request', (request) => {
      if (request.resourceType() === 'script') scripts.push(request.url())
    })
    const url = new URL(
      '../../public/bundle-optimization/' + variant + '/index.html',
      import.meta.url
    )
    await page.goto(url.href)
    const { metrics } = await session.send('Performance.getMetrics')
    const scriptMs = metrics.find((metric) => metric.name === 'ScriptDuration').value * 1000
    assert.equal(scripts.length, 1)
    const previewMs = await page.evaluate(async () => {
      const button = document.querySelector('button')
      const start = performance.now()
      await button.onclick()
      return performance.now() - start
    })
    assert.equal(await page.locator('output .katex').count(), 1)
    assert.equal(scripts.length, variant === 'dynamic' ? 2 : 1)
    const sizes = await Promise.all(
      scripts.map(async (src) => gzipSync(await readFile(new URL(src))).length)
    )
    return { initialBytes: sizes[0], previewBytes: sizes[1] ?? 0, scriptMs, previewMs }
  } finally {
    await page.close()
  }
}

try {
  for (let round = 0; round < 7; round++) {
    const order = round % 2 ? ['dynamic', 'static'] : ['static', 'dynamic']
    for (const variant of order) runs[variant].push(await measure(variant))
  }
  const summary = {}
  for (const [variant, samples] of Object.entries(runs)) {
    const median = (key) => samples.map((sample) => sample[key]).sort((a, b) => a - b)[3]
    const initial = median('initialBytes')
    const preview = median('previewBytes')
    summary[variant] = {
      initialKiB: initial / 1024,
      previewKiB: preview / 1024,
      totalKiB: (initial + preview) / 1024,
      scriptMs: median('scriptMs'),
      previewMs: median('previewMs'),
    }
  }
  const environment = {
    node: process.version,
    platform: process.platform,
    arch: process.arch,
    channel,
    browser: browser.version(),
  }
  console.log(JSON.stringify({ environment, summary, runs }, null, 2))
} finally {
  await browser.close()
}
