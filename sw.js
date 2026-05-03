const CACHE = 'taskmate-v1';
const ASSETS = ['/', '/index.html', '/manifest.json', '/icon-192.png', '/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('/index.html')))
  );
});

// Background periodic check for reminders
self.addEventListener('periodicsync', e => {
  if (e.tag === 'taskmate-reminder') {
    e.waitUntil(checkAndNotify());
  }
});

async function checkAndNotify() {
  const clients = await self.clients.matchAll();
  if (clients.length > 0) return; // App is open, it handles its own notifications

  // Read tasks from IndexedDB or postMessage to client
  // Since we use localStorage, we notify via push when app is closed
  self.registration.showNotification('TaskMate Reminder', {
    body: 'You have pending tasks. Open TaskMate to check.',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    actions: [{ action: 'open', title: 'Open TaskMate' }],
    tag: 'taskmate-reminder',
    renotify: true
  });
}

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(clients => {
      if (clients.length > 0) return clients[0].focus();
      return self.clients.openWindow('/');
    })
  );
});

self.addEventListener('push', e => {
  if (!e.data) return;
  const data = e.data.json();
  e.waitUntil(
    self.registration.showNotification(data.title || 'TaskMate', {
      body: data.body || 'You have a pending task!',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [200, 100, 200],
      tag: 'taskmate-push'
    })
  );
});
