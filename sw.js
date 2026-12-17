const key='pocket-gym-v1'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','plan.js','gym.js','app.webmanifest','muscles.webp','sport.css?v=pal3','sport.js?v=pal3','theme.js?v=3','templates.json','inter-latin-wght-normal.woff2'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(clients.claim())
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(key).then(async c=>{
   try{
    const res=await fetch(r,{cache:'no-cache'})
    if(res.ok){await c.put(r,res.clone());return res}
    return await c.match(r)||res
   }catch{return await c.match(r)||(r.mode==='navigate'&&await c.match('./'))||Response.error()}
 }))
}
