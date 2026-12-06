// SICOPE 1.0 · protótipo · service worker (offline)
const V='sicope-proto-v33';
const CORE=["./", "index.html", "manifest-c5.webmanifest", "icons/apple-touch-icon-c4.png", "icons/favicon-32-c4.png", "icons/icon-192-c4.png", "icons/icon-512-c4.png", "icons/icon-maskable-512-c4.png", "img/050bed26d6f49d0e2ce557e2ca7e9172.jpg", "img/073dab24c28d2a4c52bc5ce7db80f741.jpg", "img/165b50601fdd712c76a959c821cf1a68.png", "img/23e6847a01445fedfd073e6d6dc0da60.svg", "img/a2416730c195d9c9d78ef29c39b4ed3d.png", "img/298fe725101ab7515d3c90873ec4de29.png", "img/c908fc48302749ad19a8ab3c781a7f21.png", "img/ea7aabc3ac6119c33a4d3113fa68e536.png", "img/40330d23f312a436e159093b8224ee7c.png", "img/6405104432ab739cb823320792795a6b.png", "img/9fc3bf01a2a8c23e38084171b3c102c9.png", "img/9b69f3935f408c12e4111ffed802a502.png", "img/6e4f109c901f85402bb59161d26ea829.png", "img/423228eb30e4e1939371a035a0f312fb.svg", "img/4c3393e176243065b98589df68272c8a.svg", "img/logo-sicope-c3.png", "img/15f110530fcd7781f34f3153f627d203.png", "img/96130d7fd68b2d4997ddfa48075de7fd.png", "img/3b06ebd834f2cb846a43c22765842ac2.png", "img/44b55123ebad90266ae0135c9e1d01cb.png", "img/51e59fddc1d98c653f434f46ff6db5f8.png", "img/074f19a61aa52b1d5fba228117447d1f.png", "img/c1656392dc36a0417d71cd1ab152b092.png", "img/4f28ec142c1b7d4c2b2f62422acf816d.svg", "img/6d8ac9f9c88a0e6ddb7018c05e8f57b8.jpg", "img/6e7999cd6ecbd33b7a54fc49086a1952.svg", "img/7bfb804ccf00a3b2e6f3d5e90520ff15.jpg", "img/ae396f8c4e69db2f5c92e98c3dac7d75.svg", "img/d166273f487b262db8f23ec3f0de8e93.svg", "img/d9dde5c2f0e1cb78621ed21a3cd732a1.jpg", "img/dca505c6e2d775d9314217a9d0e0e016.svg", "img/e139ab133b72981eb7894cc0c3e620f8.jpg", "img/ef0884c99bae1032bc17ebbd5819b1f2.svg", "img/f247b5ac615273c8b3e3fdd11381c78c.svg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('./',cp));return res}).catch(()=>caches.match('./')));return}
  if(/\.webmanifest$|\/icons\//.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));return}
 if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>m)))}
});
