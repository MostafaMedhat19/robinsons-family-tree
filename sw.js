const CACHE = 'robinsons-v3';
const FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "icon-192.png",
 "icon-512.png",
 "icon-maskable-512.png",
 "apple-touch-icon.png",
 "fonts/fonts.css",
 "fonts/07dabb19b1.woff2",
 "fonts/23a9b2dc30.woff2",
 "fonts/262dc1c4de.woff2",
 "fonts/2a7acbaee9.woff2",
 "fonts/4c3ad68694.woff2",
 "fonts/5a66f8ceb7.woff2",
 "fonts/7dd5730226.woff2",
 "fonts/a5cea5fc45.woff2",
 "fonts/dc01825879.woff2",
 "fonts/efef4d9d61.woff2",
 "fonts/f3e17e0bf4.woff2",
 "fonts/f63dc2fe9b.woff2",
 "thumbs/ChatGPT_Image_Nov_28__2026__09_50_36_PM.webp",
 "thumbs/Chubby_Character_in_Futuristic_Armchair.webp",
 "thumbs/Gemini_Generated_Image_4qamdc4qamdc4qam.webp",
 "thumbs/Gemini_Generated_Image_5z234x5z234x5z23.webp",
 "thumbs/Gemini_Generated_Image_6lhu816lhu816lhu.webp",
 "thumbs/Gemini_Generated_Image_8txtdt8txtdt8txt.webp",
 "thumbs/Gemini_Generated_Image_9k4sa19k4sa19k4s.webp",
 "thumbs/Gemini_Generated_Image_i0akqvi0akqvi0ak.webp",
 "thumbs/Gemini_Generated_Image_k4dxx2k4dxx2k4dx.webp",
 "thumbs/Gemini_Generated_Image_npwtfvnpwtfvnpwt.webp",
 "thumbs/Gemini_Generated_Image_so8l6gso8l6gso8l.webp",
 "thumbs/Gemini_Generated_Image_xrwou5xrwou5xrwo.webp",
 "thumbs/Playful_Puppet_Presentation__1_.webp",
 "thumbs/bg.webp",
 "ChatGPT%20Image%20Nov%2028,%202026,%2009_50_36%20PM.png",
 "Chubby%20Character%20in%20Futuristic%20Armchair.png",
 "Gemini_Generated_Image_4qamdc4qamdc4qam.png",
 "Gemini_Generated_Image_5z234x5z234x5z23.png",
 "Gemini_Generated_Image_6lhu816lhu816lhu.png",
 "Gemini_Generated_Image_8txtdt8txtdt8txt.png",
 "Gemini_Generated_Image_9k4sa19k4sa19k4s.png",
 "Gemini_Generated_Image_i0akqvi0akqvi0ak.png",
 "Gemini_Generated_Image_k4dxx2k4dxx2k4dx.png",
 "Gemini_Generated_Image_npwtfvnpwtfvnpwt.png",
 "Gemini_Generated_Image_so8l6gso8l6gso8l.png",
 "Gemini_Generated_Image_xrwou5xrwou5xrwo.png",
 "Grand%20Robinson%20Entrance%20Staircase.png",
 "Playful%20Puppet%20Presentation%20(1).png",
 "WhatsApp%20Video%202026-11-28%20at%2011.28.20%20PM.mp4"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      const range = req.headers.get('range');
      if (!range) return hit;
      const buf = await hit.arrayBuffer();
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      const start = m[1] ? parseInt(m[1], 10) : 0;
      const end = m[2] ? Math.min(parseInt(m[2], 10), buf.byteLength - 1) : buf.byteLength - 1;
      return new Response(buf.slice(start, end + 1), { status: 206, headers: {
        'Content-Type': hit.headers.get('Content-Type') || 'video/mp4',
        'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
        'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
    }
    try { return await fetch(req); } catch (_) { return (await cache.match('index.html')) || Response.error(); }
  })());
});
