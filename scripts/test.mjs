// Serve only the static output on a random loopback port, then test with local Chrome.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile, readdir, stat } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import { chromium } from 'playwright-core'

const root = resolve('dist')
const mime = {
  '.js': 'text/javascript',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname
    const file = join(root, path, path.endsWith('/') ? 'index.html' : '')
    const bytes = await readFile(file)
    res.writeHead(200, {
      'Content-Type': mime[extname(file)] || 'application/octet-stream',
      'Content-Length': bytes.length,
    })
    res.end(bytes)
  } catch {
    try {
      const notFound = await readFile(join(root, '404.html'))
      res.writeHead(404, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': notFound.length,
      })
      res.end(notFound)
    } catch {
      res.writeHead(404).end()
    }
  }
})
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const origin = 'http://127.0.0.1:' + server.address().port
const proxyUrl = process.env.HTTP_PROXY || process.env.HTTPS_PROXY
const browser = await chromium
  .launch({
    channel: 'chrome',
    headless: true,
    ...(proxyUrl ? { proxy: { server: proxyUrl, bypass: '127.0.0.1,localhost' } } : {}),
  })
  .catch((e) => {
    server.close()
    throw e
  })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.setDefaultTimeout(5000)
  const errors = []
  let allow404 = false
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400 && !(allow404 && r.status() === 404)) errors.push(r.url())
  })
  await page.route('**/*', (route) =>
    route
      .request()
      .url()
      .startsWith(origin + '/')
      ? route.continue()
      : route.abort(),
  )
  const go = async (route) => {
    const res = await page.goto(origin + route)
    await page.evaluate(() => document.fonts.ready)
    return res
  }
  const viewport = async (width, height = 860) => {
    await page.setViewportSize({ width, height })
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
      'Overflow ' + page.url() + ' at ' + width,
    )
  }
  const assertImageAttrs = async (label) => {
    assert.ok(
      await page.evaluate(() =>
        Array.from(document.images).every(
          (el) => el.hasAttribute('width') && el.hasAttribute('height'),
        ),
      ),
      label + ' has image missing width/height attributes',
    )
  }

  const projects = await readdir(join(root, 'projects'))
  const works = page.locator('.project:visible')
  const selected = (key) => page.locator('[data-filter="' + key + '"]')
  await go('/')
  assert.equal(await page.locator('.project').count(), projects.length)
  assert.equal(await works.count(), 9)
  await assertImageAttrs('home')

  // SEO & favicon metadata
  assert.equal(await page.locator('link[rel="icon"]').getAttribute('type'), 'image/svg+xml')
  assert.ok(await page.locator('meta[property="og:image"]').getAttribute('content'))
  assert.equal(
    await page.locator('meta[name="twitter:card"]').getAttribute('content'),
    'summary_large_image',
  )

  for (const width of [320, 375, 390, 550, 600, 720, 768, 900, 1024, 1440, 1920]) {
    await viewport(width)
    assert.ok(
      await page.locator('.filters').evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      'filters too wide at ' + width,
    )
  }
  await viewport(1280)
  await page.locator('.actions .primary').click()
  await page.waitForURL('**/#projects')
  await selected('skylark').click()
  assert.equal(await works.count(), await page.locator('.project[data-type="skylark"]').count())
  await selected('tools').click()
  await page.locator('#more').click()
  const toolsCount = await page.locator('.project[data-type="tools"]').count()
  assert.equal(await works.count(), toolsCount)
  await works.last().click()
  await page.waitForURL('**/projects/*/')
  await page.locator('#back').click()
  await page.waitForURL('**/?category=tools#projects')
  await page.waitForSelector('[data-filter="tools"][aria-pressed=true]')
  assert.equal(await works.count(), toolsCount)

  // Verify popstate syncs filter when pressing browser Back to previous category
  await page.goBack()
  await page.waitForURL('**/?category=skylark#projects')
  await page.waitForSelector('[data-filter="skylark"][aria-pressed=true]')
  assert.equal(await works.count(), await page.locator('.project[data-type="skylark"]').count())

  await selected('all').click()
  await page.locator('#view').click()
  assert.equal(await works.count(), projects.length)
  assert.ok(page.url().includes('view=list'))
  await viewport(360)
  await page.locator('#view').click()
  assert.equal(await works.count(), 9)
  assert.ok(!page.url().includes('view=list'))
  await selected('games').click()
  assert.equal(await page.locator('.project:visible:not([data-type="games"])').count(), 0)
  await selected('lab').click()
  assert.equal(await page.locator('.project:visible:not([data-type="lab"])').count(), 0)

  // Verify all 5 bespoke homepage bands + sticky section quick-nav + Tools above Games order
  assert.equal(await page.locator('#section-nav [data-section-link]').count(), 6)
  assert.ok(
    await page.evaluate(() => {
      const tools = document.getElementById('tools')
      const games = document.getElementById('games')
      return Boolean(
        tools && games && tools.compareDocumentPosition(games) & Node.DOCUMENT_POSITION_FOLLOWING,
      )
    }),
    'Tools section should appear above Games section',
  )
  assert.equal(await page.locator('.commit-grid .commit-card').count(), 5)
  assert.equal(await page.locator('.orbit-hub').count(), 1)
  assert.equal(await page.locator('.orbit-node').count(), 5)
  assert.equal(
    await page.locator('.games-grid .game-card').count(),
    await page.locator('.project[data-type="games"]').count(),
  )
  assert.equal(
    await page.locator('.tools-grid .tool-tile').count(),
    await page.locator('.project[data-type="tools"]').count(),
  )
  assert.equal(
    await page.locator('.lab-grid .lab-card').count(),
    await page.locator('.project[data-type="lab"]').count(),
  )
  await page.locator('[data-bench="macos"]').click()
  assert.ok((await page.locator('.tool-tile:visible').count()) > 0)
  await page.locator('[data-bench="all"]').click()

  await page.locator('[data-subfilter="public"]').click()
  assert.equal(
    await page.locator('.project:visible[data-public="0"]').count(),
    0,
    'public subfilter leaked unreleased project',
  )
  await page.locator('[data-subfilter="all"]').click()

  // Search modal: keyboard navigation, clear button, shortcut guard, focus restore
  await viewport(1280)
  await page.locator('.site-header [data-search]').click()
  const search = page.locator('#search input')
  await search.fill('无此项目123456')
  assert.ok(await page.locator('.none').isVisible())
  await page.locator('#clear-search').click()
  assert.equal(await search.inputValue(), '')
  assert.equal(await page.locator('#search a:visible').count(), projects.length)
  await search.fill('未发布')
  assert.equal(
    await page.locator('#search a:visible').count(),
    await page.locator('.card-meta .status').filter({ hasText: '未发布' }).count(),
  )
  await search.press('Escape')
  assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute('data-search')), true)

  // ArrowDown selects 2nd item and Enter opens it
  await page.keyboard.press('/')
  await search.fill('云雀')
  const secondHref = await page.locator('#search a:visible').nth(1).getAttribute('href')
  await search.press('ArrowDown')
  assert.equal(await page.locator('#search a:visible').nth(1).getAttribute('aria-selected'), 'true')
  await search.press('Enter')
  await page.waitForURL('**' + secondHref)

  // Direct search for PureListen -> lightbox caption, image click doesn't close, focus restores
  await page.keyboard.press('/')
  await search.fill('PureListen')
  await search.press('Enter')
  await page.waitForURL('**/projects/purelisten/')
  assert.equal(await page.locator('.edition-badge').textContent(), 'Android 版未发布')
  await page.locator('.zoom-in').click()
  assert.ok(await page.locator('#lightbox').isVisible())
  assert.ok((await page.locator('#lightbox figcaption').textContent())?.includes('独占输出'))
  await page.locator('#lightbox img').click()
  assert.ok(await page.locator('#lightbox').isVisible(), 'clicking enlarged image closed lightbox')
  await page.keyboard.press('Escape')
  assert.equal(
    await page.evaluate(() => document.activeElement?.classList.contains('zoom-in')),
    true,
  )

  // Clickable tag opens search pre-filtered with tag text
  const firstTag = (await page.locator('.feature .tag').first().textContent())?.trim()
  await page.locator('.feature .tag').first().click()
  assert.ok(await page.locator('#search').isVisible())
  assert.equal(await search.inputValue(), firstTag)
  await page.keyboard.press('Escape')

  // Theme toggle, theme-color meta, and dark-mode accent contrast fix
  await page.locator('#theme').click()
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), '#10192c')

  // Verify non-deep skin dark-mode --accent actually overrides inline --accent-base
  await go('/projects/voice/')
  const darkAliasColor = await page
    .locator('.feature .alias')
    .evaluate((el) => getComputedStyle(el).color)
  await page.locator('#theme').click()
  const lightAliasColor = await page
    .locator('.feature .alias')
    .evaluate((el) => getComputedStyle(el).color)
  assert.notEqual(
    darkAliasColor,
    lightAliasColor,
    'dark-mode accent failed to override light-mode accent on paper skin',
  )

  await page.locator('a[href="/about/"]').click()
  await page.waitForURL('**/about/')
  await assertImageAttrs('about')
  await viewport(320)
  await page.locator('a[href="/?category=skylark#projects"]').click()
  await page.waitForSelector('[data-filter="skylark"][aria-pressed=true]')
  await page.locator('.site-header [data-search]').click()
  await page.keyboard.press('Escape')

  // Verify ?view=list restores list view cleanly on fresh load
  await go('/?category=tools&view=list#projects')
  await page.waitForSelector('#works.as-list')

  // Verify custom 404 page
  allow404 = true
  const res404 = await go('/nonexistent-route/')
  assert.equal(res404?.status(), 404)
  assert.ok((await page.locator('h1').textContent())?.length)
  for (const width of [320, 1280]) await viewport(width)
  await page.locator('main [data-search]').click()
  assert.ok(await page.locator('#search').isVisible())
  await page.keyboard.press('Escape')
  allow404 = false

  // Verify prefers-color-scheme: dark on fresh context without localStorage
  const darkCtx = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce' })
  const darkPage = await darkCtx.newPage()
  await darkPage.goto(origin + '/')
  assert.equal(await darkPage.locator('html').getAttribute('data-theme'), 'dark')
  assert.equal(
    await darkPage.locator('meta[name="theme-color"]').getAttribute('content'),
    '#10192c',
  )
  await darkCtx.close()

  let repos = 0
  for (const id of projects) {
    await go('/projects/' + id + '/')
    for (const width of [320, 390, 820, 1280]) await viewport(width)
    assert.ok(await page.locator('h1').textContent())
    assert.equal(await page.locator('nav.crumb').count(), 1, id + ' missing nav.crumb')
    assert.equal(await page.locator('nav.siblings').count(), 1, id + ' missing nav.siblings')
    assert.equal(await page.locator('.motif').count(), 1, id + ' missing project motif')
    assert.equal(await page.locator('.started-pill').count(), 1, id + ' missing started date pill')
    assert.ok((await page.locator('.specs-bar .spec-item').count()) >= 3, id + ' missing specs')
    assert.equal(
      await page.locator('.bespoke-stage[data-showcase="' + id + '"]').count(),
      1,
      id + ' missing bespoke interactive showcase',
    )
    assert.ok(
      await page.locator('.bespoke-stage[data-showcase="' + id + '"]').isVisible(),
      id + ' bespoke showcase not visible',
    )
    assert.ok(
      (await page.locator('.stack-ribbon .tech-cloud li').count()) >= 3,
      id + ' missing tech stack ribbon',
    )
    assert.ok(
      await page.evaluate(() =>
        Array.from(document.images).every(
          (el) =>
            el.hasAttribute('width') &&
            el.hasAttribute('height') &&
            (el.loading === 'lazy' || (el.complete && el.naturalWidth > 0)),
        ),
      ),
      id + ' missing an image or width/height',
    )
    const repo = page.locator('.destinations a[href^="https://github.com/Halo0sama/"]')
    const draft = await page.locator('.platform .status').filter({ hasText: '未发布' }).count()
    assert.equal(await repo.count(), 1 - draft, id)
    repos += await repo.count()
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.pathname))
    for (const link of new Set(links)) await stat(join(root, link, 'index.html'))
  }
  assert.deepEqual(errors, [])
  console.log(
    'OK | ' +
      projects.length +
      ' project pages, ' +
      repos +
      ' repositories | navigation, orbit, games hall, tools bench, popstate, 404, layout, links, search a11y, tags, lightbox, dark theme',
  )
} finally {
  await browser.close()
  server.close()
}
