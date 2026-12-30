/* خدمة التخزين المؤقت: الموقع يفتح أسرع وبيشتغل من غير نت للي اتفتح قبل كده.
   لو غيّرت ملفات الموقع، غيّر رقم VERSION عشان الطلبة ياخدوا التحديث فوراً. */
const VERSION = "v34";
const SHELL = "rd-shell-" + VERSION, RUNTIME = "rd-run-" + VERSION;
const FILES = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SHELL && k !== RUNTIME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range")) return;
  const same = u.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;   // فايربيس ويوتيوب ودرايف: على النت دايماً
  e.respondWith(
    caches.match(r, { ignoreSearch: false }).then((hit) => {
      const net = fetch(r).then((res) => {
        if (res && (res.status === 200 || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(same && FILES.some((f) => u.pathname.endsWith(f.replace("./", "")) ) ? SHELL : RUNTIME).then((c) => c.put(r, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit || (r.mode === "navigate" ? caches.match("index.html") : Response.error()));
      return hit || net;   // من الكاش فوراً، وبيتحدّث في الخلفية للمرة الجاية
    })
  );
});