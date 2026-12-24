/* =====================================================
   جرعة إنقاذ - app.js
   الجزء الأول (CONFIG) هو اللي بتعدّل فيه: الاسم، الرقم، اللينكات، المواد والمحتوى.

   إزاي تضيف محتوى:
   - محاضرة أو امتحان: ارفع الـ PDF في فولدر  pdfs/<id المادة>/  وضيف سطر في lectures أو exams.
       مثال: pdfs/python/lecture1.pdf  ->  { file: "lecture1.pdf", title: { ar: "...", en: "..." } }
   - فيديو: ضيف سطر في videos بلينك يوتيوب أو جوجل درايف:
       { url: "https://youtu.be/XXXXXXXXXXX", title: { ar: "...", en: "..." }, desc: { ar: "...", en: "..." } }
   - desc اختياري في أي عنصر.
   - خلّي أسماء الملفات small letters وبدون مسافات (GitHub حساس للحروف).
   ===================================================== */
const CONFIG = {
  // مكان فولدرات المواد: "" = فولدرات المواد في أول الريبو (زي اللي على GitHub دلوقتي)، أو "pdfs/" لو حطيتهم جوه فولدر pdfs
  pdfBase: "",
  siteName: { ar: "جرعة إنقاذ 🔥🤯", en: "Rescue Dose 🔥🤯" },
  about: {
    ar: "مذاكرة سريعة قبل الامتحان: ملخصات وفيديوهات وامتحانات لكل المواد في مكان واحد، بشرح مبسط وملفات تتفرج عليها أو تحمّلها.",
    en: "Fast revision before the exam: summaries, videos and exams for every subject in one place, with simple explanations."
  },
  // أرقام التواصل: كل واحد بيظهر في قايمة الواتساب وقايمة الاتصال
  contacts: [
    { initials: "MK", name: { ar: "م. مصطفى خليفة", en: "Eng. Mostafa Khalifa" }, role: { ar: "صاحب الموقع", en: "Site owner" }, phone: "+20 102 233 8185" },
    { initials: "RT", name: { ar: "م. ريتاج", en: "Eng. Ritaj" }, role: { ar: "فريق الموقع", en: "Site team" }, phone: "+20 121 777 4549" }
  ],
  groupLink: "https://chat.whatsapp.com/ENWvAQMlGJBFU13mniUkZc",   // لينك مجتمع الواتساب (لو سيبته # الزراير بتختفي)
  // بيانات Firebase: سيبها فاضية لحد ما تجهزها (لو فاضية، التسجيل بيتحفظ على جهاز الطالب بس)
  firebase: { apiKey: "AIzaSyCn0M4R1EZXJ2TIvMmdULanDGePkEEfUsc", authDomain: "rescue-dose.firebaseapp.com", projectId: "rescue-dose", appId: "1:304682679394:web:c9bf482cad6b1156d3253b" },

  subjects: [
    {
      id: "itess", icon: "💻", c1: "#38bdf8", c2: "#6366f1",
      name: { ar: "IT Essentials", en: "IT Essentials" },
      desc: { ar: "الهاردوير والشبكات وأنظمة التشغيل والصيانة من الأساس.", en: "Hardware, networking, operating systems and troubleshooting from the ground up." },
      lectures: [
        { file: "Lectures_1-2_.pdf", title: { ar: "المحاضرات 1-2", en: "Lectures 1-2" } },
        { file: "Lectures_3-4_.pdf", title: { ar: "المحاضرات 3-4", en: "Lectures 3-4" } },
        { file: "Lectures_5-6_.pdf", title: { ar: "المحاضرات 5-6", en: "Lectures 5-6" } }
      ],
      videos: [],
      exams: []
    },
    {
      id: "python", icon: "🐍", c1: "#34d399", c2: "#facc15",
      name: { ar: "بايثون", en: "Python" },
      desc: { ar: "أساسيات البرمجة بلغة Python وتطبيقات عملية خطوة بخطوة.", en: "Programming basics with Python and hands-on practice, step by step." },
      lectures: [
        { file: "lecture_1_6.pdf", title: { ar: "المحاضرات 1-6", en: "Lectures 1-6" } },
        { file: "lecture_7_8.pdf", title: { ar: "المحاضرات 7-8", en: "Lectures 7-8" } }
      ],
      videos: [
        { url: "https://drive.google.com/file/d/1JA94stB25igvu_Ts_aC_-GJgDyPpaki4/view?usp=drive_link", title: { ar: "بايثون - الفيديو 1", en: "Python - Video 1" } },
        { url: "https://drive.google.com/file/d/1jYuuKrcb1h-0ccjfolbrRY41Ahgrt3SY/view?usp=drive_link", title: { ar: "بايثون - الفيديو 2", en: "Python - Video 2" } }
      ],
      exams: []
    },
    {
      id: "cyber", icon: "🛡️", c1: "#8b5cf6", c2: "#f43f5e",
      name: { ar: "الأمن السيبراني", en: "Cyber Security" },
      desc: { ar: "مقدمة في الأمن السيبراني: التهديدات والحماية وإزاي تأمّن بياناتك.", en: "Intro to cyber security: threats, protection and how to secure your data." },
      lectures: [
        { file: "lecture_1_7.pdf", title: { ar: "المحاضرات 1-7", en: "Lectures 1-7" } },
        { file: "lecture_8_12.pdf", title: { ar: "المحاضرات 8-12", en: "Lectures 8-12" } },
        { file: "nour.pdf", title: { ar: "سيناريو مستشفى النور (ملخص مرئي)", en: "Al-Nour scenario (visual summary)" } }
      ],
      videos: [
        { url: "https://drive.google.com/file/d/1yYSOvxfZzEOhRqjwQa6i1kolxYWwnw8d/view?usp=drive_link", title: { ar: "فيديو الأمن السيبراني 1", en: "Cyber Security video 1" } }
      ],
      exams: []
    },
    {
      id: "math", icon: "➗", c1: "#fb923c", c2: "#f43f5e",
      name: { ar: "الرياضيات", en: "Math" },
      desc: { ar: "قوانين وحلول مبسطة ومسائل متحلة علشان تفهم مش تحفظ.", en: "Simple laws and solved problems so you understand instead of memorizing." },
      lectures: [
        { file: "Lectures_1-2_.pdf", title: { ar: "المحاضرات 1-2", en: "Lectures 1-2" } },
        { file: "math_summary.pdf", title: { ar: "ملخص الرياضيات", en: "Math summary" } }
      ],
      videos: [],
      exams: []
    },
    {
      id: "physics", icon: "⚛️", c1: "#22d3ee", c2: "#3b82f6",
      name: { ar: "الفيزياء", en: "Physics" },
      desc: { ar: "الفكرة والقانون والمسألة، كل درس في ورقتين.", en: "The idea, the law and the problem: every lesson in two pages." },
      lectures: [
        { file: "lecture_1_8.pdf", title: { ar: "المحاضرات 1-8", en: "Lectures 1-8" } }
      ],
      videos: [
        { url: "https://drive.google.com/file/d/143Jw1mn7WQNweQzvLX3qCkhCfgz1o31_/view?usp=drive_link", title: { ar: "فيديو الفيزياء 1", en: "Physics video 1" } }
      ],
      exams: []
    },
    {
      id: "english", icon: "🔤", c1: "#f472b6", c2: "#fbbf24",
      name: { ar: "اللغة الإنجليزية", en: "English" },
      desc: { ar: "قواعد ومفردات وتدريبات علشان تعدّي الامتحان بثقة.", en: "Grammar, vocabulary and practice to pass your exam with confidence." },
      lectures: [],
      videos: [],
      exams: []
    }
  ]
};

/* =====================================================
   النصوص (عربي / إنجليزي)
   ===================================================== */
