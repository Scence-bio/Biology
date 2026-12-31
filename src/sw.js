// Keeps the pages and pictures somebody has opened, so that they open without a connection too.
// build.mjs writes the version and the list of files into it.
const PAGES = 'bioguide-__VERSION__'
const PICTURES = 'bioguide-pictures-__PICTURES__'
const SHELL = __SHELL__

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('bioguide-') && key !== PAGES && key !== PICTURES) await caches.delete(key)
      await self.clients.claim()
      // The page that brought this worker was loaded without it.
      const cache = await caches.open(PAGES)
      for (const client of await self.clients.matchAll({ type: 'window' })) await cache.add(client.url).catch(() => {})
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (request.mode === 'navigate') event.respondWith(page(request))
  else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') event.respondWith(kept(PICTURES, request))
  else if (url.origin !== location.origin) return
  else if (/^\/(pictures|people|icons)\//.test(url.pathname)) event.respondWith(kept(PICTURES, request))
  else if (/^\/(style\.css|app\.js|search\.json)$/.test(url.pathname)) event.respondWith(kept(PAGES, request))
})

// Whatever the network says about a page counts, a redirect as well. The kept one is only for the time without it.
async function page(request) {
  const cache = await caches.open(PAGES)
  try {
    const response = await fetch(request)
    if (response.ok) cache.put(request, response.clone())
    return response
  } catch (error) {
    const base = (new URL(request.url).pathname.match(/^\/(ar|en)\//) || ['/'])[0]
    const old = (await cache.match(request, { ignoreSearch: true })) || (await cache.match(base)) || (await cache.match('/'))
    if (old) return old
    throw error
  }
}

async function kept(name, request) {
  const cache = await caches.open(name)
  const old = await cache.match(request)
  if (old) return old
  const response = await fetch(request)
  if (response.ok) cache.put(request, response.clone())
  return response
}
