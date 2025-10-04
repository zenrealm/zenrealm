const DYNAMIC_CACHE_NAME = 'zenrealm-dynamic-cache-v1';

self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  console.log('Service Worker: Activating...');
  // Clean up old caches
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== DYNAMIC_CACHE_NAME).map(name => caches.delete(name))
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', event => {
  const { request } = event;

  // Don't cache API requests to WordPress, Gemini, or other external APIs.
  if (request.url.includes('api.zenrealm.online') || request.url.includes('googleapis.com')) {
    event.respondWith(fetch(request));
    return;
  }
  
  event.respondWith(
    caches.match(request).then(cachedResponse => {
      // Return from cache if available.
      if (cachedResponse) {
        return cachedResponse;
      }

      // Otherwise, fetch from network, cache, and return.
      return fetch(request).then(
        response => {
          // Check if we received a valid response to cache.
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          const responseToCache = response.clone();
          caches.open(DYNAMIC_CACHE_NAME)
            .then(cache => {
              cache.put(request, responseToCache);
            });
          
          return response;
        }
      ).catch(err => {
        // Handle network errors for navigation requests if an offline page is available.
        console.error('Service Worker: Fetch failed; returning offline page if available.', err);
      });
    })
  );
});