const I18N = {
  ar: {
    kicker: "⚡ ذاكر بسرعة · افهم أسرع · انجح", cta_start: "ابدأ الجرعة 🚀",
    st_subjects: "مواد", st_files: "ملف وفيديو", st_free: "مجاني",
    m1: "ذاكر بسرعة", m2: "افهم أسرع", m3: "انجح بتفوق",
    pick_title: "اختار مادتك", pick_sub: "كل مادة فيها محاضرات وفيديوهات وامتحانات.",
    open_subject: "افتح المادة", back: "الرئيسية",
    lectures: "المحاضرات", videos: "الفيديوهات", exams: "الامتحانات",
    sub_hint: "اختار القسم، وبعدها افتح الملف هنا أو حمّله على جهازك.",
    cta_contact: "تواصل معنا", contact_hint: "اتصل أو ابعتلنا على واتساب.",
    cta_feedback: "سيب رأيك في الموقع", feedback_hint: "تقييم وتعليق، رأيك يفرق.",
    cta_group: "جروب الواتساب", group_desc: "ادخل ناقش زمايلك واسأل.",
    search_ph: "ابحث بالاسم", btn_view: "مشاهدة الملف", btn_download: "تحميل PDF", btn_play: "شغّل الفيديو",
    btn_open: "فتح في صفحة جديدة", close: "إغلاق",
    viewer_hint: "لو الملف مش ظاهر على الموبايل، اضغط فتح في صفحة جديدة.",
    video_hint: "لو الفيديو مش بيشتغل هنا، اضغط فتح في صفحة جديدة.",
    no_results: "مفيش حاجة بالاسم ده.", empty_title: "لسه مفيش حاجة هنا", empty_desc: "هتتضاف قريباً.",
    contact_sub: "عندك سؤال، أو لقيت غلطة في ملف؟ ابعتلنا.",
    call: "اتصل بينا", whatsapp: "كلّمنا على واتساب", call_sub: "اختار مين تتصل بيه", wa_msg: "ابعت رسالة على واتساب",
    community: "مجتمع الدردشة على واتساب", community_sub: "ادخل ناقش زمايلك واسأل", c_who: "م. مصطفى خليفة · م. ريتاج", c_role: "فريق الموقع", wa_sub: "اختار مين تكلّمه",
    fb_title: "رأيك يهمنا", fb_sub: "قيّم الموقع واكتب تعليقك، وكل الطلبة بيشوفوه.", fb_name: "اسمك", fb_text: "تعليقك", fb_ph: "إيه عجبك؟ وإيه ممكن نحسّنه؟", fb_send: "نشر التعليق", fb_list: "آراء الطلبة",
    fb_empty: "لسه مفيش تعليقات. كن أول واحد يسيب رأيه 🔥", fb_thanks: "شكراً على رأيك 🔥", err_rating: "اختار عدد النجوم الأول.", err_wait: "استنى شوية قبل التعليق الجاي.",
    fb_form_title: "اكتب رأيك", fb_unit: "تقييم", fb_avg_none: "لسه مفيش تقييمات", fb_more: "عرض كل الآراء", fb_less: "عرض أقل", fb_as: "هتتنشر باسم", fb_loading: "بنحمّل الآراء…", act_wa: "ابعت رسالة", act_call: "اتصل الآن",
    p_student: "طالب في جرعة إنقاذ 🔥", p_verified: "طالب مسجّل", p_id: "رقم الطالب", p_days: "أيام معنا",
    p_sec: "السكشن", p_joined: "مسجل من",
    p_subjects: "تقدّمك في المواد", p_badges: "إنجازاتك", p_custom: "خصّص بروفايلك 🎨",
    p_lv: "المستوى", p_next: "فاضل {n} نقطة للمستوى {l}", p_copied: "اتنسخ رقم الطالب ✅", p_levelup: "مبروك! وصلت للمستوى {l} 🎉", p_newbadge: "إنجاز جديد اتفتح! 🏅",
    p_locked: "🔒 مقفول: ", p_open: "افتح المادة",
    lv1: "مستجد 🌱", lv2: "متحمس 🔥", lv3: "مجتهد 💪", lv4: "محترف ⚡", lv5: "نجم 🌟", lv6: "أسطورة 👑",
    b_first: "أول خطوة", bd_first: "افتح أول محاضرة",
    b_books: "دودة كتب", bd_books: "افتح 5 محاضرات",
    b_watch: "مشاهد", bd_watch: "شوف أول فيديو",
    b_solve: "حلّال", bd_solve: "علّم أول امتحان إنك حليته",
    b_subj: "خلّصت مادة", bd_subj: "خلّص مادة كاملة 100%",
    b_half: "نص الطريق", bd_half: "وصّل تقدّمك الكلي لـ 50%",
    b_week: "أسبوع معانا", bd_week: "كمّل 7 أيام مع الموقع",
    b_legend: "الأسطورة", bd_legend: "خلّص كل حاجة 100%",
    p_prog_lec: "المحاضرات اللي اتفتحت", p_prog_vid: "الفيديوهات اللي اتشافت", p_prog_exam: "الامتحانات اللي اتحلت",
    of_files: "من", files: "ملف", vid_word: "فيديو",
    btn_solve: "علّم إنه اتحل", btn_solved: "تم الحل ✓",
    p_logout: "تسجيل الخروج", p_login: "تسجيل الدخول",
    p_guest_name: "لسه مسجلتش", p_guest_desc: "سجّل بياناتك علشان تفتح المواد.",
    logged_out: "تم تسجيل الخروج",
    gate_title: "سجّل الأول علشان تدخل 👋", gate_sub: "اكتب بياناتك مرة واحدة بس، وبعدها كل المواد بتفتحلك.",
    f_first: "الاسم الأول", f_last: "الاسم الثاني", f_section: "السكشن", gate_go: "دخول", gate_back: "رجوع للرئيسية",
    gate_note: "بنسجّل الاسم والسكشن بس، علشان نعرف كام طالب بيستخدم الموقع.", g_free: "مجاني",
    err_empty: "املا كل الخانات الأول.", err_net: "حصلت مشكلة في الاتصال. اتأكد من النت وجرّب تاني.", welcome: "أهلاً يا",
    footer: "عمل م. مصطفى خليفة علشان طلبة الدفعة. لو الموقع فادك، شاركه مع زمايلك. 🔥", lang_btn: "EN"
  },
  en: {
    kicker: "⚡ Study fast · Understand faster · Pass", cta_start: "Start the dose 🚀",
    st_subjects: "Subjects", st_files: "Files and videos", st_free: "Free",
    m1: "Study fast", m2: "Understand faster", m3: "Ace it",
    pick_title: "Pick your subject", pick_sub: "Every subject has lectures, videos and exams.",
    open_subject: "Open subject", back: "Home",
    lectures: "Lectures", videos: "Videos", exams: "Exams",
    sub_hint: "Pick a section, then open the file here or download it.",
    cta_contact: "Contact us", contact_hint: "Call or message us on WhatsApp.",
    cta_feedback: "Leave your feedback", feedback_hint: "A rating and a comment.",
    cta_group: "WhatsApp group", group_desc: "Join to discuss and ask your classmates.",
    search_ph: "Search by name", btn_view: "View file", btn_download: "Download PDF", btn_play: "Play video",
    btn_open: "Open in new tab", close: "Close",
    viewer_hint: "If the file does not show on your phone, press Open in new tab.",
    video_hint: "If the video does not play here, press Open in new tab.",
    no_results: "Nothing matches that name.", empty_title: "Nothing here yet", empty_desc: "It will be added soon.",
    contact_sub: "Have a question, or found a mistake in a file? Message us.",
    call: "Call us", whatsapp: "Chat with us on WhatsApp", call_sub: "Choose who to call", wa_msg: "Send a WhatsApp message",
    community: "WhatsApp chat community", community_sub: "Join to chat with your classmates", c_who: "Eng. Mostafa Khalifa · Eng. Ritaj", c_role: "Site team", wa_sub: "Choose who to chat with",
    fb_title: "We want your opinion", fb_sub: "Rate the site and write a comment. Everyone can see it.", fb_name: "Your name", fb_text: "Your comment", fb_ph: "What did you like? What can we improve?", fb_send: "Post comment", fb_list: "Student feedback",
    fb_empty: "No comments yet. Be the first 🔥", fb_thanks: "Thanks for your feedback 🔥", err_rating: "Pick a star rating first.", err_wait: "Please wait a moment before the next comment.",
    fb_form_title: "Write your opinion", fb_unit: "ratings", fb_avg_none: "No ratings yet", fb_more: "Show all reviews", fb_less: "Show less", fb_as: "Will be posted as", fb_loading: "Loading reviews…", act_wa: "Send message", act_call: "Call now",
    p_student: "Rescue Dose student 🔥", p_verified: "Registered student", p_id: "Student ID", p_days: "Days with us",
    p_sec: "Section", p_joined: "Joined",
    p_subjects: "Your progress by subject", p_badges: "Achievements", p_custom: "Customize your profile 🎨",
    p_lv: "Level", p_next: "{n} XP to level {l}", p_copied: "Student ID copied ✅", p_levelup: "Level up! You reached level {l} 🎉", p_newbadge: "New achievement unlocked! 🏅",
    p_locked: "🔒 Locked: ", p_open: "Open subject",
    lv1: "Rookie 🌱", lv2: "Fired up 🔥", lv3: "Hard worker 💪", lv4: "Pro ⚡", lv5: "Star 🌟", lv6: "Legend 👑",
    b_first: "First step", bd_first: "Open your first lecture",
    b_books: "Bookworm", bd_books: "Open 5 lectures",
    b_watch: "Viewer", bd_watch: "Watch your first video",
    b_solve: "Solver", bd_solve: "Mark your first exam as solved",
    b_subj: "Subject done", bd_subj: "Finish a whole subject 100%",
    b_half: "Halfway", bd_half: "Reach 50% overall progress",
    b_week: "A week with us", bd_week: "Stay 7 days with the site",
    b_legend: "The Legend", bd_legend: "Finish everything 100%",
    p_prog_lec: "Lectures opened", p_prog_vid: "Videos watched", p_prog_exam: "Exams solved",
    of_files: "of", files: "files", vid_word: "videos",
    btn_solve: "Mark as solved", btn_solved: "Solved ✓",
    p_logout: "Log out", p_login: "Log in",
    p_guest_name: "Not registered yet", p_guest_desc: "Register to open the subjects.",
    logged_out: "Logged out",
    gate_title: "Register first to enter 👋", gate_sub: "Enter your details once, then every subject opens for you.",
    f_first: "First name", f_last: "Last name", f_section: "Section", gate_go: "Enter", gate_back: "Back to home",
    gate_note: "We only save your name and section, to count how many students use the site.", g_free: "Free",
    err_empty: "Please fill in every field.", err_net: "Connection problem. Check your internet and try again.", welcome: "Welcome,",
    footer: "Made by Eng. Mostafa Khalifa for our class. If it helps you, share it with your friends. 🔥", lang_btn: "عربي"
  }
};

