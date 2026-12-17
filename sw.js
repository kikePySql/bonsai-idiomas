// La app se mudó a /pasaporte-idiomas/. Este archivo solo retira la versión vieja que quedó guardada en los celulares.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true })).then(v => Promise.all(v.filter(c => c.url.includes('/bonsai-idiomas/')).map(c => c.navigate(c.url).catch(() => {}))))));
