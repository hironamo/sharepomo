// sw.js
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

// バックグラウンド通知を受信・表示する処理
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            const appClient = clientList.find(client => client.url.startsWith(self.registration.scope));
            if (appClient) return appClient.focus();
            return clients.openWindow(new URL('index.html', self.registration.scope).href);
        })
    );
});