/* =====================================================
   من هنا تحت: منطق الموقع (مش لازم تعدّل)
   ===================================================== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isLite = document.documentElement.classList.contains("lite");
let lang = "ar";
try { lang = localStorage.getItem("lang") || "ar"; } catch (e) {}
if (!I18N[lang]) lang = "ar";
const t = (k) => I18N[lang][k];

let activeSubject = null;   // المادة المفتوحة دلوقتي
let activeTab = "lectures"; // lectures | videos | exams
let current = null;         // الصفحة الحالية: home أو s/<id>

CONFIG.subjects.forEach((s) => { s.lectures = s.lectures || []; s.videos = s.videos || []; s.exams = s.exams || []; });
const KIND_OF_TAB = { lectures: "lec", videos: "vid", exams: "exam" };

/* ---------- reveal on scroll ---------- */
const io = "IntersectionObserver" in window && !reduceMotion
  ? new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        const g = en.target.closest("[data-group]");
        if (g) g.dataset.seen = "1";
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 })
  : null;
function watch(el) { if (io) io.observe(el); else el.classList.add("in"); }
function addReveal(container, el) { if (container.dataset.seen) el.classList.add("in", "static"); else watch(el); }
$$(".reveal").forEach(watch);

/* ---------- small helpers ---------- */
function countUp(el, n, suffix) {
  suffix = suffix || "";
  if (reduceMotion || n < 2) { el.textContent = n + suffix; return; }
  const t0 = performance.now(), dur = 1300;
  (function step(now) {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(n * e) + suffix;
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

function burst(x, y) {
  if (reduceMotion || isLite) return;
  const colors = document.documentElement.classList.contains("xmas")
    ? ["#ff4b4b", "#e0162b", "#19c37d", "#0fa958", "#ffe08a", "#fff"]
    : ["#ffb703", "#ff6a00", "#ff2d55", "#9b5cff", "#2ee59d", "#fff"];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("i");
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
    s.className = "spark";
    s.style.setProperty("--x", x + "px"); s.style.setProperty("--y", y + "px");
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d - 40 + "px");
    s.style.setProperty("--sc", colors[i % colors.length]);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

function makeEmbers() {
  const box = $("#embers");
  if (!box || reduceMotion || isLite) return;
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("b"), sz = 4 + Math.random() * 7;
    b.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) +
      "px;animation-duration:" + (9 + Math.random() * 12).toFixed(1) + "s;animation-delay:-" + (Math.random() * 18).toFixed(1) +
      "s;--dx:" + ((Math.random() - .5) * 160).toFixed(0) + "px";
    box.appendChild(b);
  }
}

/* ---------- hero title: animate by word, emoji stays separate ---------- */
function splitTitle(el, text) {
  el.textContent = "";
  const m = text.match(/^(.*?)\s*((?:[\p{Extended_Pictographic}\uFE0F\u200D]\s*)+)$/u);
  const words = (m ? m[1] : text).split(/\s+/).filter(Boolean);
  let i = 0;
  words.forEach((w, k) => {
    if (k) el.appendChild(document.createTextNode(" "));
    const s = document.createElement("span");
    s.className = "w"; s.style.setProperty("--i", i++); s.textContent = w;
    el.appendChild(s);
  });
  if (m) {
    el.appendChild(document.createTextNode(" "));
    const e = document.createElement("span");
    e.className = "emo"; e.style.setProperty("--i", i); e.textContent = m[2].trim();
    el.appendChild(e);
  }
}

/* ---------- progress (saved on this device) ---------- */
function getProg() {
  try {
    const p = JSON.parse(localStorage.getItem("progress") || "null");
    if (p) return { viewed: p.viewed || {}, watched: p.watched || {}, solved: p.solved || {} };
  } catch (e) {}
  return { viewed: {}, watched: {}, solved: {} };
}
function setProg(p) { try { localStorage.setItem("progress", JSON.stringify(p)); } catch (e) {} }
function itemKey(s, item, kind) { return s.id + "/" + (kind === "vid" ? item.url : item.file); }
function pctKeys(keys, map) { return keys.length ? Math.round(keys.filter((k) => map[k]).length / keys.length * 100) : 0; }

/* ---------- video links ---------- */
function ytId(u) {
  const m = (u || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : "";
}
function embedUrl(u) {
  const y = ytId(u);
  if (y) return "https://www.youtube-nocookie.com/embed/" + y + "?rel=0&modestbranding=1";
  const d = (u || "").match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  return d ? "https://drive.google.com/file/d/" + d[1] + "/preview" : "";
}
function thumbUrl(u) { const y = ytId(u); return y ? "https://img.youtube.com/vi/" + y + "/hqdefault.jpg" : ""; }

/* ---------- home: marquee + subject cards ---------- */
const LOCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const ARROW = '<i aria-hidden="true"></i>';

function renderMarquee() {
  const track = $("#track");
  const items = CONFIG.subjects.map((s) => s.icon + " " + s.name[lang]).concat(["⚡ " + t("m1"), "🔥 " + t("m2"), "🎯 " + t("m3")]);
  track.textContent = "";
  items.forEach((x) => { const s = document.createElement("span"); s.textContent = x; track.appendChild(s); });
  track.innerHTML += track.innerHTML;
}

function renderSubjects() {
  const box = $("#subjects");
  box.textContent = "";
  CONFIG.subjects.forEach((s, i) => {
    const a = document.createElement("a");
    a.className = "scard glass tilt reveal";
    a.href = "#s/" + s.id;
    a.style.setProperty("--c1", s.c1); a.style.setProperty("--c2", s.c2);
    a.style.setProperty("--delay", (i * 0.08) + "s");
    a.innerHTML = '<span class="lockbadge" aria-hidden="true">' + LOCK_ICON + '</span><div class="sic" aria-hidden="true"></div><h3></h3><p></p>' +
      '<div class="chips"><span class="c-l"></span><span class="c-v"></span><span class="c-e"></span></div>' +
      '<div class="go"><span class="open"></span>' + ARROW + '</div>';
    a.querySelector(".sic").textContent = s.icon;
    a.querySelector("h3").textContent = s.name[lang];
    a.querySelector("p").textContent = s.desc[lang];
    const cl = a.querySelector(".c-l"), cv = a.querySelector(".c-v"), ce = a.querySelector(".c-e");
    cl.textContent = "📄 " + s.lectures.length; cl.title = t("lectures");
    cv.textContent = "🎬 " + s.videos.length; cv.title = t("videos");
    ce.textContent = "📝 " + s.exams.length; ce.title = t("exams");
    a.querySelector(".open").textContent = t("open_subject");
    box.appendChild(a);
    addReveal(box, a);
  });
}

/* ---------- subject page ---------- */
const FILE_ICON = '<svg class="fileico" viewBox="0 0 48 60" aria-hidden="true"><path d="M6 4h24l12 12v38a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="rgba(255,150,80,.2)" stroke="currentColor" stroke-opacity=".6" stroke-width="2"/><path d="M30 4v12h12" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-width="2"/><text x="23" y="43" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="Outfit,sans-serif">PDF</text></svg>';

function renderEmpty(grid) {
  const e = document.createElement("div");
  e.className = "soon glass";
  e.innerHTML = '<span class="ico"></span><strong></strong><span class="d"></span>';
  e.querySelector("strong").textContent = t("empty_title");
  e.querySelector(".d").textContent = t("empty_desc");
  grid.appendChild(e);
}

function renderList(grid, items, query, kind, subj) {
  const q = query.trim().toLowerCase();
  grid.textContent = "";
  if (!items.length) { renderEmpty(grid); return; }
  const shown = items.filter((it) => {
    const d = it.desc || { ar: "", en: "" };
    return !q || (it.title.ar + " " + it.title.en + " " + d.ar + " " + d.en).toLowerCase().includes(q);
  });
  if (!shown.length) {
    const e = document.createElement("p"); e.className = "empty"; e.textContent = t("no_results"); grid.appendChild(e); return;
  }
  shown.forEach((it, i) => {
    const idx = items.indexOf(it) + 1;
    const key = itemKey(subj, it, kind);
    const card = document.createElement("article");
    card.className = "card glass tilt reveal" + (kind === "vid" ? " vcard" : "");
    card.style.setProperty("--delay", (i * 0.1) + "s");
    const prog = getProg();

    if (kind === "vid") {
      card.innerHTML = '<span class="tick" aria-hidden="true">✓</span><div class="thumb"><span class="play" aria-hidden="true">▶</span></div><h3></h3><p></p><div class="row"><button class="btn primary view" type="button"></button><a class="btn open" target="_blank" rel="noopener"></a></div>';
      const th = thumbUrl(it.url);
      if (th) {
        const img = document.createElement("img");
        img.alt = ""; img.loading = "lazy"; img.src = th;
        img.addEventListener("error", () => img.remove());
        card.querySelector(".thumb").prepend(img);
      }
      card.querySelector(".view").textContent = t("btn_play");
      const op = card.querySelector(".open"); op.textContent = t("btn_open"); op.href = it.url;
      if (prog.watched[key]) card.classList.add("seen");
    } else {
      const path = CONFIG.pdfBase + subj.id + "/" + it.file;
      card.innerHTML = FILE_ICON + '<span class="tick" aria-hidden="true">✓</span><div class="num"></div><h3></h3><p></p><div class="row"><button class="btn primary view" type="button"></button><a class="btn dl" download></a></div>';
      card.querySelector(".num").textContent = String(idx).padStart(2, "0");
      card.querySelector(".view").textContent = t("btn_view");
      const dl = card.querySelector(".dl"); dl.textContent = t("btn_download"); dl.href = path;
      if (prog.viewed[key]) card.classList.add("seen");
      if (kind === "exam") {
        const sb = document.createElement("button");
        sb.type = "button"; sb.className = "btn solve";
        const paint = () => { const on = !!getProg().solved[key]; sb.classList.toggle("on", on); sb.textContent = on ? t("btn_solved") : t("btn_solve"); };
        sb.addEventListener("click", () => {
          const p = getProg(), was = !!p.solved[key];
          if (was) delete p.solved[key]; else p.solved[key] = 1;
          setProg(p); paint();
          if (!was) { const r = sb.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); }
        });
        paint(); card.querySelector(".row").appendChild(sb);
      }
    }
    card.querySelector("h3").textContent = it.title[lang];
    const p = card.querySelector("p");
    if (it.desc && it.desc[lang]) p.textContent = it.desc[lang]; else p.remove();
    card.querySelector(".view").addEventListener("click", () => openViewer(it, subj, kind, card));
    grid.appendChild(card);
    addReveal(grid, card);
  });
}

function renderSubject() {
  const s = activeSubject;
  if (!s) return;
  const v = $("#v-subject");
  v.style.setProperty("--c1", s.c1); v.style.setProperty("--c2", s.c2);
  $("#sIcon").textContent = s.icon;
  $("#sTitle").textContent = s.name[lang];
  $("#sDesc").textContent = s.desc[lang];
  $("#tcLectures").textContent = s.lectures.length;
  $("#tcVideos").textContent = s.videos.length;
  $("#tcExams").textContent = s.exams.length;
  $$("#tabs .tab").forEach((b) => {
    const on = b.dataset.tab === activeTab;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  renderList($("#gridSub"), s[activeTab], $("#searchSub").value, KIND_OF_TAB[activeTab], s);
}

$$("#tabs .tab").forEach((b) => b.addEventListener("click", () => {
  if (activeTab === b.dataset.tab) return;
  activeTab = b.dataset.tab;
  delete $("#gridSub").dataset.seen;
  renderSubject();
}));
$("#searchSub").addEventListener("input", renderSubject);

/* ---------- language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  const name = CONFIG.siteName[lang];
  splitTitle($("#siteName"), name);
  $("#brandName").textContent = name;
  $("#about").textContent = CONFIG.about[lang];
  $("#langBtn").textContent = lang === "ar" ? "EN" : "ع";
  $("#gateLang").textContent = t("lang_btn");
  document.title = name;
  renderMarquee();
  renderSubjects();
  renderContacts();
  syncFbName();
  renderFeedback();
  if (activeSubject) renderSubject();
}
function toggleLang() {
  const run = () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    applyLang();
  };
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(run); else run();
}
$("#langBtn").addEventListener("click", toggleLang);
$("#gateLang").addEventListener("click", toggleLang);

/* ---------- theme (dark / light) ---------- */
$("#themeBtn").addEventListener("click", () => {
  const run = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    $('meta[name="theme-color"]').content = next === "light" ? "#fff3e6" : "#0a0610";
    try { localStorage.setItem("theme", next); } catch (e) {}
  };
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(run); else run();
});

/* ---------- student (saved on this device) ---------- */
function getStudent() {
  try { return JSON.parse(localStorage.getItem("student") || "null"); } catch (e) { return null; }
}
const USER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
const PF_EMOJIS = ["", "🦊", "🐯", "🦁", "🐉", "🚀", "🎓", "⚡", "👑"];
const PF_THEMES = [["#ff9a1f", "#ff2d55"], ["#14c9bd", "#2d7bff"], ["#b6f23d", "#14c98a"], ["#ff5cc8", "#ff2d55"], ["#7c5cff", "#c04dff"]];
function getPfx() {
  try {
    const p = JSON.parse(localStorage.getItem("pfx") || "null");
    if (p) return { emoji: PF_EMOJIS.indexOf(p.emoji) > -1 ? p.emoji : "", th: p.th >= 0 && p.th < PF_THEMES.length ? p.th | 0 : 0 };
  } catch (e) {}
  return { emoji: "", th: 0 };
}
function setPfx(p) { try { localStorage.setItem("pfx", JSON.stringify(p)); } catch (e) {} }
function avatarChar(s) { return getPfx().emoji || s.first.charAt(0).toUpperCase(); }
function refreshAvatar() {
  const s = getStudent();
  if (s) $("#profBtn").textContent = avatarChar(s); else $("#profBtn").innerHTML = USER_ICON;
  document.documentElement.classList.toggle("guest", !s);   // بيظهر القفل على كروت المواد
  syncFbName();
}

/* ---------- pages (hash routing: #home  #s/python ...) ---------- */
function parseRoute() {
  const h = location.hash.slice(1);
  if (h.indexOf("s/") === 0) {
    const id = decodeURIComponent(h.slice(2));
    const s = CONFIG.subjects.find((x) => x.id === id);
    if (s) return { name: "s/" + s.id, subject: s };
  }
  return { name: "home", subject: null };
}
const inSubject = () => !!current && current.indexOf("s/") === 0;

function route() {
  let r = parseRoute();
  if (r.subject && !getStudent()) { r = { name: "home", subject: null }; openGate(); }   // لازم تسجيل الأول
  if (r.name === current) return;
  current = r.name;
  if (r.subject) {
    if (activeSubject !== r.subject) activeTab = "lectures";
    activeSubject = r.subject;
    $("#searchSub").value = "";
    delete $("#gridSub").dataset.seen;
    renderSubject();
  }
  [["home", "#v-home"], ["subject", "#v-subject"]].forEach((p) => {
    const el = $(p[1]), on = (p[0] === "subject") === !!r.subject;
    el.hidden = !on;
    el.classList.remove("enter");
    if (on) { void el.offsetWidth; el.classList.add("enter"); }
  });
  scrollTo({ top: 0, behavior: "instant" });
  onScroll();
}
addEventListener("hashchange", route);

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(m) {
  lastFocus = document.activeElement;
  m.classList.add("open");
  document.body.style.overflow = "hidden";
  const f = m.querySelector("[data-close]"); if (f) f.focus();
}
function closeModal(m) {
  m.classList.remove("open");
  if (m.id === "modal") {
    $("#mFrame").onload = null; $("#mFrame").removeAttribute("src"); $("#panel").classList.remove("loading");
  }
  if (!document.querySelector(".modal.open") && $("#gate").hidden) document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
$$(".modal").forEach((m) => {
  m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!$("#gate").hidden) { closeGate(true); return; }
    const o = document.querySelector(".modal.open"); if (o) closeModal(o);
  }
  const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
  if (e.key === "/" && !typing && !document.querySelector(".modal.open") && $("#gate").hidden) {
    const s = document.querySelector(".view:not([hidden]) .search");
    if (s) { e.preventDefault(); s.focus(); }
  }
});

function openViewer(it, subj, kind, card) {
  const key = itemKey(subj, it, kind), p = getProg();
  let src, openHref;
  if (kind === "vid") {
    p.watched[key] = 1;
    openHref = it.url; src = embedUrl(it.url);
    if (!src) { setProg(p); if (card) card.classList.add("seen"); window.open(it.url, "_blank", "noopener"); return; }   // لينك مش بيتعرض جوه الصفحة
  } else {
    p.viewed[key] = 1;
    openHref = src = CONFIG.pdfBase + subj.id + "/" + it.file;
  }
  setProg(p);
  if (card) card.classList.add("seen");
  $("#mTitle").textContent = it.title[lang];
  $("#panel").classList.add("loading");
  $("#panel").classList.toggle("video", kind === "vid");
  $("#mFrame").onload = () => $("#panel").classList.remove("loading");
  $("#mFrame").src = src;
  $("#mOpen").href = openHref;
  $("#mDl").hidden = kind === "vid";
  if (kind !== "vid") $("#mDl").href = src;
  $("#mHint").textContent = t(kind === "vid" ? "video_hint" : "viewer_hint");
  openModal($("#modal"));
}

/* ---------- registration gate ---------- */
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 3200);
}
function clean(v) { return v.replace(/\s+/g, " ").trim(); }

