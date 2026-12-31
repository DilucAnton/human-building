const name27='planner27-v1'
self.oninstall=e=>e.waitUntil(caches.open(name27).then(c=>c.addAll(['./','book.js','192.png','512.png','manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(name27).then(async c=>{
 const key=e.request.mode==='navigate'?'./':e.request
 try{const r=await fetch(e.request);if(r.ok)return r;return await c.match(key)||r}catch{return await c.match(key)||Response.error()}
 }))
}
