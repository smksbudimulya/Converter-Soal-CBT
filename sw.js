// Cache: ambil dari internet dulu, pakai salinan saat offline
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||u.host==='cdnjs.cloudflare.com'))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('cbt-v1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