let fbPromise = null;
function getFirebase() {
  const f = CONFIG.firebase;
  if (!f || !f.apiKey || !f.projectId) return null;   // Firebase لسه مش متظبط: كله بيتحفظ على جهاز الطالب بس
  if (!fbPromise) {
    const base = "https://www.gstatic.com/firebasejs/10.12.2/";
    fbPromise = Promise.all([import(base + "firebase-app.js"), import(base + "firebase-firestore.js")])
      .then((m) => ({ fs: m[1], db: m[1].getFirestore(m[0].initializeApp(f)) }))
      .catch((err) => { fbPromise = null; throw err; });
  }
  return fbPromise;
}

async function saveStudent(s) {
  const fb = getFirebase();
  if (!fb) return "local";
  const { fs, db } = await fb;
  // رقم الوثيقة = الاسم + السكشن، علشان نفس الطالب ميتسجلش مرتين
  const id = [s.first, s.last, s.section].map((x) => x.toLowerCase().replace(/[\/\s]+/g, "-")).join("__");
  try {
    await fs.setDoc(fs.doc(db, "students", id), {
      firstName: s.first, lastName: s.last, section: s.section, lang: lang, createdAt: fs.serverTimestamp()
    });
    return "saved";
  } catch (err) {
    if (err && err.code === "permission-denied") return "exists";   // مسجّل قبل كده
    throw err;
  }
}

