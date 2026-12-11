/* Sertal Web Push. No offline caching and no credentials are stored here. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{let data={};try{data=event.data?.json()||{};}catch{}const title=String(data.title||'سرتال').slice(0,100);event.waitUntil(self.registration.showNotification(title,{body:String(data.body||'پیام تازه از سرتال').slice(0,500),tag:String(data.tag||'sertal-message').slice(0,100),dir:'rtl',lang:'fa',data:{url:self.registration.scope},renotify:false}));});
self.addEventListener('notificationclick',event=>{event.notification.close();const url=self.registration.scope;event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async clients=>{const existing=clients.find(c=>c.url.startsWith(url));if(existing){await existing.focus();return;}return self.clients.openWindow(url);}));});
