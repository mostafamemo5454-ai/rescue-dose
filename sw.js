/* خدمة التخزين المؤقت: الموقع يفتح أسرع وبيشتغل من غير نت للي اتفتح قبل كده.
   لو غيّرت ملفات الموقع، غيّر رقم VERSION عشان الطلبة ياخدوا التحديث فوراً. */
const VERSION = "v55";
const SHELL = "rd-shell-" + VERSION, RUNTIME = "rd-run-" + VERSION;
const FILES = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(SHELL)
      .then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== SHELL && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range")) return;

  const same = u.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;   // فايربيس ويوتيوب ودرايف: على النت دايماً

  // الملفات الأساسية (shell): network-first عشان التحديثات توصل فوراً
  const isShellFile = same && FILES.some((f) => u.pathname.endsWith(f.replace("./", "")));

  if (isShellFile) {
    e.respondWith(
      fetch(r)
        .then((res) => {
          if (res && (res.status === 200 || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(SHELL).then((c) => c.put(r, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(r).then((hit) => hit || (r.mode === "navigate" ? caches.match("index.html") : Response.error())))
    );
    return;
  }

  // باقي الملفات: cache-first مع تحديث في الخلفية
  e.respondWith(
    caches.match(r, { ignoreSearch: false }).then((hit) => {
      const net = fetch(r).then((res) => {
        if (res && (res.status === 200 || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(RUNTIME).then((c) => c.put(r, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit || Response.error());
      return hit || net;
    })
  );
});