function openGate() {
  $("#gate").hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#fFirst").focus(), 80);
}
function closeGate(goHome) {
  $("#gate").hidden = true;
  $("#gateErr").textContent = "";
  if (!document.querySelector(".modal.open")) document.body.style.overflow = "";
  if (goHome && location.hash !== "#home" && location.hash !== "") location.hash = "#home";
}
$("#gateClose").addEventListener("click", () => closeGate(true));
$("#gateBack").addEventListener("click", () => closeGate(true));

$("#gateForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const s = { first: clean($("#fFirst").value), last: clean($("#fLast").value), section: clean($("#fSection").value) };
  const err = $("#gateErr");
  err.textContent = "";
  if (!s.first || !s.last || !s.section) { err.textContent = t("err_empty"); return; }
  const go = $("#gateGo");
  go.disabled = true;
  try {
    await saveStudent(s);
    try { localStorage.setItem("student", JSON.stringify({ first: s.first, last: s.last, section: s.section, joined: Date.now() })); } catch (ignore) {}
    closeGate(false);
    refreshAvatar();
    toast(t("welcome") + " " + s.first + " 🔥");
    burst(innerWidth / 2, innerHeight / 2.4);
    route();   // يكمّل على الصفحة اللي كان رايحلها
  } catch (fail) {
    err.textContent = t("err_net");
  }
  go.disabled = false;
});

/* ---------- profile + logout ---------- */
function studentId(s) {
  let h = 7; const str = (s.first + s.last + s.section).toLowerCase();
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 9000;
  return "IT-" + (h + 1000);
}
function allKeys(kind, field) {
  const out = [];
  CONFIG.subjects.forEach((s) => s[field].forEach((it) => out.push(itemKey(s, it, kind))));
  return out;
}
function paintRing(id, pctId, subId, keys, map, word) {
  const pct = pctKeys(keys, map), done = keys.filter((k) => map[k]).length;
  countUp($(pctId), pct, "%");
  $(id).style.setProperty("--p", 0);
  setTimeout(() => $(id).style.setProperty("--p", pct), 180);
  $(subId).textContent = done + " " + t("of_files") + " " + keys.length + " " + word;
}

/* نقاط ومستويات وإنجازات (كلها محسوبة من التقدّم المحفوظ على الجهاز) */
const XP_VAL = { lec: 10, vid: 10, exam: 25 };
function pfData() {
  const pg = getProg(), per = {}, c = { lec: 0, vid: 0, exam: 0 };
  let xp = 0, done = 0, total = 0;
  CONFIG.subjects.forEach((s) => { per[s.id] = { d: 0, n: 0 }; });
  [["lec", "lectures", pg.viewed], ["vid", "videos", pg.watched], ["exam", "exams", pg.solved]].forEach((g) => {
    CONFIG.subjects.forEach((s) => s[g[1]].forEach((it) => {
      per[s.id].n++; total++;
      if (g[2][itemKey(s, it, g[0])]) { per[s.id].d++; done++; c[g[0]]++; xp += XP_VAL[g[0]]; }
    }));
  });
  return { xp, done, total, per, c };
}
const BADGES = [
  { id: "first", ico: "🚀", ok: (d) => d.c.lec >= 1 },
  { id: "books", ico: "📚", ok: (d) => d.c.lec >= 5 },
  { id: "watch", ico: "🎬", ok: (d) => d.c.vid >= 1 },
  { id: "solve", ico: "✍️", ok: (d) => d.c.exam >= 1 },
  { id: "subj", ico: "🏆", ok: (d) => CONFIG.subjects.some((s) => d.per[s.id].n > 0 && d.per[s.id].d === d.per[s.id].n) },
  { id: "half", ico: "⚡", ok: (d) => d.total > 0 && d.done * 2 >= d.total },
  { id: "week", ico: "📅", ok: (d, days) => days >= 7 },
  { id: "legend", ico: "👑", ok: (d) => d.total > 0 && d.done === d.total },
];
function readJSON(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function centerOf(el) { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }

function applyPfx(s) {
  const p = getPfx();
  $("#pPanel").dataset.th = p.th;
  $("#pAvatar").textContent = avatarChar(s);
  $$("#pEmojis button").forEach((b, i) => b.classList.toggle("on", PF_EMOJIS[i] === p.emoji));
  $$("#pThemes button").forEach((b, i) => b.classList.toggle("on", i === p.th));
  refreshAvatar();
}
function buildCustomizer(s) {
  const em = $("#pEmojis"), th = $("#pThemes");
  em.textContent = ""; th.textContent = "";
  PF_EMOJIS.forEach((e, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = e || s.first.charAt(0).toUpperCase();
    b.addEventListener("click", () => {
      setPfx({ emoji: e, th: getPfx().th }); applyPfx(s);
      const c = centerOf(b); burst(c[0], c[1]);
    });
    em.appendChild(b);
  });
  PF_THEMES.forEach((cols, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", "theme " + (i + 1));
    b.style.background = "linear-gradient(135deg," + cols[0] + "," + cols[1] + ")";
    b.addEventListener("click", () => {
      setPfx({ emoji: getPfx().emoji, th: i }); applyPfx(s);
      const c = centerOf(b); burst(c[0], c[1]);
    });
    th.appendChild(b);
  });
}

function renderProfile(s) {
  const d = pfData();
  const days = s.joined ? Math.max(1, Math.floor((Date.now() - s.joined) / 864e5) + 1) : 1;
  // level + xp
  const lvl = Math.floor(d.xp / 100) + 1, into = d.xp % 100;
  $("#pName").textContent = s.first + " " + s.last;
  $("#pTitle").textContent = t("lv" + Math.min(lvl, 6));
  $("#pLvBadge").textContent = "LV " + lvl; $("#pLvBadge").hidden = false;
  countUp($("#pXp"), d.xp, " XP");
  $("#pNext").textContent = t("p_next").replace("{n}", 100 - into).replace("{l}", lvl + 1);
  $("#pXpFill").style.width = "0%";
  setTimeout(() => { $("#pXpFill").style.width = into + "%"; }, 200);
  // info
  $("#pSec").textContent = s.section;
  $("#pId").textContent = studentId(s);
  countUp($("#pDays"), days);
  $("#pJoin").textContent = s.joined
    ? new Date(s.joined).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "—";
  const pg = getProg();
  paintRing("#pBarLec", "#pPctLec", "#pSubLec", allKeys("lec", "lectures"), pg.viewed, t("files"));
  paintRing("#pBarVid", "#pPctVid", "#pSubVid", allKeys("vid", "videos"), pg.watched, t("vid_word"));
  paintRing("#pBarExam", "#pPctExam", "#pSubExam", allKeys("exam", "exams"), pg.solved, t("files"));
  // subjects
  const sb = $("#pSubjs"); sb.textContent = "";
  CONFIG.subjects.forEach((sub, i) => {
    const r = d.per[sub.id], pct = r.n ? Math.round(r.d / r.n * 100) : 0;
    const a = document.createElement("button");
    a.type = "button"; a.className = "pf-sub"; a.title = t("p_open");
    a.style.setProperty("--c1", sub.c1); a.style.setProperty("--c2", sub.c2); a.style.setProperty("--i", i);
    a.innerHTML = '<span class="ic"></span><span class="nm"></span><span class="tr"><i></i></span><b></b>';
    a.querySelector(".ic").textContent = sub.icon;
    a.querySelector(".nm").textContent = sub.name[lang];
    a.querySelector("b").textContent = pct + "%";
    a.addEventListener("click", () => { closeModal($("#pModal")); location.hash = "#s/" + sub.id; });
    sb.appendChild(a);
    setTimeout(() => { a.querySelector(".tr i").style.width = pct + "%"; }, 250 + i * 70);
  });
  // badges
  const seen = readJSON("bseen", []), bb = $("#pBadges"); bb.textContent = "";
  let unlocked = 0, fresh = 0;
  BADGES.forEach((b, i) => {
    const on = !!b.ok(d, days), isNew = on && seen.indexOf(b.id) < 0;
    if (on) unlocked++; if (isNew) fresh++;
    const el = document.createElement("button");
    el.type = "button"; el.className = "pf-bd " + (on ? "on" : "off") + (isNew ? " new" : "");
    el.style.setProperty("--i", i);
    el.innerHTML = '<span class="e"></span><small></small>';
    el.querySelector(".e").textContent = on ? b.ico : "🔒";
    el.querySelector("small").textContent = t("b_" + b.id);
    el.addEventListener("click", () => {
      if (on) { const c = centerOf(el); burst(c[0], c[1]); toast(b.ico + " " + t("b_" + b.id) + " — " + t("bd_" + b.id)); }
      else toast(t("p_locked") + t("bd_" + b.id));
    });
    bb.appendChild(el);
  });
  $("#pBdCount").textContent = unlocked + "/" + BADGES.length;
  // احتفال لو في مستوى أو إنجاز جديد
  const lvSeen = readJSON("lvseen", 1);
  writeJSON("bseen", BADGES.filter((b) => b.ok(d, days)).map((b) => b.id));
  writeJSON("lvseen", Math.max(lvSeen, lvl));
  if (lvl > lvSeen || fresh) {
    setTimeout(() => {
      const c = centerOf($("#pAvatar")); burst(c[0], c[1]);
      toast(lvl > lvSeen ? t("p_levelup").replace("{l}", lvl) : t("p_newbadge"));
    }, 700);
  }
  buildCustomizer(s);
  applyPfx(s);
}

$("#profBtn").addEventListener("click", () => {
  const s = getStudent();
  $("#pUser").hidden = !s;
  $("#pGuest").hidden = !!s;
  $("#pPanel").style.transform = "";
  if (s) {
    $("#pAvatar").classList.remove("guest");
    renderProfile(s);
  } else {
    $("#pPanel").dataset.th = "0";
    $("#pAvatar").classList.add("guest"); $("#pAvatar").innerHTML = USER_ICON;
    $("#pLvBadge").hidden = true;
    $("#pName").textContent = t("p_guest_name");
  }
  openModal($("#pModal"));
});

// الأفاتار: ضغطة = شرارة + هزّة
$("#pAvatar").addEventListener("click", () => {
  const av = $("#pAvatar");
  av.classList.remove("wob"); void av.offsetWidth; av.classList.add("wob");
  const c = centerOf(av); burst(c[0], c[1]);
});
// نسخ رقم الطالب
$("#pIdBtn").addEventListener("click", async () => {
  const txt = $("#pId").textContent;
  try { await navigator.clipboard.writeText(txt); } catch (e) {
    const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e2) {} ta.remove();
  }
  const c = centerOf($("#pIdBtn")); burst(c[0], c[1]);
  toast(t("p_copied"));
});
// ميلان 3D + لمعة مع حركة الماوس (على الكمبيوتر بس)
(function () {
  const panel = $("#pPanel");
  if (reduceMotion || isLite || !window.matchMedia("(hover: hover)").matches) return;
  panel.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = panel.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    panel.style.transform = "perspective(1000px) rotateY(" + ((x - .5) * 7).toFixed(2) + "deg) rotateX(" + ((.5 - y) * 5).toFixed(2) + "deg)";
    panel.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); panel.style.setProperty("--my", (y * 100).toFixed(1) + "%");
  });
  panel.addEventListener("pointerleave", () => { panel.style.transform = ""; });
})();

$("#pLogin").addEventListener("click", () => { closeModal($("#pModal")); openGate(); });
$("#pLogout").addEventListener("click", () => {
  try { ["student", "progress", "pfx", "bseen", "lvseen"].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
  closeModal($("#pModal"));
  ["#fFirst", "#fLast", "#fSection"].forEach((id) => { $(id).value = ""; });
  refreshAvatar();
  toast(t("logged_out"));
  if (inSubject()) location.hash = "#home";   // لو كان جوه مادة يرجع للرئيسية
});

/* ---------- contact: اختار واتساب أو اتصال، وبعدين اختار الشخص ---------- */
let contactKind = null;
function renderContacts() {
  const wrap = $("#people"), inner = $("#peopleInner");
  $$(".ctile").forEach((b) => { const on = b.dataset.kind === contactKind; b.classList.toggle("on", on); b.setAttribute("aria-expanded", on ? "true" : "false"); });
  wrap.classList.toggle("open", !!contactKind);
  if (!contactKind) return;   // بنسيب المحتوى لحد ما القايمة تقفل
  inner.textContent = "";
  CONFIG.contacts.forEach((c, i) => {
    const wa = contactKind === "wa", d = c.phone.replace(/\D/g, "");
    const a = document.createElement("a");
    a.className = "pcard " + contactKind;
    a.style.setProperty("--i", i);
    if (wa) { a.href = "https://wa.me/" + d; a.target = "_blank"; a.rel = "noopener"; } else a.href = "tel:+" + d;
    a.innerHTML = '<span class="pav"></span><span class="ct"><b></b><small></small><span class="num ltr"></span></span><span class="act"></span>';
    a.querySelector(".pav").textContent = c.initials;
    a.querySelector("b").textContent = c.name[lang];
    a.querySelector("small").textContent = c.role ? c.role[lang] : "";
    a.querySelector(".num").textContent = c.phone;
    a.querySelector(".act").textContent = t(wa ? "act_wa" : "act_call");
    inner.appendChild(a);
  });
}
$$(".ctile").forEach((b) => b.addEventListener("click", () => {
  contactKind = contactKind === b.dataset.kind ? null : b.dataset.kind;
  renderContacts();
}));
if (/^https?:\/\//.test(CONFIG.groupLink)) $("#grpLink").href = CONFIG.groupLink;
else $("#grpLink").hidden = true;   // مفيش لينك لسه: نخفي الزرار
$("#contactBtn").addEventListener("click", () => { contactKind = null; renderContacts(); openModal($("#cModal")); });

/* ---------- رأيك في الموقع (تقييم + تعليقات ظاهرة في الرئيسية) ---------- */
let fbRating = 0, fbData = [], fbLoaded = false, fbShowAll = false;
const FB_PREVIEW = 6;
function paintStars() { $$("#stars button").forEach((b) => b.classList.toggle("on", +b.dataset.v <= fbRating)); }
$$("#stars button").forEach((b) => b.addEventListener("click", () => { fbRating = +b.dataset.v; paintStars(); }));
function syncFbName() {
  const s = getStudent();
  $("#fbNameWrap").hidden = !!s;
  $("#fbAs").hidden = !s;
  if (s) $("#fbAs").textContent = "✦ " + t("fb_as") + " " + s.first + " " + s.last.charAt(0) + ".";
}

function localComments() { try { return JSON.parse(localStorage.getItem("comments") || "[]"); } catch (e) { return []; } }
async function loadComments() {
  const fb = getFirebase();
  if (!fb) return localComments();
  const { fs, db } = await fb;
  const snap = await fs.getDocs(fs.query(fs.collection(db, "comments"), fs.orderBy("createdAt", "desc"), fs.limit(40)));
  return snap.docs.map((d) => {
    const x = d.data();
    return { name: String(x.name || ""), text: String(x.text || ""), rating: Math.min(5, Math.max(0, +x.rating || 0)), ts: x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : Date.now() };
  });
}
async function saveComment(c) {
  const fb = getFirebase();
  if (!fb) {
    const all = localComments();
    all.unshift({ name: c.name, text: c.text, rating: c.rating, ts: Date.now() });
    try { localStorage.setItem("comments", JSON.stringify(all.slice(0, 50))); } catch (e) {}
    return;
  }
  const { fs, db } = await fb;
  await fs.addDoc(fs.collection(db, "comments"), { name: c.name, text: c.text, rating: c.rating, lang: lang, createdAt: fs.serverTimestamp() });
}

function renderFeedback(msg) {
  const list = fbData;
  // ملخص التقييم
  const counts = [0, 0, 0, 0, 0, 0]; let sum = 0;
  list.forEach((c) => { if (c.rating >= 1) { counts[c.rating]++; sum += c.rating; } });
  const rated = counts.reduce((a, b) => a + b, 0), full = rated ? Math.round(sum / rated) : 0;
  $("#fbAvg").textContent = rated ? (sum / rated).toFixed(1) : "—";
  $("#fbAvgStars").textContent = "★".repeat(full) + "☆".repeat(5 - full);
  $("#fbTotal").textContent = rated ? rated + " " + t("fb_unit") : t("fb_avg_none");
  const bars = $("#fbBars"); bars.textContent = "";
  for (let s = 5; s >= 1; s--) {
    const row = document.createElement("div"); row.className = "bar";
    row.innerHTML = '<span></span><div class="rail"><i></i></div><em></em>';
    row.children[0].textContent = s + "★"; row.children[2].textContent = counts[s];
    bars.appendChild(row);
    const w = rated ? Math.round(counts[s] / rated * 100) : 0;
    setTimeout(() => { row.querySelector("i").style.width = w + "%"; }, 80);
  }
  // كروت التعليقات
  const feed = $("#fbList"); feed.textContent = "";
  if (!list.length) {
    const p = document.createElement("p"); p.className = "empty";
    p.textContent = msg || (fbLoaded ? t("fb_empty") : t("fb_loading")); feed.appendChild(p);
  }
  (fbShowAll ? list : list.slice(0, FB_PREVIEW)).forEach((c, i) => {
    const el = document.createElement("article");
    el.className = "cm glass reveal";
    el.style.setProperty("--delay", (i % 3) * 0.1 + "s");
    el.innerHTML = '<div class="top"><span class="av"></span><div class="who"><b></b><small></small></div></div><div class="st"></div><p></p>';
    el.querySelector(".av").textContent = (c.name.charAt(0) || "?").toUpperCase();
    el.querySelector("b").textContent = c.name;
    el.querySelector("small").textContent = new Date(c.ts).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    el.querySelector(".st").textContent = "★".repeat(c.rating) + "☆".repeat(5 - c.rating);
    el.querySelector("p").textContent = c.text;
    feed.appendChild(el);
    addReveal(feed, el);
  });
  const more = $("#fbMore");
  more.hidden = list.length <= FB_PREVIEW;
  more.textContent = t(fbShowAll ? "fb_less" : "fb_more");
}
$("#fbMore").addEventListener("click", () => { fbShowAll = !fbShowAll; renderFeedback(); });
async function refreshComments() {
  try { fbData = await loadComments(); fbLoaded = true; renderFeedback(); }
  catch (e) { fbData = []; fbLoaded = true; renderFeedback(t("err_net")); }
}
$("#fbForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#fbErr"); err.textContent = "";
  const s = getStudent();
  const name = s ? s.first + " " + s.last.charAt(0) + "." : clean($("#fbName").value);
  const text = clean($("#fbText").value);
  if (!fbRating) { err.textContent = t("err_rating"); return; }
  if (!name || !text) { err.textContent = t("err_empty"); return; }
  let last = 0; try { last = +localStorage.getItem("lastComment") || 0; } catch (ig) {}
  if (Date.now() - last < 30000) { err.textContent = t("err_wait"); return; }
  const go = $("#fbGo"); go.disabled = true;
  try {
    await saveComment({ name: name.slice(0, 40), text: text.slice(0, 300), rating: fbRating });
    try { localStorage.setItem("lastComment", String(Date.now())); } catch (ig) {}
    $("#fbText").value = ""; fbRating = 0; paintStars();
    toast(t("fb_thanks"));
    const r = go.getBoundingClientRect(); burst(r.left + r.width / 2, r.top);
    await refreshComments();
  } catch (fail) { err.textContent = t("err_net"); }
  go.disabled = false;
});
$("#startBtn").addEventListener("click", () => {
  $("#pick").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
});

/* ---------- pointer effects: glass light, tilt, parallax, glow ---------- */
const glow = $("#glow");
document.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  glow.classList.add("on");
  glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
  const root = document.documentElement.style;
  root.setProperty("--px", ((e.clientX / innerWidth - .5) * 2).toFixed(3));
  root.setProperty("--py", ((e.clientY / innerHeight - .5) * 2).toFixed(3));
  const tg = e.target;
  if (!tg.closest) return;
  const g = tg.closest(".glass");
  if (g) {
    const r = g.getBoundingClientRect();
    g.style.setProperty("--mx", (e.clientX - r.left) + "px");
    g.style.setProperty("--my", (e.clientY - r.top) + "px");
  }
  if (reduceMotion) return;
  const tl = tg.closest(".tilt");
  if (tl) {
    const r = tl.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    tl.style.transform = "perspective(900px) rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg)";
  }
});
document.addEventListener("pointerout", (e) => {
  if (!e.target.closest) return;
  const tl = e.target.closest(".tilt");
  if (tl && !tl.contains(e.relatedTarget)) tl.style.transform = "";
});
document.addEventListener("pointerleave", () => glow.classList.remove("on"));

/* ---------- scroll: progress bar, top bar, back-to-top ---------- */
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.setProperty("--sp", (max > 0 ? (scrollY / max) * 100 : 0) + "%");
  $("#topbar").classList.toggle("scrolled", scrollY > 24);
  $("#toTop").classList.toggle("show", scrollY > 600);
}
let scrollQueued = false;   // تحديث واحد بس في كل فريم
addEventListener("scroll", () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => { scrollQueued = false; onScroll(); });
}, { passive: true });
$("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

/* ---------- start ---------- */
makeEmbers();
applyLang();
refreshAvatar();
route();
onScroll();
refreshComments();
(function stats() {
  const files = CONFIG.subjects.reduce((n, s) => n + s.lectures.length + s.videos.length + s.exams.length, 0);
  countUp($("#stSub"), CONFIG.subjects.length);
  countUp($("#stFiles"), files);
  countUp($("#stFree"), 100, "%");
})();


/* =====================================================
   🎄 ثيم الكريسماس (ثلج، أنوار، عدّاد، بابا نويل، هدية)
   الزرار 🎄 فوق بيشغّله ويطفّيه، وبيشتغل لوحده من 1 ديسمبر لحد 31 ديسمبر.
   ===================================================== */
(function christmas() {
  const root = document.documentElement;
  const ORIGINAL_NAME = { ar: CONFIG.siteName.ar, en: CONFIG.siteName.en };
  const XMAS_NAME = { ar: "جرعة إنقاذ 🎄🎅", en: "Rescue Dose 🎄🎅" };
  const TXT = {
    ar: {
      days: "يوم", hrs: "ساعة", min: "دقيقة", sec: "ثانية",
      toXmas: "🎄 فاضل على الكريسماس", today: "🎅 Merry Christmas! كل سنة وانتوا طيبين",
      copt: "🎄 كل سنة وانتوا طيبين بعيد الميلاد المجيد", toNY: "🎆 فاضل على السنة الجديدة", ny: "🎆 Happy New Year! سنة سعيدة ومذاكرة موفقة",
      ho: "هو هو هو! 🎅 كل سنة وإنت طيب", on: "🎄 ثيم الكريسماس شغّال", off: "رجع الثيم العادي 🔥"
    },
    en: {
      days: "Days", hrs: "Hrs", min: "Min", sec: "Sec",
      toXmas: "🎄 Until Christmas", today: "🎅 Merry Christmas! Wishing you a wonderful day",
      copt: "🎄 Merry Christmas! Happy Coptic Christmas", toNY: "🎆 Until the New Year", ny: "🎆 Happy New Year! Good luck with your studies",
      ho: "Ho ho ho! 🎅 Merry Christmas", on: "🎄 Christmas theme on", off: "Back to the fire theme 🔥"
    }
  };
  const TIPS = {
    ar: [
      "ذاكر 25 دقيقة وارتاح 5، ده سر بومودورو 🍅", "اشرب ميه قبل المذاكرة، دماغك بتشتغل أحسن 💧",
      "اشرح المحاضرة لحد تاني، هتتثبّت أكتر 🧠", "نام كويس قبل الامتحان، أحسن من سهر آخر ليلة 😴",
      "اكتب ملخص بإيدك، الكتابة بتثبّت المعلومة ✍️", "ابدأ بالمادة الأصعب وإنت لسه نشيط 💪",
      "حل امتحانات سابقة، أسرع طريقة تعرف ضعفك فين 🎯", "سيب الموبايل بعيد وإنت بتذاكر، نص ساعة تركيز بتساوي ساعتين 📵",
      "راجع قبل النوم بعشر دقايق، المخ بيثبّت اللي شافه 🌙", "كل سنة وإنت طيب! ربنا يوفقك في الامتحانات 🎄"
    ],
    en: [
      "Study 25 minutes, rest 5: the Pomodoro trick 🍅", "Drink water before studying, your brain works better 💧",
      "Explain the lecture to someone else and it sticks 🧠", "Sleep well before the exam, it beats an all-nighter 😴",
      "Write your own summary, writing locks it in ✍️", "Start with the hardest subject while you are fresh 💪",
      "Solve old exams, the fastest way to find your weak spots 🎯", "Keep your phone away: 30 focused minutes beat 2 hours 📵",
      "Review 10 minutes before bed, your brain stores it 🌙", "Merry Christmas! Good luck with your exams 🎄"
    ]
  };
  const L = () => TXT[lang] || TXT.ar;
  const isOn = () => root.classList.contains("xmas");

  /* ---------- ثلج: كانفس، الماوس بيدفعه زي الهوا ---------- */
  const cv = $("#snow"), ctx = cv.getContext("2d");
  let flakes = [], raf = 0, W = 0, H = 0, wind = 0, mx = -999, my = -999;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const want = Math.max(36, Math.min(isLite ? 45 : 120, Math.round(W / (isLite ? 24 : 13))));
    while (flakes.length < want) flakes.push(flake(true));
    flakes.length = want;
  }
  function flake(init) {
    const r = .9 + Math.random() * 3.2;
    return { x: Math.random() * W, y: init ? Math.random() * H : -10, r, vy: .35 + r * .32, ph: Math.random() * 6.28, sw: .25 + Math.random() * .7, a: .45 + Math.random() * .5 };
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const light = root.dataset.theme === "light", col = light ? "110,160,205" : "255,255,255";
    wind *= .96;
    for (const f of flakes) {
      f.ph += .012; f.y += f.vy; f.x += Math.sin(f.ph) * f.sw + wind * (f.r / 3);
      const dx = f.x - mx, dy = f.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 9000) { const d = Math.sqrt(d2) || 1, k = (95 - d / 1.2) * .03; f.x += dx / d * k * 4; f.y += dy / d * k * 3; }
      if (f.y > H + 10) { Object.assign(f, flake(false)); f.x = Math.random() * W; }
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      ctx.strokeStyle = ctx.fillStyle = "rgba(" + col + "," + f.a + ")";
      if (f.r > 2.7) {   // الندفات الكبيرة بتتشكّل زي نجمة
        ctx.lineWidth = 1; ctx.beginPath();
        for (let k = 0; k < 3; k++) { const a = f.ph + k * 1.0472, cx = Math.cos(a) * f.r * 1.5, cy = Math.sin(a) * f.r * 1.5; ctx.moveTo(f.x - cx, f.y - cy); ctx.lineTo(f.x + cx, f.y + cy); }
        ctx.stroke();
      } else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); }
    }
    raf = requestAnimationFrame(draw);
  }
  function snowStart() { if (reduceMotion || raf || matchMedia("(pointer: coarse)").matches) return; size(); raf = requestAnimationFrame(draw); }
  function snowStop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }
  let lastX = 0;
  addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; mx = e.clientX; my = e.clientY; wind = Math.max(-6, Math.min(6, wind + (e.clientX - lastX) * .05)); lastX = e.clientX; }, { passive: true });
  addEventListener("pointerleave", () => { mx = my = -999; });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (isOn()) { size(); buildLights(); } }, 200); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (isOn()) snowStart(); });

  /* ---------- أنوار ---------- */
  function buildLights() {
    const box = $("#lights"); box.textContent = "";
    const n = Math.ceil(innerWidth / 44) + 1;
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i");
      b.style.setProperty("--i", i); b.style.setProperty("--y", (i % 2 ? 7 : 0) + "px");
      box.appendChild(b);
    }
  }

  /* ---------- رسالة وعدّاد ---------- */
  let tick = 0;
  function greet() {
    const now = new Date(), y = now.getFullYear(), msg = $("#xMsg"), box = $("#xCount");
    const target = new Date(y + 1, 0, 1);   // 1 يناير: العدّاد بيخلص والثيم بيتشال
    msg.textContent = now.getMonth() === 11 && now.getDate() === 25 ? L().today : L().toNY;
    clearInterval(tick); box.textContent = "";
    const cells = ["days", "hrs", "min", "sec"].map((k) => {
      const d = document.createElement("div"); d.innerHTML = "<b></b><small></small>";
      d.querySelector("small").textContent = L()[k]; box.appendChild(d); return d.querySelector("b");
    });
    const upd = () => {
      const s = Math.max(0, Math.floor((target - new Date()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      v.forEach((n, i) => { cells[i].textContent = String(n).padStart(2, "0"); });
      if (s === 0) {   // خلص الموسم: رجّع الثيم القديم لوحده
        clearInterval(tick); root.classList.remove("xmas"); $("#xmasBtn").hidden = true; sync(false);
      }
    };
    upd(); tick = setInterval(upd, 1000);
  }

  /* ---------- بابا نويل بيعدّي ---------- */
  let santaTimer = 0;
  function fly() {
    if (!isOn() || document.hidden || reduceMotion || document.querySelector(".santa")) return;
    const s = document.createElement("div");
    s.className = "santa"; s.style.top = (14 + Math.random() * 22).toFixed(0) + "vh";
    s.innerHTML = "<span>🦌🦌🛷🎅</span>";
    s.addEventListener("click", () => { const r = s.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); toast(L().ho); });
    s.addEventListener("animationend", () => s.remove());
    document.body.appendChild(s);
  }

  /* ---------- الهدية ---------- */
  let giftBusy = false;
  $("#giftBtn").addEventListener("click", () => {
    const b = $("#giftBtn");
    if (giftBusy) return;
    giftBusy = true;
    b.classList.remove("open"); void b.offsetWidth; b.classList.add("open"); b.textContent = "🎉";
    const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top);
    const tips = TIPS[lang] || TIPS.ar;
    toast("🎁 " + tips[Math.floor(Math.random() * tips.length)]);
    setTimeout(() => { b.textContent = "🎁"; giftBusy = false; }, 1500);
  });

  /* ---------- تشغيل / إيقاف ---------- */
  function sync(announce) {
    const on = isOn();
    CONFIG.siteName.ar = on ? XMAS_NAME.ar : ORIGINAL_NAME.ar;
    CONFIG.siteName.en = on ? XMAS_NAME.en : ORIGINAL_NAME.en;
    const meta = $('meta[name="theme-color"]'), light = root.dataset.theme === "light";
    if (meta) meta.content = on ? (light ? "#f2fbf5" : "#07140f") : (light ? "#fff3e6" : "#0a0610");
    applyLang();
    clearInterval(santaTimer);
    if (on) {
      buildLights(); greet(); snowStart();
      setTimeout(fly, 5000); santaTimer = setInterval(fly, 38000);
    } else { snowStop(); clearInterval(tick); const s = document.querySelector(".santa"); if (s) s.remove(); }
    if (announce) toast(on ? L().on : L().off);
  }
  $("#xmasBtn").addEventListener("click", () => {
    root.classList.toggle("xmas");
    try { const n = new Date(); localStorage.setItem("xmas", (isOn() ? "1" : "0") + ":" + (n.getMonth() === 11 ? n.getFullYear() : n.getFullYear() - 1)); } catch (e) {}
    sync(true);
    const r = $("#xmasBtn").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
  });
  $("#themeBtn").addEventListener("click", () => setTimeout(() => {
    const meta = $('meta[name="theme-color"]'), light = root.dataset.theme === "light";
    if (meta && isOn()) meta.content = light ? "#f2fbf5" : "#07140f";
  }, 80));
  $("#langBtn").addEventListener("click", () => setTimeout(() => { if (isOn()) greet(); }, 0));
  { const n = new Date(); if (n.getMonth() !== 11) $("#xmasBtn").hidden = true; }
  sync(false);
})();