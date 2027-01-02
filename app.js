/* تبويب "ليلة الامتحان": لو index.html مفيهوش الزرار بنضيفه من هنا */
(() => {
  const v = document.querySelector('#tabs [data-tab="videos"]');
  if (v && !document.querySelector('#tabs [data-tab="review"]'))
    v.insertAdjacentHTML("afterend", '<button class="tab" type="button" role="tab" data-tab="review"><span>🌙</span><span data-i18n="review"></span><em id="tcReview"></em></button>');
})();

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
  // لعبة «فترة تسخين»: لو المادة فيها game: عدد المستويات، لازم يكون فيه ملف quiz-<id>.js فيه الأسئلة. seconds = وقت السؤال بالثواني، pass = أقل درجة (من 10) لتعدية المستوى، unlockAll = true يفتح كل المستويات من الأول
  warm: { seconds: 10, pass: 6, unlockAll: false },
  siteName: { ar: "جرعة إنقاذ 🔥🤯", en: "Rescue Dose 🔥🤯" },
  about: {
    ar: "مذاكرة سريعة قبل الامتحان: ملخصات وفيديوهات وامتحانات لكل المواد في مكان واحد، بشرح مبسط وملفات تتفرج عليها أو تحمّلها.",
    en: "Fast revision before the exam: summaries, videos and exams for every subject in one place, with simple explanations."
  },
  // أرقام التواصل: كل واحد بيظهر في قايمة الواتساب وقايمة الاتصال
  contacts: [
    { initials: "MK", name: { ar: "م. مصطفى خليفة", en: "Eng. Mostafa Khalifa" }, role: { ar: "صاحب الموقع", en: "Site owner" }, phone: "+20 102 233 8185" },
    { initials: "RT", name: { ar: "م. ريتاج", en: "Eng. Ritaj" }, role: { ar: "فريق الموقع", en: "Site team" }, phone: "+20 121 777 4549" },
    { initials: "MA", name: { ar: "م. مصطفى علي", en: "Eng. Mostafa Ali" }, role: { ar: "فريق الموقع", en: "Site team" }, phone: "+20 111 586 8206", wa: "https://wa.me/Mostafa_Ali000?s=t" }
  ],
  ownerEmail: "mostafamemo5454@gmail.com",   // إيميلك: بيفتح كارت المؤسس الدهبي لحسابك بس
  groupLink: "https://chat.whatsapp.com/ENWvAQMlGJBFU13mniUkZc",   // لينك مجتمع الواتساب (لو سيبته # الزراير بتختفي)
  // بيانات Firebase: سيبها فاضية لحد ما تجهزها (لو فاضية، التسجيل بيتحفظ على جهاز الطالب بس)
  firebase: { apiKey: "AIzaSyCn0M4R1EZXJ2TIvMmdULanDGePkEEfUsc", authDomain: "rescue-dose.firebaseapp.com", projectId: "rescue-dose", appId: "1:304682679394:web:c9bf482cad6b1156d3253b" },

  subjects: [
    {
      id: "itess", game: 18, icon: "💻", c1: "#38bdf8", c2: "#6366f1",
      name: { ar: "IT Essentials", en: "IT Essentials" },
      desc: { ar: "الهاردوير والشبكات وأنظمة التشغيل والصيانة من الأساس.", en: "Hardware, networking, operating systems and troubleshooting from the ground up." },
      lectures: [
        { file: "Lectures_1-2_.pdf", title: { ar: "المحاضرات 1-2", en: "Lectures 1-2" } },
        { file: "Lectures_3-4_.pdf", title: { ar: "المحاضرات 3-4", en: "Lectures 3-4" } },
        { file: "Lectures_5-6_.pdf", title: { ar: "المحاضرات 5-6", en: "Lectures 5-6" } },
        { file: "Lectures_7-8_.pdf", title: { ar: "المحاضرات 7-8", en: "Lectures 7-8" } }
      ],
      videos: [
        { url: "https://youtu.be/jCCt2nFp4bc", title: { ar: "IT Essential Lec 1/2", en: "IT Essential Lec 1/2" } },
        { url: "https://youtu.be/kzNWMG8F_wI", title: { ar: "IT Essential Lec 3/4", en: "IT Essential Lec 3/4" } },
        { url: "https://youtu.be/9TZ9teA5jDQ", title: { ar: "IT Essential Lec 5/6", en: "IT Essential Lec 5/6" } },
        { url: "https://youtu.be/S1CW8VjT6IM", title: { ar: "IT Essential Lec 7/8", en: "IT Essential Lec 7/8" } }
      ],
      review: [
        { file: "The night of the exam in IT.pdf", title: { ar: "مراجعة ليلة امتحان IT Essentials", en: "The night of the exam in IT" } }
      ],
      exams: []
    },
    {
      id: "python", game: 18, icon: "🐍", c1: "#34d399", c2: "#facc15",
      name: { ar: "بايثون", en: "Python" },
      desc: { ar: "أساسيات البرمجة بلغة Python وتطبيقات عملية خطوة بخطوة.", en: "Programming basics with Python and hands-on practice, step by step." },
      lectures: [
        { file: "Lectures_1-2_.pdf", title: { ar: "المحاضرات 1-2", en: "Lectures 1-2" } },
        { file: "Lectures_3-4_.pdf", title: { ar: "المحاضرات 3-4", en: "Lectures 3-4" } },
        { file: "Lectures_5-6_.pdf", title: { ar: "المحاضرات 5-6", en: "Lectures 5-6" } },
        { file: "Lectures_7-8_.pdf", title: { ar: "المحاضرات 7-8", en: "Lectures 7-8" } }
      ],
      videos: [
        { live: true, url: "https://drive.google.com/file/d/1JA94stB25igvu_Ts_aC_-GJgDyPpaki4/view?usp=drive_link", title: { ar: "بايثون - الفيديو 1", en: "Python - Video 1" } },
        { live: true, url: "https://drive.google.com/file/d/1jYuuKrcb1h-0ccjfolbrRY41Ahgrt3SY/view?usp=drive_link", title: { ar: "بايثون - الفيديو 2", en: "Python - Video 2" } },
        { url: "https://youtu.be/jr4O2Ob1Kyw", title: { ar: "Python Lec 1/2", en: "Python Lec 1/2" } },
        { url: "https://youtu.be/oR9etp_Ewx4", title: { ar: "Python Lec 3/4", en: "Python Lec 3/4" } },
        { url: "https://youtu.be/9I23HY3eBYo", title: { ar: "Python Lec 5/6", en: "Python Lec 5/6" } },
        { url: "https://youtu.be/C2zkij8XauI", title: { ar: "Python Lec 7/8", en: "Python Lec 7/8" } }
      ],
      review: [
        { file: "The night of the Python exam.pdf", title: { ar: "مراجعة ليلة امتحان بايثون", en: "The night of the Python exam" } }
      ],
      exams: []
    },
    {
      id: "cyber", game: 18, icon: "🛡️", c1: "#8b5cf6", c2: "#f43f5e",
      name: { ar: "الأمن السيبراني", en: "Cyber Security" },
      desc: { ar: "مقدمة في الأمن السيبراني: التهديدات والحماية وإزاي تأمّن بياناتك.", en: "Intro to cyber security: threats, protection and how to secure your data." },
      lectures: [
        { file: "Lectures_1-2_.pdf", title: { ar: "المحاضرات 1-2", en: "Lectures 1-2" } },
        { file: "Lectures_3-4_.pdf", title: { ar: "المحاضرات 3-4", en: "Lectures 3-4" } },
        { file: "Lectures_5-6_.pdf", title: { ar: "المحاضرات 5-6", en: "Lectures 5-6" } }
      ],
      videos: [
        { url: "https://drive.google.com/file/d/1yYSOvxfZzEOhRqjwQa6i1kolxYWwnw8d/view?usp=drive_link", title: { ar: "فيديو الأمن السيبراني 1", en: "Cyber Security video 1" } },
        { url: "https://youtu.be/kLLOlkXcVVU", title: { ar: "Cyber Security Lec 1/2", en: "Cyber Security Lec 1/2" } },
        { url: "https://youtu.be/EEG0jS37Nr8", title: { ar: "Cyber Security Lec 3/4", en: "Cyber Security Lec 3/4" } },
        { url: "https://youtu.be/RQoeQr4rbRM", title: { ar: "Cyber Security Lec 5/6", en: "Cyber Security Lec 5/6" } }
      ],
      review: [
        { file: "The night of the exam in cybersecurity.pdf", title: { ar: "مراجعة ليلة امتحان الأمن السيبراني", en: "The night of the exam in cybersecurity" } }
      ],
      exams: []
    },
    {
      id: "math", game: 10, paper: true, icon: "➗", c1: "#fb923c", c2: "#f43f5e",
      name: { ar: "الرياضيات", en: "Math" },
      desc: { ar: "قوانين وحلول مبسطة ومسائل متحلة علشان تفهم مش تحفظ.", en: "Simple laws and solved problems so you understand instead of memorizing." },
      lectures: [
        { file: "Math_Lectures_All.pdf", title: { ar: "كل محاضرات الرياضيات", en: "All Math lectures" } }
      ],
      videos: [
        { live: true, url: "https://youtu.be/wqJZo4T5H9g", title: { ar: "Determinant and Matrix", en: "Determinant and Matrix" } },
        { live: true, url: "https://youtu.be/k_PQXhAce3g", title: { ar: "Determinant 2×2 (Normal / Gauss)", en: "Determinant 2×2 (Normal / Gauss)" } },
        { live: true, url: "https://youtu.be/Z9JHmLHIjM4", title: { ar: "Determinant 3×3 (Normal / Gauss)", en: "Determinant 3×3 (Normal / Gauss)" } },
        { live: true, url: "https://youtu.be/sWkSmwCiKTM", title: { ar: "Operations on the Matrix", en: "Operations on the Matrix" } },
        { live: true, url: "https://youtu.be/JjXqfiJR84A", title: { ar: "Transpose", en: "Transpose" } },
        { live: true, url: "https://youtu.be/Qvgdr5RdnkQ", title: { ar: "Adj A 2×2 / 3×3", en: "Adj A 2×2 / 3×3" } },
        { live: true, url: "https://youtu.be/RAj3k2TFIYY", title: { ar: "A Inverse 2×2 / 3×3", en: "A Inverse 2×2 / 3×3" } },
        { live: true, url: "https://youtu.be/oN5tOcAG06s", title: { ar: "Cramer / Inverse Method / Gauss 2×2", en: "Cramer / Inverse Method / Gauss 2×2" } },
        { live: true, url: "https://youtu.be/pL3Q0MGIAbY", title: { ar: "Cramer / Inverse Method / Gauss 3×3 and General Gauss", en: "Cramer / Inverse Method / Gauss 3×3 and General Gauss" } },
        { live: true, url: "https://youtu.be/mGU_Mg3CAyQ", title: { ar: "Eigenvalues, Eigenvectors and Aⁿ", en: "Eigenvalues, Eigenvectors and Aⁿ" } }
      ],
      exams: []
    },
    {
      id: "physics", game: 5, paper: true, icon: "⚛️", c1: "#22d3ee", c2: "#3b82f6",
      name: { ar: "الفيزياء", en: "Physics" },
      desc: { ar: "الفكرة والقانون والمسألة، كل درس في ورقتين.", en: "The idea, the law and the problem: every lesson in two pages." },
      lectures: [
        { file: "Lectures_1-2_.pdf", title: { ar: "المحاضرات 1-2", en: "Lectures 1-2" } },
        { file: "Lectures_5-6_.pdf", title: { ar: "المحاضرات 5-6", en: "Lectures 5-6" } },
        { file: "Lectures_7-8_9_.pdf", title: { ar: "المحاضرات 7-8-9", en: "Lectures 7-8-9" } }
      ],
      videos: [
        { live: true, url: "https://drive.google.com/file/d/143Jw1mn7WQNweQzvLX3qCkhCfgz1o31_/view?usp=drive_link", title: { ar: "فيديو الفيزياء 1", en: "Physics video 1" } },
        { url: "https://youtu.be/YH3QgZBYA5w", title: { ar: "Physics part 1", en: "Physics part 1" } },
        { url: "https://youtu.be/XcQGRiiRFrE", title: { ar: "Physics part 2", en: "Physics part 2" } }
      ],
      review: [
        { file: "The night of the physics exam.pdf", title: { ar: "مراجعة ليلة امتحان الفيزياء", en: "The night of the physics exam" } }
      ],
      exams: []
    },
    {
      id: "english", game: 18, icon: "🔤", c1: "#f472b6", c2: "#fbbf24",
      name: { ar: "اللغة الإنجليزية", en: "English" },
      desc: { ar: "قواعد ومفردات وتدريبات علشان تعدّي الامتحان بثقة.", en: "Grammar, vocabulary and practice to pass your exam with confidence." },
      lectures: [
        { file: "All the English lectures.pdf", title: { ar: "كل محاضرات الإنجليزي", en: "All the English lectures" } },
        { file: "All the English sections.pdf", title: { ar: "كل سكاشن الإنجليزي", en: "All the English sections" } }
      ],
      videos: [
        { url: "https://youtu.be/5cj8dJnGOJ0", title: { ar: "English Lectures", en: "English Lectures" } },
        { url: "https://youtu.be/SuonkYI2VAA", title: { ar: "English sections", en: "English sections" } }
      ],
      review: [
        { file: "The night of the English exam.pdf", title: { ar: "مراجعة ليلة امتحان الإنجليزي", en: "The night of the English exam" } }
      ],
      exams: []
    }
  ]
};

/* =====================================================
   النصوص (عربي / إنجليزي)
   ===================================================== */
const I18N = {
  ar: {
    review: "ليلة الامتحان", kicker: "⚡ ذاكر بسرعة · افهم أسرع · انجح", cta_start: "ابدأ الجرعة 🚀",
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
    gate_title: "سجّل الأول علشان تدخل 👋", gate_sub: "اكتب إيميلك وكلمة مرور من اختيارك، ومعاهم كود التفعيل اللي بعتهولك صاحب الموقع.",
    f_email: "البريد الإلكتروني", f_password: "كلمة المرور", f_code: "كود التفعيل",
    f_first: "الاسم الأول", f_last: "الاسم الثاني", f_section: "السكشن", gate_go: "إنشاء حساب", gate_back: "رجوع للرئيسية", gate_login: "تسجيل الدخول",
    gate_title_login: "أهلاً بيك تاني 👋", gate_sub_login: "ادخل بإيميلك وكلمة المرور.",
    gate_tog_login: "عندك حساب؟ سجّل دخول", gate_tog_reg: "جديد؟ اعمل حساب بكود التفعيل", gate_forgot: "نسيت كلمة المرور؟",
    e_code_nf: "الكود غلط أو مش موجود.", e_code_used: "الكود ده اتستخدم قبل كده.", e_code_fmt: "اكتب كود التفعيل صح (حروف إنجليزي وأرقام وشرطة).",
    e_email_exists: "الإيميل ده مسجّل بالفعل. جرّب تسجيل الدخول.", e_weak: "كلمة المرور ضعيفة، اختار واحدة أقوى.", e_bad_email: "الإيميل مش صحيح.",
    e_cred: "الإيميل أو كلمة المرور غلط.", e_many: "محاولات كتير. استنى شوية وجرّب تاني.", e_noprofile: "الحساب ده مالوش بيانات طالب. سجّل بكود تفعيل.",
    e_name: "اكتب اسمك بحروف عربي أو إنجليزي بس (من 2 لـ 20 حرف) وبدون ألفاظ غير لائقة.", e_section: "اكتب سكشن صحيح (حروف وأرقام بس).", e_pw_len: "كلمة المرور لازم تكون 8 حروف على الأقل.",
    e_rules: "صاحب الموقع لسه ماظبطش قواعد Firebase.", e_reset_sent: "لو الإيميل مسجّل هيوصلك لينك تغيير كلمة المرور 📧",
    gate_note: "بنسجّل الاسم والسكشن والإيميل بس، وكلمة المرور متخزّنة مشفّرة عند Firebase.", g_free: "مجاني",
    err_empty: "املا كل الخانات الأول.", err_net: "حصلت مشكلة في الاتصال. اتأكد من النت وجرّب تاني.", welcome: "أهلاً يا",
    install_app: "ثبّت التطبيق 📲", footer: "عمل م. مصطفى خليفة علشان طلبة الدفعة. لو الموقع فادك، شاركه مع زمايلك. 🔥", lang_btn: "EN"
  },
  en: {
    review: "Exam night", kicker: "⚡ Study fast · Understand faster · Pass", cta_start: "Start the dose 🚀",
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
    gate_title: "Register first to enter 👋", gate_sub: "Enter your email, a password of your choice, and the activation code the site owner sent you.",
    f_email: "Email", f_password: "Password", f_code: "Activation code",
    f_first: "First name", f_last: "Last name", f_section: "Section", gate_go: "Create account", gate_back: "Back to home", gate_login: "Log in",
    gate_title_login: "Welcome back 👋", gate_sub_login: "Log in with your email and password.",
    gate_tog_login: "Have an account? Log in", gate_tog_reg: "New here? Create an account with a code", gate_forgot: "Forgot your password?",
    e_code_nf: "The code is wrong or does not exist.", e_code_used: "This code has already been used.", e_code_fmt: "Enter the activation code correctly (letters, digits and dashes).",
    e_email_exists: "This email is already registered. Try logging in.", e_weak: "The password is too weak, choose a stronger one.", e_bad_email: "The email is not valid.",
    e_cred: "Wrong email or password.", e_many: "Too many attempts. Wait a bit and try again.", e_noprofile: "This account has no student data. Register with an activation code.",
    e_name: "Use Arabic or English letters only (2 to 20 characters), with no inappropriate words.", e_section: "Enter a valid section (letters and digits only).", e_pw_len: "The password must be at least 8 characters.",
    e_rules: "The site owner has not set up the Firebase rules yet.", e_reset_sent: "If the email is registered, a reset link is on its way 📧",
    gate_note: "We only save your name, section and email. Your password is stored encrypted by Firebase.", g_free: "Free",
    err_empty: "Please fill in every field.", err_net: "Connection problem. Check your internet and try again.", welcome: "Welcome,",
    install_app: "Install the app 📲", footer: "Made by Eng. Mostafa Khalifa for our class. If it helps you, share it with your friends. 🔥", lang_btn: "عربي"
  }
};

/* نصوص لعبة «فترة تسخين» (بتغطّي على النصوص القديمة للامتحانات) */
Object.assign(I18N.ar, {
  exams: "فترة تسخين", p_prog_exam: "مستويات التسخين اللي خلصتها",
  b_solve: "حلّال", bd_solve: "عدّي أول مستوى في فترة تسخين",
  warm_soon_t: "تحت الإنشاء 🚧", warm_soon_d: "انتظر قريباً! بنجهّز لعبة فترة التسخين للمادة دي.",
  warm_hero_t: "فترة تسخين 🔥", warm_hero_d: "العب مع روبو 🤖: كل مستوى 10 أسئلة، وبعد ما تختار إجابة معاك {n} ثواني تتأكد منها. جِب {p} من 10 عشان تعدّي وتفتح المستوى اللي بعده.",
  warm_model: "نموذج", warm_ch: "الفصل", warm_lv: "المستوى", warm_q: "سؤال", warm_qn: "سؤال", warm_sec: " ث", warm_snd_on: "الصوت شغّال", warm_snd_off: "الصوت مقفول", warm_new: "جديد",
  warm_locked: "خلّص المستوى اللي قبله الأول 🔒",
  warm_r1: "⏱ بعد ما تختار إجابة معاك {n} ثواني تتأكد منها أو تغيّرها", warm_r2: "🤔 روبو هيسألك «متأكد؟» قبل ما تقفل إجابتك", warm_r3: "⭐ جِب {p} من {t} على الأقل عشان تعدّي وتفتح المستوى اللي بعده",
  warm_go: "يلا نبدأ ▶", warm_yes: "أيوه متأكد ✅", warm_no: "لأ، هغيّر ↩", warm_next: "التالي ▶", warm_finish: "شوف النتيجة 🏁",
  warm_score: "نتيجتك", warm_retry: "إعادة المستوى 🔁", warm_nextlv: "المستوى التالي ▶", warm_back: "رجوع للمستويات",
  warm_review: "راجع أخطاءك ({n})", warm_unit: "مستوى",
  warm_paper: "📝 مهم: مسك ورقة وقلم وحُلّ المسألة الأول، وبعدين اختار الإجابة", warm_paper_tag: "📝 ورقة وقلم الأول",
  warm_quick: "امتحان سريع", warm_quick_d: "10 أسئلة عشوائية من كل المستويات",
  warm_mist: "أخطائي", warm_mist_d: "راجع {n} سؤال غلطت فيهم قبل كده", warm_mist_none: "مفيش أخطاء متسجّلة لسه 👏", warm_again: "جولة جديدة 🔁",
  lb_btn: "لوحة المتصدرين", lb_hint: "شوف ترتيبك وسط زمايلك.", lb_title: "لوحة المتصدرين 🏆", lb_xp: "⭐ XP", lb_stars: "🌟 النجوم",
  lb_join_t: "عايز تظهر في اللوحة؟", lb_join_d: "هيظهر اسمك الأول وأول حرف من اسم العيلة مع نقاطك.", lb_hide: "اخفي اسمي (أظهر كـ «طالب مجهول»)", lb_join: "انضم للمنافسة 🚀",
  lb_leave: "اخرج من اللوحة", lb_loading: "بنحمّل الترتيب…", lb_empty: "لسه مفيش حد في اللوحة. كن أول واحد! 🥇",
  lb_err: "الترتيب ماتحمّلش. اتأكد من النت وجرّب تاني.", lb_perm: "لازم صاحب الموقع يضيف قواعد اللوحة في Firebase الأول.", lb_you: "إنت", lb_anon: "طالب مجهول", lb_lv: "مستوى",
  lb_me: "ترتيبك: {r} من أعلى {n}", lb_out: "إنت برا أعلى {n} لسه. كمّل! 💪", lb_synced: "اتحدّثت نقاطك ✅",
  warm_loading: "بنجهّز الأسئلة… ثانية واحدة 🤖", warm_err: "الأسئلة ماتحمّلتش. اتأكد من النت وجرّب تاني.", warm_retry_load: "جرّب تاني"
});
Object.assign(I18N.en, {
  exams: "Warm-up", p_prog_exam: "Warm-up levels cleared",
  b_solve: "Solver", bd_solve: "Clear your first Warm-up level",
  warm_soon_t: "Under construction 🚧", warm_soon_d: "Coming soon! We're building the Warm-up game for this subject.",
  warm_hero_t: "Warm-up 🔥", warm_hero_d: "Play with Robo 🤖: every level has 10 questions, and after you pick an answer you get {n} seconds to be sure. Score {p}/10 to pass and unlock the next level.",
  warm_model: "Model", warm_ch: "Ch.", warm_lv: "Level", warm_q: "questions", warm_qn: "Q", warm_sec: "s", warm_snd_on: "Sound on", warm_snd_off: "Sound off", warm_new: "New",
  warm_locked: "Clear the previous level first 🔒",
  warm_r1: "⏱ After you pick an answer you get {n} seconds to confirm or change it", warm_r2: "🤔 Robo will ask “Are you sure?” before locking your answer", warm_r3: "⭐ Score at least {p}/{t} to pass and unlock the next level",
  warm_go: "Let's go ▶", warm_yes: "Yes, I'm sure ✅", warm_no: "No, let me change ↩", warm_next: "Next ▶", warm_finish: "See my result 🏁",
  warm_score: "Your score", warm_retry: "Retry level 🔁", warm_nextlv: "Next level ▶", warm_back: "Back to levels",
  warm_review: "Review your mistakes ({n})", warm_unit: "levels",
  warm_paper: "📝 Important: grab a pen and paper and solve the problem first, then choose your answer", warm_paper_tag: "📝 Pen & paper first",
  warm_quick: "Quick exam", warm_quick_d: "10 random questions from all levels",
  warm_mist: "My mistakes", warm_mist_d: "Review {n} questions you got wrong before", warm_mist_none: "No mistakes recorded yet 👏", warm_again: "New round 🔁",
  lb_btn: "Leaderboard", lb_hint: "See how you rank among classmates.", lb_title: "Leaderboard 🏆", lb_xp: "⭐ XP", lb_stars: "🌟 Stars",
  lb_join_t: "Want to appear on the board?", lb_join_d: "Your first name and last initial will show with your score.", lb_hide: "Hide my name (show as “Anonymous”)", lb_join: "Join the competition 🚀",
  lb_leave: "Leave the board", lb_loading: "Loading the ranking…", lb_empty: "Nobody's here yet. Be the first! 🥇",
  lb_err: "Couldn't load the ranking. Check your internet and try again.", lb_perm: "The site owner must add the leaderboard rules in Firebase first.", lb_you: "You", lb_anon: "Anonymous", lb_lv: "levels",
  lb_me: "Your rank: {r} of top {n}", lb_out: "You're outside the top {n} for now. Keep going! 💪", lb_synced: "Score updated ✅",
  warm_loading: "Getting the questions ready… 🤖", warm_err: "Couldn't load the questions. Check your internet and try again.", warm_retry_load: "Try again"
});

/* =====================================================
   من هنا تحت: منطق الموقع (مش لازم تعدّل)
   ===================================================== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isLite = document.documentElement.classList.contains("lite");
const isTouch = matchMedia("(pointer: coarse)").matches;   // موبايل/تابلت: خفّفنا الحركة والشرار
let lang = "ar";
try { lang = localStorage.getItem("lang") || "ar"; } catch (e) {}
if (!I18N[lang]) lang = "ar";
const t = (k) => I18N[lang][k];

let activeSubject = null;   // المادة المفتوحة دلوقتي
let activeTab = "lectures"; // lectures | videos | exams
let current = null;         // الصفحة الحالية: home أو s/<id>

CONFIG.subjects.forEach((s) => { s.review = s.review || []; s.lectures = s.lectures || []; s.videos = s.videos || []; s.exams = s.exams || []; });
// لعبة فترة تسخين: لو المادة ليها أسئلة في quiz-data.js، كل مستوى بيتحسب كـ «امتحان» في التقدم والـ XP
CONFIG.subjects.forEach((s) => {
  s.levels = null;   // الأسئلة بتتحمّل لما الطالب يفتح تاب فترة تسخين (علشان الموقع يفتح أسرع)
  if (s.game) s.exams = Array.from({ length: s.game }, (_, i) => ({ file: "warm-" + (i + 1), game: true, title: { ar: "المستوى " + (i + 1), en: "Level " + (i + 1) } }));
});
function loadQuiz(s) {
  if (s.levels) return Promise.resolve(s.levels);
  if (s._p) return s._p;
  s._p = new Promise((ok, no) => {
    const sc = document.createElement("script");
    sc.src = "quiz-" + s.id + ".js";
    sc.onload = () => {
      const qd = (window.QUIZ_DATA || {})[s.id];
      if (qd && qd.levels && qd.levels.length) { s.levels = qd.levels; s.chLabel = qd.chLabel || null; ok(s.levels); } else no(new Error("empty"));
    };
    sc.onerror = () => no(new Error("load"));
    document.head.appendChild(sc);
  }).catch((e) => { s._p = null; throw e; });
  return s._p;
}
const KIND_OF_TAB = { lectures: "lec", review: "lec", videos: "vid", exams: "exam" };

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
    : ["#2bff88", "#19e6c1", "#22d3ee", "#7dffc4", "#2ee59d", "#fff"];
  for (let i = 0, n = isTouch ? 12 : 26; i < n; i++) {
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

/* برشام صغير (الثيم العادي) وبابا نويل صغير (الكريسماس) متفرّقين في الخلفية، ثابتين وخفيفين */
function makeConfetti() {
  const box = $("#confetti");
  if (!box) return;
  const n = isTouch ? 10 : 18, cols = [["#19e6a0", "#fff3e0"], ["#ff2d55", "#ffd36b"], ["#ffc233", "#fff"], ["#9b5cff", "#fff"], ["#38bdf8", "#fff"]];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const x = (i % 6) / 6 * 100 + rnd() * 12, y = Math.floor(i / 6) * (100 / Math.ceil(n / 6)) + rnd() * 18;
    const sz = 22 + rnd() * 24, rot = Math.round(rnd() * 360), c = cols[i % cols.length];
    const p = document.createElement("i");
    p.className = "cf cf-p";
    p.style.cssText = "left:" + x.toFixed(1) + "%;top:" + y.toFixed(1) + "%;width:" + (sz * 1.9).toFixed(0) + "px;height:" + sz.toFixed(0) + "px;rotate:" + rot + "deg;--pa:" + c[0] + ";--pb:" + c[1];
    const s = document.createElement("i");
    s.className = "cf cf-s"; s.textContent = "🎅";
    s.style.cssText = "left:" + ((x + 4) % 100).toFixed(1) + "%;top:" + ((y + 5) % 100).toFixed(1) + "%;font-size:" + (sz * 1.1).toFixed(0) + "px;rotate:" + Math.round(rnd() * 40 - 20) + "deg";
    box.appendChild(p); box.appendChild(s);
  }
}
function makeEmbers() {
  const box = $("#embers");
  if (!box || reduceMotion || isLite) return;
  for (let i = 0, n = isTouch ? 7 : 18; i < n; i++) {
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
    ce.textContent = "🎮 " + (s.exams.length || "🚧"); ce.title = t("exams");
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

let vidPick = { subj: null, sec: null };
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
  // تبويب الفيديوهات: الطالب يختار القسم (اللايف أو المنصة) وبعدين يظهر. في البحث بتظهر كل النتايج
  let list = shown;
  if (kind === "vid" && !q) {
    if (vidPick.subj !== subj.id) vidPick = { subj: subj.id, sec: null };
    const bar = document.createElement("div"); bar.className = "vpick";
    [["live", "🔴", "فيديوهات اللايف", "Live videos"], ["site", "🎬", "فيديوهات المنصة", "Platform videos"]].forEach(([sec, icon, ar, en]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "vtile " + sec + (vidPick.sec === sec ? " on" : "");
      b.setAttribute("aria-expanded", vidPick.sec === sec);
      b.innerHTML = "<i></i><b></b><small></small>";
      b.querySelector("i").textContent = icon;
      b.querySelector("b").textContent = lang === "en" ? en : ar;
      b.querySelector("small").textContent = items.filter((v) => !!v.live === (sec === "live")).length + (lang === "en" ? " videos" : " فيديو");
      b.addEventListener("click", () => { vidPick.sec = vidPick.sec === sec ? null : sec; renderList(grid, items, query, kind, subj); });
      bar.appendChild(b);
    });
    grid.appendChild(bar);
    if (!vidPick.sec) return;
    list = shown.filter((v) => !!v.live === (vidPick.sec === "live"));
    if (!list.length) { const e = document.createElement("p"); e.className = "empty vnone"; e.textContent = lang === "en" ? "No videos here yet" : "لسه مفيش فيديوهات في القسم ده"; grid.appendChild(e); }
  }
  list.forEach((it, i) => {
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
      const path = CONFIG.pdfBase + subj.id + "/" + encodeURIComponent(it.file);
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
    card.querySelector(".row").appendChild(reportLink(subj, (kind === "vid" ? "الفيديو: " : "الملف: ") + it.title.ar + "\n" + (it.url || it.file || "")));
    const p = card.querySelector("p");
    if (it.desc && it.desc[lang]) p.textContent = it.desc[lang]; else p.remove();
    card.querySelector(".view").addEventListener("click", () => openViewer(it, subj, kind, card));
    grid.appendChild(card);
    addReveal(grid, card);
  });
}

/* 🚩 بلّغ عن غلطة: الطالب يختار يبعت لمين، وتتفتح رسالة واتساب جاهزة.
   الأسماء والأرقام من CONFIG.contacts */
function reportLink(subj, what) {
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "btn report";
  btn.textContent = lang === "en" ? "🚩 Report a mistake" : "🚩 بلّغ عن غلطة";
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const st = getStudent();
    const msg = ["🚩 بلاغ عن غلطة", "المادة: " + ((subj.name || subj.title || {}).ar || subj.id), what, st ? "الطالب: " + st.first + " " + st.last + " - سكشن " + st.section : ""].filter(Boolean).join("\n");
    const box = document.createElement("div");
    box.className = "card-box report-box";
    const add = (tag, text) => { const x = document.createElement(tag); x.textContent = text; box.append(x); return x; };
    add("h3", lang === "en" ? "Send the report to:" : "تبعت البلاغ لمين؟");
    const list = document.createElement("div"); list.className = "report-list";
    CONFIG.contacts.forEach((c, n) => {
      const a = document.createElement("a");
      a.className = "pcard wa"; a.style.setProperty("--i", n); a.target = "_blank"; a.rel = "noopener";
      // الرقم نفسه (مش لينك اليوزر) علشان الشات يتفتح على طول والرسالة مكتوبة
      a.href = "https://wa.me/" + c.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg);
      a.innerHTML = '<span class="pav"></span><span class="ct"><b></b><small></small><span class="num ltr"></span></span><span class="act"></span>';
      a.querySelector(".pav").textContent = c.initials;
      a.querySelector("b").textContent = c.name[lang];
      a.querySelector("small").textContent = c.role[lang];
      a.querySelector(".num").textContent = c.phone;
      a.querySelector(".act").textContent = t("act_wa");
      a.addEventListener("click", () => setTimeout(() => box.remove(), 300));
      list.append(a);
    });
    box.append(list);
    const no = add("button", lang === "en" ? "Cancel" : "إلغاء");
    no.type = "button"; no.className = "btn";
    no.addEventListener("click", () => box.remove());
    document.body.append(box);
  });
  return btn;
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
  $("#tcExams").textContent = s.exams.length || "🚧";
  $("#tcReview").textContent = s.review.length;
  $$("#tabs .tab").forEach((b) => {
    if (b.dataset.tab === "review") b.hidden = !s.review.length;
    const on = b.dataset.tab === activeTab;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  $("#searchSub").style.visibility = activeTab === "exams" && s.game ? "hidden" : "";
  if (activeTab === "exams" && (s.game || !s.exams.length)) renderWarm($("#gridSub"), s);
  else renderList($("#gridSub"), s[activeTab], $("#searchSub").value, KIND_OF_TAB[activeTab], s);
}

$$("#tabs .tab").forEach((b) => b.addEventListener("click", () => {
  if (activeTab === b.dataset.tab) return;
  activeTab = b.dataset.tab;
  delete $("#gridSub").dataset.seen;
  renderSubject();
}));
$("#searchSub").addEventListener("input", renderSubject);

/* =====================================================
   🎮 فترة تسخين: لعبة الأسئلة مع روبو
   - الأسئلة جاية من quiz-data.js (كل مستوى = 10 أسئلة)
   - الوقت وعدد الأسئلة ونسبة النجاح من CONFIG.warm
   ===================================================== */
const WARM = Object.assign({ seconds: 10, pass: 6, unlockAll: false }, CONFIG.warm || {});

const ROBOT_SVG = `<svg viewBox="0 0 160 196" aria-hidden="true" focusable="false">
  <ellipse class="rb-shadow" cx="80" cy="188" rx="36" ry="6"/>
  <g class="rb-all">
    <g class="rb-ant"><line x1="80" y1="26" x2="80" y2="12" stroke="#9fb0d8" stroke-width="4" stroke-linecap="round"/><circle class="rb-bulb" cx="80" cy="9" r="6"/></g>
    <rect class="rb-ear" x="28" y="46" width="10" height="26" rx="5"/><rect class="rb-ear" x="122" y="46" width="10" height="26" rx="5"/>
    <g class="rb-arm l"><rect class="rb-limb" x="30" y="104" width="14" height="38" rx="7"/><circle class="rb-hand" cx="37" cy="146" r="8"/></g>
    <g class="rb-arm r"><rect class="rb-limb" x="116" y="104" width="14" height="38" rx="7"/><circle class="rb-hand" cx="123" cy="146" r="8"/></g>
    <rect class="rb-limb" x="58" y="156" width="15" height="24" rx="6"/><rect class="rb-limb" x="87" y="156" width="15" height="24" rx="6"/>
    <rect class="rb-torso" x="46" y="98" width="68" height="60" rx="22" fill="url(#rbBody)"/>
    <rect class="rb-panel" x="61" y="111" width="38" height="26" rx="9"/>
    <circle class="rb-led l1" cx="71" cy="124" r="4"/><circle class="rb-led l2" cx="80" cy="124" r="4"/><circle class="rb-led l3" cx="89" cy="124" r="4"/>
    <rect class="rb-head" x="36" y="24" width="88" height="68" rx="26" fill="url(#rbHead)"/>
    <rect class="rb-gloss" x="48" y="29" width="34" height="6" rx="3"/>
    <rect class="rb-screen" x="46" y="34" width="68" height="48" rx="18"/>
    <ellipse class="rb-cheek" cx="54" cy="68" rx="7" ry="4"/><ellipse class="rb-cheek" cx="106" cy="68" rx="7" ry="4"/>
    <g class="e-n"><ellipse class="rb-eye" cx="65" cy="54" rx="6.5" ry="8.5"/><ellipse class="rb-eye" cx="95" cy="54" rx="6.5" ry="8.5"/></g>
    <g class="e-h"><path class="ey" d="M57 58 Q65 45 73 58"/><path class="ey" d="M87 58 Q95 45 103 58"/></g>
    <g class="e-s"><path class="ey" d="M57 51 Q65 62 73 51"/><path class="ey" d="M87 51 Q95 62 103 51"/><path class="rb-tear" d="M72 60 q-4 7 0 10 q4 -3 0 -10z"/></g>
    <g class="e-t"><ellipse class="rb-eye" cx="65" cy="54" rx="6.5" ry="8.5"/><ellipse class="rb-eye" cx="95" cy="56" rx="5" ry="5"/><path class="ey" style="stroke-width:3.4" d="M85 42 L105 37"/></g>
    <path class="mo m-n" d="M72 71 H88"/>
    <path class="mo fill m-h" d="M67 65 Q80 82 93 65 Z"/>
    <path class="mo m-s" d="M70 75 Q80 65 90 75"/>
    <ellipse class="mo fill m-o" cx="80" cy="71" rx="6" ry="5"/>
    <g class="rb-hat"><path d="M40 32 C44 4 74 -8 106 0 C116 6 122 20 124 32 Z" fill="#e0162b"/><circle cx="108" cy="0" r="9" fill="#fff"/><rect x="34" y="25" width="92" height="13" rx="6.5" fill="#fff"/></g>
  </g>
</svg>`;

const RB = {
  ar: {
    intro: ["أهلاً! أنا روبو 🤖 هسألك 10 أسئلة. اختار إجابتك، وبعدها معاك " + WARM.seconds + " ثواني تتأكد منها. جاهز؟"],
    ask: ["فكّر كويس 🧠", "ركّز معايا! 🎯", "اختار إجابتك 👇", "يلا يا بطل! 💪", "خد وقتك واختار 😉"],
    sure: ["إنت متأكد؟ 🤔", "ده اختيارك النهائي؟", "فكّر تاني... متأكد؟ 😏", "متأكد 100%؟ 🧐", "هتقفل الإجابة دي؟"],
    right: ["برافو عليك! 🔥", "إجابة صح! دماغك شغالة 🧠⚡", "ممتاز! كمّل كده 💪", "يا سلام! 🎯", "صح! إنت وحش 🚀", "مظبوط! 🌟"],
    wrong: ["معلش، غلطة بسيطة 🤗", "قريب! المرة الجاية إن شاء الله", "مش مشكلة، الغلط بيعلّم 💡", "أوه! مش دي 😅"],
    timeout: ["الوقت خلص! ⏰", "اتأخرت شوية! ⌛", "الوقت راح منك 😬"],
    timeoutpick: "الوقت خلص فقفلت اختيارك ⏰",
    answer: "الإجابة الصح:",
    streak3: "٣ إجابات صح ورا بعض! 🔥", streak5: "٥ ورا بعض! إنت مولّع 🔥🔥", streak8: "٨ ورا بعض!! إنت أسطورة 👑",
    end3: "عاش! 3 نجوم! إنت جاهز للامتحان 🏆", end2: "حلو أوي! شوية كمان وتجيب 3 نجوم ⭐", end1: "عدّيت المستوى! لسه فيه مجال تتحسن 💪", end0: "ماتزعلش! راجع الأخطاء وجرّب تاني، أنا معاك 🤖❤️"
  },
  en: {
    intro: ["Hi! I'm Robo 🤖 I'll ask you 10 questions. Pick your answer, then you get " + WARM.seconds + " seconds to be sure. Ready?"],
    ask: ["Think it through 🧠", "Focus! 🎯", "Pick your answer 👇", "Let's go, champ! 💪", "Take your time and choose 😉"],
    sure: ["Are you sure? 🤔", "Is that your final answer?", "Think again... sure? 😏", "100% sure? 🧐", "Lock this one in?"],
    right: ["Well done! 🔥", "Correct! Your brain is on fire 🧠⚡", "Excellent! Keep it up 💪", "Nailed it! 🎯", "Right! You're a beast 🚀", "Spot on! 🌟"],
    wrong: ["Oops, a small slip 🤗", "So close! Next time", "No worries, mistakes teach 💡", "Oh! Not that one 😅"],
    timeout: ["Time's up! ⏰", "Too slow this time! ⌛", "The clock beat you 😬"],
    timeoutpick: "Time's up, so I locked your pick ⏰",
    answer: "Correct answer:",
    streak3: "3 correct in a row! 🔥", streak5: "5 in a row! You're on fire 🔥🔥", streak8: "8 in a row!! Legend 👑",
    end3: "Awesome! 3 stars! You're exam-ready 🏆", end2: "Great job! A little more for 3 stars ⭐", end1: "Level cleared! Still room to improve 💪", end0: "Don't worry! Review your mistakes and try again, I'm with you 🤖❤️"
  }
};
const rbLast = {};
function rbSay(cat) {
  const a = RB.en[cat];
  if (!Array.isArray(a)) return a;
  let i = Math.floor(Math.random() * a.length);
  if (a.length > 1 && i === rbLast[cat]) i = (i + 1) % a.length;
  rbLast[cat] = i;
  return a[i];
}
function warmShuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function getWarm() { try { return JSON.parse(localStorage.getItem("warm") || "{}") || {}; } catch (e) { return {}; } }
function setWarm(w) { try { localStorage.setItem("warm", JSON.stringify(w)); } catch (e) {} }
function warmStars(sc) { return sc >= 9 ? 3 : sc >= 8 ? 2 : sc >= WARM.pass ? 1 : 0; }


/* ---------- صوت روبو: مؤثرات (Web Audio) + صوت بيقرا (لو الجهاز فيه صوت) ---------- */
const SND = { on: true, ctx: null };
try { SND.on = localStorage.getItem("warmSound") !== "0"; } catch (e) {}
function sndCtx() {
  if (!SND.on) return null;
  if (!SND.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { SND.ctx = new C(); } catch (e) { return null; } }
  if (SND.ctx.state === "suspended") SND.ctx.resume();
  return SND.ctx;
}
function tone(f, d, type, vol, at) {
  const c = sndCtx(); if (!c) return;
  const t0 = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain();
  o.type = type || "sine"; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + d + 0.03);
}
const SFX = {
  blip() { for (let i = 0; i < 3; i++) tone(420 + Math.random() * 520, 0.07, "square", 0.05, i * 0.085); },
  pick() { tone(520, 0.08, "triangle", 0.13); tone(780, 0.1, "triangle", 0.11, 0.07); },
  sure() { tone(440, 0.12, "sine", 0.15, 0.1); tone(660, 0.22, "sine", 0.15, 0.24); },
  right() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, "triangle", 0.17, i * 0.09)); },
  wrong() { tone(230, 0.25, "sawtooth", 0.11); tone(150, 0.38, "sawtooth", 0.11, 0.2); },
  tick(hi) { tone(hi ? 1250 : 850, 0.05, "square", 0.07); },
  timeout() { tone(330, 0.16, "square", 0.1); tone(330, 0.16, "square", 0.1, 0.22); },
  win() { [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, "triangle", 0.17, i * 0.12)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.32, "sine", 0.15, i * 0.22)); }
};
function sfx(name, a) { if (!SND.on) return; try { SFX[name](a); } catch (e) {} }
const hasTTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
if (hasTTS) { try { speechSynthesis.getVoices(); } catch (e) {} }
function speak(text, l, queue) {
  if (!SND.on || !hasTTS || !text) return;
  const clean = text.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u200D]/gu, "").replace(/\s+/g, " ").trim();
  if (!clean) return;
  try {
    const want = l === "ar" ? "ar" : "en";
    const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.toLowerCase().indexOf(want) === 0);
    if (l === "ar" && !v) return;               // مفيش صوت عربي على الجهاز: نسكت بدل ما يقرا غلط
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = v ? v.lang : "en-US"; if (v) u.voice = v;
    u.rate = 1.03; u.pitch = 1.45;               // نبرة روبوت خفيفة
    speechSynthesis.speak(u);
  } catch (e) {}
}
function warmSoundBtn() {
  const b = $("#wgSnd");
  b.textContent = SND.on ? "🔊" : "🔇";
  b.title = b.ariaLabel = t(SND.on ? "warm_snd_on" : "warm_snd_off");
}

/* ---------- تاب «فترة تسخين» جوه صفحة المادة ---------- */
function renderWarm(grid, s) {
  grid.textContent = "";
  if (s.game && !s.levels) {
    const e = document.createElement("div");
    e.className = "soon glass";
    e.innerHTML = '<span class="ico" aria-hidden="true" style="background:none;font-size:2.4rem;animation:none">🤖</span><strong></strong><span class="d"></span>';
    e.querySelector("strong").textContent = t("warm_loading");
    grid.appendChild(e);
    loadQuiz(s).then(() => { if (activeSubject === s && activeTab === "exams" && !$("#v-subject").hidden) renderWarm(grid, s); })
      .catch(() => {
        if (activeSubject !== s || activeTab !== "exams") return;
        e.querySelector("strong").textContent = t("warm_err");
        const b = document.createElement("button"); b.type = "button"; b.className = "btn primary"; b.textContent = t("warm_retry_load");
        b.addEventListener("click", () => renderWarm(grid, s));
        e.appendChild(b);
      });
    return;
  }
  if (!s.levels) {
    const e = document.createElement("div");
    e.className = "soon glass";
    e.innerHTML = '<span class="ico" aria-hidden="true" style="background:none;font-size:2.6rem;animation:none">🚧</span><strong></strong><span class="d"></span>';
    e.querySelector("strong").textContent = t("warm_soon_t");
    e.querySelector(".d").textContent = t("warm_soon_d");
    grid.appendChild(e);
    return;
  }
  const prog = getProg(), wm = getWarm();
  const keyOf = (i) => itemKey(s, s.exams[i], "exam");
  let done = 0, stars = 0;
  s.exams.forEach((it, i) => { if (prog.solved[keyOf(i)]) done++; const b = wm[keyOf(i)]; if (b) stars += b.stars || 0; });

  const hero = document.createElement("div");
  hero.className = "warm-hero glass reveal";
  hero.innerHTML = '<div class="robot" data-mood="happy">' + ROBOT_SVG + '</div><div><h3></h3><p></p><div class="wh-stats"><span class="a"></span><span class="b"></span></div></div>';
  hero.querySelector("h3").textContent = t("warm_hero_t");
  hero.querySelector("p").textContent = t("warm_hero_d").replace("{n}", WARM.seconds).replace("{p}", WARM.pass);
  hero.querySelector(".a").textContent = "🏁 " + done + "/" + s.levels.length;
  hero.querySelector(".b").textContent = "⭐ " + stars + "/" + (s.levels.length * 3);
  grid.appendChild(hero); addReveal(grid, hero);

  const modes = document.createElement("div");
  modes.className = "wmodes";
  const mc = mistCount(s);
  [["quick", "⚡", t("warm_quick"), t("warm_quick_d"), true], ["mist", "🧠", t("warm_mist"), mc ? t("warm_mist_d").replace("{n}", mc) : t("warm_mist_none"), mc > 0]].forEach((m) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "wmode glass reveal"; b.disabled = !m[4];
    b.innerHTML = '<span class="mi" aria-hidden="true"></span><span class="mt"><b></b><small></small></span>';
    b.querySelector(".mi").textContent = m[1]; b.querySelector("b").textContent = m[2]; b.querySelector("small").textContent = m[3];
    b.addEventListener("click", () => warmOpen(s, 0, m[0]));
    modes.appendChild(b); addReveal(grid, b);
  });
  grid.appendChild(modes);

  s.levels.forEach((lv, i) => {
    if (i % 6 === 0) {
      const sep = document.createElement("div");
      sep.className = "warm-sep"; sep.textContent = t("warm_model") + " " + lv.model;
      grid.appendChild(sep);
    }
    const key = keyOf(i), b = wm[key];
    const unlocked = WARM.unlockAll || i === 0 || !!prog.solved[keyOf(i - 1)];
    const state = prog.solved[key] ? "done" : unlocked ? "open" : "locked";
    const card = document.createElement("button");
    card.type = "button";
    card.className = "wlv glass reveal";
    card.dataset.state = state;
    card.style.setProperty("--delay", ((i % 6) * 0.07) + "s");
    card.innerHTML = '<span class="wlv-lock" aria-hidden="true"></span><span class="wlv-n"></span><span class="wlv-ch"></span><span class="wlv-meta"></span><span class="wlv-foot"><span class="wlv-stars"></span><span class="wlv-best"></span></span>';
    card.querySelector(".wlv-n").textContent = String(i + 1).padStart(2, "0");
    card.querySelector(".wlv-ch").textContent = lv[lang];
    card.querySelector(".wlv-meta").textContent = t("warm_lv") + " " + (i + 1) + " · " + lv.qs.length + " " + t("warm_q");
    const st = card.querySelector(".wlv-stars"), n = b ? b.stars || 0 : 0;
    for (let k = 0; k < 3; k++) { const sp = document.createElement("span"); sp.className = k < n ? "on" : "off"; sp.textContent = "★"; st.appendChild(sp); }
    card.querySelector(".wlv-best").textContent = b ? b.best + "/" + lv.qs.length : (state === "locked" ? "" : t("warm_new"));
    if (state === "locked") card.querySelector(".wlv-lock").textContent = "🔒";
    card.setAttribute("aria-label", t("warm_lv") + " " + (i + 1) + ": " + lv.en + (state === "locked" ? " (" + t("warm_locked") + ")" : ""));
    card.addEventListener("click", () => {
      if (state === "locked") { toast(t("warm_locked")); return; }
      warmOpen(s, i);
    });
    grid.appendChild(card); addReveal(grid, card);
  });
}

/* ---------- اللعبة ---------- */
const G = { s: null, i: 0, lv: null, qs: [], n: 0, score: 0, streak: 0, rem: 0, last: 0, tmr: null, sel: -1, locked: true, log: [], stage: "intro" };

function warmStage(st) { G.stage = st; $("#wPanel").dataset.stage = st; }
function warmMood(m) {
  const r = $("#wgRobot");
  r.dataset.mood = "idle"; void r.offsetWidth; r.dataset.mood = m;
}
/* المصفوفات مكتوبة في الأسئلة كده [1 2; 3 4] (الـ ; يعني صف جديد)، وهنا بنرسمها صفوف وأعمدة */
function mathText(el, text) {
  text = String(text);
  if (!G.s || G.s.id !== "math" && G.s.id !== "physics") { el.textContent = text; return; }
  el.textContent = "";
  // في الشرح العربي: كل معادلة فيها مصفوفة تتقري من الشمال لليمين
  if (/[\u0600-\u06FF]/.test(text)) {
    const run = /[A-Za-z0-9(\[|−-](?:[^\u0600-\u06FF]*[A-Za-z0-9)\]|¹ᵀ])?/g;
    let end = 0, x;
    while ((x = run.exec(text))) {
      if (!/[=|\[]/.test(x[0])) continue;
      const b = document.createElement("bdi"); b.dir = "ltr"; b.className = "mx-eq";
      mathText(b, x[0]);
      el.append(text.slice(end, x.index), b);
      end = run.lastIndex;
    }
    el.append(text.slice(end));
    return;
  }
  const re = /(\|?)\[([^\[\]]*)\](\|?)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    const det = m[1] && m[3];   // |[..]| يعني محدد
    el.append(text.slice(last, m.index) + (det ? "" : m[1]));
    const rows = m[2].split(";").map((r) => r.includes(",") ? r.split(",").map((c) => c.trim()) : r.trim().split(/\s+/));
    const box = document.createElement("mx-m");
    if (det) box.className = "det";
    box.style.gridTemplateColumns = "repeat(" + Math.max(...rows.map((r) => r.length)) + ", auto)";
    rows.forEach((r) => r.forEach((c) => {
      const cell = document.createElement("mx-c");
      if (c === "|") cell.className = "bar"; else cell.textContent = c;
      box.appendChild(cell);
    }));
    el.append(box, det ? "" : m[3]);
    last = re.lastIndex;
  }
  el.append(text.slice(last));
}
function warmSay(text, cls, extra, quiet, exp, mute) {
  const box = $("#wgComment");
  $("#wgSay").textContent = text;
  box.querySelectorAll("b, em").forEach((b) => b.remove());
  if (extra) { const b = document.createElement("b"); mathText(b, extra); box.appendChild(b); }
  if (exp) { const em = document.createElement("em"); mathText(em, "📘 الشرح: " + exp); box.appendChild(em); }
  box.className = "bubble wg-cm" + (cls ? " " + cls : "");
  void box.offsetWidth; box.classList.add("pop");
  const r = $("#wgRobot"); r.classList.add("talk");
  clearTimeout(G.talkT); G.talkT = setTimeout(() => r.classList.remove("talk"), Math.min(3200, 700 + text.length * 55));
  if (!quiet) sfx("blip");
  if (!mute) {
    speak(text, "en");
    if (extra) speak(extra.replace(RB.en.answer, "").trim(), "en", true);
  }
}
function warmChips() {
  $("#wgQ").textContent = G.stage === "intro" ? G.qs.length + " " + t("warm_q") : t("warm_qn") + " " + Math.min(G.n + 1, G.qs.length) + "/" + G.qs.length;
  $("#wgScore").textContent = "✅ " + G.score;
  const st = $("#wgStreak");
  st.hidden = G.streak < 2;
  st.textContent = "🔥 ×" + G.streak;
}
function warmDots() {
  const d = $("#wgDots");
  if (d.children.length !== G.qs.length) { d.textContent = ""; G.qs.forEach(() => d.appendChild(document.createElement("i"))); }
  [...d.children].forEach((el, k) => {
    const r = G.log[k];
    el.className = r ? (r.ok ? "ok" : "bad") : k === G.n && G.stage === "play" ? "cur" : "";
  });
}
function warmPaintTimer() {
  const pct = Math.max(0, G.rem / (WARM.seconds * 1000) * 100);
  $("#wgTFill").style.width = pct + "%";
  $("#wgTNum").textContent = Math.ceil(G.rem / 1000);
  const tm = $("#wgTimer");
  tm.classList.toggle("danger", G.rem <= 3000);
  tm.classList.toggle("warn", G.rem > 3000 && G.rem <= 5000);
}
function warmStop() {
  clearInterval(G.tmr); G.tmr = null; G.locked = true;
  clearTimeout(G.talkT); if (hasTTS) { try { speechSynthesis.cancel(); } catch (e) {} }
  if (G.s && activeSubject === G.s && activeTab === "exams" && !$("#v-subject").hidden) renderSubject();
}

/* أخطائي: بنخزّن هاش للسؤال اللي اتغلط فيه، وبيتشال لما الطالب يجاوبه صح */
function qh(x) { let h = 5381; for (let k = 0; k < x.length; k++) h = ((h << 5) + h + x.charCodeAt(k)) | 0; return (h >>> 0).toString(36); }
function getMist(id) { const m = readJSON("wmist", {}); return Array.isArray(m[id]) ? m[id] : []; }
function setMist(id, arr) { const m = readJSON("wmist", {}); m[id] = arr.slice(-200); writeJSON("wmist", m); }
function mistCount(s) {
  if (!s.levels) return 0;
  const set = new Set(getMist(s.id)); let n = 0;
  s.levels.forEach((lv) => lv.qs.forEach((q) => { if (set.has(qh(q.q))) n++; }));
  return n;
}
function warmBuildSet(s, mode) {
  let pool = [];
  s.levels.forEach((lv) => lv.qs.forEach((q) => pool.push(q)));
  if (mode === "mist") { const set = new Set(getMist(s.id)); pool = pool.filter((q) => set.has(qh(q.q))); }
  const qs = warmShuffle(pool).slice(0, 10);
  return mode === "mist"
    ? { model: "🧠", ch: qs.length, en: "My mistakes", ar: "أخطائي", qs }
    : { model: "⚡", ch: qs.length, en: "Quick exam", ar: "امتحان سريع", qs };
}
function warmOpen(s, i, mode) {
  mode = mode || "level";
  G.mode = mode;
  G.s = s; G.i = i; G.lv = mode === "level" ? s.levels[i] : warmBuildSet(s, mode);
  if (!G.lv.qs.length) { toast(t("warm_mist_none")); return; }
  G.qs = G.lv.qs.map(() => 0); G.n = 0; G.score = 0; G.streak = 0; G.log = [];
  $("#wPanel").style.setProperty("--c1", s.c1); $("#wPanel").style.setProperty("--c2", s.c2);
  if (mode === "level") {
    $("#wgModel").textContent = t("warm_model") + " " + G.lv.model + " · " + (s.chLabel ? s.chLabel[lang] : t("warm_ch")) + " " + G.lv.ch;
    $("#wgLevel").textContent = t("warm_lv") + " " + (i + 1) + " · " + G.lv[lang];
  } else {
    $("#wgModel").textContent = G.lv.model + " " + G.lv[lang];
    $("#wgLevel").textContent = s[lang] || s.ar || "";
  }
  $("#wgRobot").innerHTML = ROBOT_SVG;
  $("#wgRules").innerHTML = "";
  if (s.paper) { const pl = document.createElement("li"); pl.className = "paper"; pl.textContent = t("warm_paper"); $("#wgRules").appendChild(pl); }
  [t("warm_r1").replace("{n}", WARM.seconds), t("warm_r2"), t("warm_r3").replace("{p}", WARM.pass).replace("{t}", G.lv.qs.length)].forEach((x) => {
    const li = document.createElement("li"); li.textContent = x; $("#wgRules").appendChild(li);
  });
  $("#wgGo").textContent = t("warm_go");
  warmSoundBtn();
  clearInterval(G.tmr); G.tmr = null;
  warmStage("intro"); warmChips(); warmDots();
  warmMood("happy"); warmSay(rbSay("intro"), "");
  if (!$("#wModal").classList.contains("open")) openModal($("#wModal"));
  $("#wgGo").focus();
}

function warmBegin() {
  G.qs = G.lv.qs.map((q) => ({ h: qh(q.q), q: q.q, s: q.s, e: q.e, opts: warmShuffle(q.o.map((text, j) => ({ text, ok: j === q.a }))) }));
  G.n = 0; G.score = 0; G.streak = 0; G.log = [];
  warmStage("play"); warmDots();
  warmShow();
}

function warmShow() {
  const q = G.qs[G.n];
  G.sel = -1; G.locked = false;
  mathText($("#wgQuestion"), q.q);
  { const tg = $("#wgTag"); tg.hidden = !(q.s || G.s.paper); tg.textContent = G.s.paper ? t("warm_paper_tag") : "SCENARIO"; }
  const box = $("#wgOpts"); box.textContent = "";
  q.opts.forEach((o, k) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "wo"; b.style.setProperty("--i", k);
    b.innerHTML = "<i></i><span></span>";
    b.querySelector("i").textContent = "ABCD"[k];
    mathText(b.querySelector("span"), o.text);
    b.addEventListener("click", () => warmPick(k));
    box.appendChild(b);
  });
  $("#wgAct").textContent = "";
  warmChips(); warmDots();
  // العداد مش بيبدأ غير بعد ما الطالب يختار إجابة
  clearInterval(G.tmr); G.tmr = null;
  G.rem = WARM.seconds * 1000; G.sec = -1;
  $("#wgTimer").classList.remove("off", "warn", "danger"); $("#wgTimer").classList.add("idle");
  warmPaintTimer();
  warmMood("idle"); warmSay(rbSay("ask"), "", "", true, "", true);
  if (G.s.paper) { if (G.n === 0) speak("Grab a pen and paper. Solve it first, then choose!", "en"); }
  else speak(q.q.split("\n")[0], "en");   // روبو بيقرا السؤال بصوت عالي
}

function warmTick() {
  const now = performance.now(), d = now - G.last;
  G.last = now;
  if (document.hidden || G.locked) return;
  G.rem -= d;
  if (G.rem <= 0) { G.rem = 0; warmPaintTimer(); warmLock(G.sel >= 0 ? "timeoutpick" : "timeout"); return; }
  warmPaintTimer();
  const sc = Math.ceil(G.rem / 1000);
  if (sc !== G.sec) { G.sec = sc; if (sc <= 3) sfx("tick", true); else if (sc <= 5) sfx("tick"); }
}

function warmAct(mode) {
  const a = $("#wgAct"); a.textContent = "";
  const mk = (cls, text, fn, id) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn " + cls; b.textContent = text; b.addEventListener("click", fn); a.appendChild(b); return b; };
  if (mode === "sure") {
    const yes = mk("primary", t("warm_yes"), () => warmLock("confirm"));
    mk("", t("warm_no"), () => {
      if (G.locked) return;
      G.sel = -1; $$("#wgOpts .wo").forEach((b) => b.classList.remove("sel")); a.textContent = "";
      clearInterval(G.tmr); G.tmr = null; G.rem = WARM.seconds * 1000; G.sec = -1;
      $("#wgTimer").classList.remove("warn", "danger"); $("#wgTimer").classList.add("idle"); warmPaintTimer();
      sfx("pick"); warmMood("idle"); warmSay(rbSay("ask"), "", "", true);
    });
    return yes;
  }
  const last = G.n + 1 >= G.qs.length;
  return mk("primary", last ? t("warm_finish") : t("warm_next"), warmNext);
}

function warmPick(k) {
  if (G.locked || G.stage !== "play") return;
  G.sel = k;
  $$("#wgOpts .wo").forEach((b, j) => b.classList.toggle("sel", j === k));
  if (!G.tmr) {   // أول اختيار: العداد يبدأ دلوقتي (لو غيّر اختياره العداد يكمّل من غير ما يبدأ من الأول)
    G.rem = WARM.seconds * 1000; G.last = performance.now(); G.sec = -1;
    $("#wgTimer").classList.remove("idle"); warmPaintTimer();
    G.tmr = setInterval(warmTick, 200);
  }
  sfx("pick"); sfx("sure");
  warmMood("think"); warmSay(rbSay("sure"), "", "", true);
  const yes = warmAct("sure");
  if (yes) yes.focus({ preventScroll: true });
}

function warmLock(kind) {
  if (G.locked) return;
  G.locked = true; clearInterval(G.tmr); G.tmr = null;
  const q = G.qs[G.n], okIdx = q.opts.findIndex((o) => o.ok);
  const ok = G.sel >= 0 && q.opts[G.sel].ok;
  const btns = [...$$("#wgOpts .wo")];
  btns.forEach((b, k) => { b.disabled = true; b.classList.remove("sel"); b.classList.add(k === okIdx ? "ok" : k === G.sel ? "bad" : "dim"); });
  $("#wgTimer").classList.add("off");
  let msg, cls, extra = "";
  if (ok) {
    G.score++; G.streak++;
    msg = G.streak === 3 ? RB.en.streak3 : G.streak === 5 ? RB.en.streak5 : G.streak === 8 ? RB.en.streak8 : rbSay("right");
    cls = "good"; warmMood("happy"); sfx("right");
    const r = btns[okIdx].getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
  } else {
    G.streak = 0;
    msg = rbSay(kind === "timeout" ? "timeout" : "wrong");
    extra = RB.en.answer + " " + q.opts[okIdx].text;
    cls = "bad"; warmMood(kind === "timeout" ? "time" : "sad"); sfx(kind === "timeout" ? "timeout" : "wrong");
    if (navigator.vibrate) { try { navigator.vibrate(120); } catch (e) {} }
  }
  { const ml = getMist(G.s.id), k = ml.indexOf(q.h);
    if (!ok && k < 0) { ml.push(q.h); setMist(G.s.id, ml); }
    else if (ok && k >= 0) { ml.splice(k, 1); setMist(G.s.id, ml); } }
  if (kind === "timeoutpick") msg = RB.en.timeoutpick + " " + msg;
  warmSay(msg, cls, extra, true, ok ? "" : q.e);   // الشرح بالعربي بيظهر بس لو الإجابة غلط
  G.log.push({ q: q.q, e: q.e, ok, sel: G.sel >= 0 ? q.opts[G.sel].text : "", correct: q.opts[okIdx].text });
  warmChips(); warmDots();
  const nx = warmAct("next");
  if (nx) {
    nx.parentElement.querySelectorAll(".report").forEach((e) => e.remove());
    nx.parentElement.appendChild(reportLink(G.s, "سؤال في فترة تسخين:\n" + q.q));
    nx.focus({ preventScroll: true });
  }
}

function warmNext() {
  if (!G.locked) return;
  if (G.n + 1 >= G.qs.length) { warmFinish(); return; }
  G.n++; warmShow();
}

function warmFinish() {
  clearInterval(G.tmr); G.tmr = null;
  const total = G.qs.length, sc = G.score, isLv = G.mode === "level";
  const stars = total === 10 ? warmStars(sc) : (sc >= total * .9 ? 3 : sc >= total * .8 ? 2 : sc >= total * .6 ? 1 : 0);
  const passed = isLv ? sc >= WARM.pass : sc >= total * .6;
  let first = false;
  if (isLv) {
    const key = itemKey(G.s, G.s.exams[G.i], "exam");
    const wm = getWarm(), prev = wm[key] || {};
    wm[key] = { best: Math.max(prev.best || 0, sc), stars: Math.max(prev.stars || 0, stars), tries: (prev.tries || 0) + 1 };
    setWarm(wm);
    if (passed) { const p = getProg(); first = !p.solved[key]; p.solved[key] = 1; setProg(p); }
    lbPush();
  }

  warmStage("end"); warmChips(); warmDots();
  $("#wgBig").textContent = sc + "/" + total;
  $("#wgBigSub").textContent = t("warm_score");
  const st = $("#wgStars"); st.textContent = "";
  for (let k = 0; k < 3; k++) { const sp = document.createElement("span"); sp.textContent = "★"; sp.style.setProperty("--i", k); if (k < stars) sp.className = "on"; st.appendChild(sp); }
  const xp = $("#wgXp");
  xp.hidden = !(passed && first);
  xp.textContent = "+" + XP_VAL.exam + " XP ✨";
  warmMood(passed ? "happy" : "sad"); sfx(passed ? "win" : "lose");
  warmSay(RB.en["end" + stars], passed ? "good" : "bad", "", true);

  const wrong = G.log.filter((r) => !r.ok), rev = $("#wgRev");
  rev.hidden = !wrong.length; rev.open = false;
  $("#wgRevSum").textContent = t("warm_review").replace("{n}", wrong.length);
  const list = $("#wgRevList"); list.textContent = "";
  wrong.forEach((r) => {
    const d = document.createElement("div"); d.className = "rv";
    const q = document.createElement("p"); mathText(q, r.q);
    const c = document.createElement("p"); c.className = "rc"; mathText(c, "✓ " + r.correct);
    d.appendChild(q); d.appendChild(c);
    if (r.sel) { const w = document.createElement("p"); w.className = "rw"; mathText(w, "✗ " + r.sel); d.appendChild(w); }
    if (r.e) { const x = document.createElement("p"); x.className = "rx"; mathText(x, "📘 " + r.e); d.appendChild(x); }
    d.appendChild(reportLink(G.s, "سؤال في فترة تسخين:\n" + r.q));
    list.appendChild(d);
  });

  $("#wgRetry").textContent = isLv ? t("warm_retry") : t("warm_again");
  $("#wgBack").textContent = t("warm_back");
  const nxt = $("#wgNextLv"), has = isLv && G.i + 1 < G.s.levels.length && (passed || WARM.unlockAll);
  nxt.hidden = !has; nxt.textContent = t("warm_nextlv");
  if (passed) { const cx = innerWidth / 2, cy = innerHeight * 0.38; burst(cx, cy); setTimeout(() => burst(cx - 120, cy + 40), 220); setTimeout(() => burst(cx + 120, cy + 40), 420); }
}

$("#wgSnd").addEventListener("click", () => {
  SND.on = !SND.on;
  try { localStorage.setItem("warmSound", SND.on ? "1" : "0"); } catch (e) {}
  if (!SND.on && hasTTS) { try { speechSynthesis.cancel(); } catch (e) {} }
  warmSoundBtn(); sfx("pick");
});
$("#wgGo").addEventListener("click", () => { sfx("pick"); warmBegin(); });
$("#wgRetry").addEventListener("click", () => warmOpen(G.s, G.i, G.mode));
$("#wgNextLv").addEventListener("click", () => warmOpen(G.s, G.i + 1));
document.addEventListener("keydown", (e) => {
  if (!$("#wModal").classList.contains("open") || G.stage !== "play" || G.locked) return;
  const k = e.key.toLowerCase(), n = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
  if (k.length === 1 && n >= 0 && n < G.qs[G.n].opts.length) { e.preventDefault(); warmPick(n); }
});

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
/* صورة الطالب جوه دايرة البروفايل (محفوظة على جهازه بس) */
function getAvPhoto() { try { return localStorage.getItem("avPhoto"); } catch (e) { return null; } }
function paintAv() {
  const src = getStudent() ? getAvPhoto() : null;
  [$("#profBtn"), $("#pAvatar")].forEach((el) => {
    el.classList.toggle("has-photo", !!src);
    el.style.backgroundImage = src ? 'url("' + src + '")' : "";
  });
  const tile = $("#pEmojis .av-photo");
  if (tile) { tile.classList.toggle("on", !!src); if (src) $$("#pEmojis button:not(.av-photo)").forEach((b) => b.classList.remove("on")); }
}
function pickAvPhoto(s) {
  const file = document.createElement("input"); file.type = "file"; file.accept = "image/*";
  file.addEventListener("change", () => {
    const f = file.files[0]; if (!f) return;
    const url = URL.createObjectURL(f), img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); toast("الملف ده مش صورة"); };
    img.onload = () => {
      URL.revokeObjectURL(url);
      const m = Math.min(img.width, img.height), c = document.createElement("canvas");
      c.width = c.height = 320;
      c.getContext("2d").drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 320, 320);
      try { localStorage.setItem("avPhoto", c.toDataURL("image/jpeg", .9)); } catch (e) { toast("مقدرناش نحفظ الصورة"); }
      applyPfx(s);
    };
    img.src = url;
  });
  file.click();
}
function avatarChar(s) { return getPfx().emoji || s.first.charAt(0).toUpperCase(); }
function refreshAvatar() {
  const s = getStudent();
  if (s) $("#profBtn").textContent = avatarChar(s); else $("#profBtn").innerHTML = USER_ICON;
  paintAv();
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
function setGaming(on) {
  document.documentElement.classList.toggle("gaming", on);   // بيوقّف الخلفية المتحركة وقت اللعب
  document.dispatchEvent(new Event("gamechange"));
}
function openModal(m) {
  if (m.id === "wModal") setGaming(true);
  lastFocus = document.activeElement;
  m.classList.add("open");
  document.body.style.overflow = "hidden";
  const f = m.querySelector("[data-close]"); if (f) f.focus();
}
function closeModal(m) {
  if (m.id === "wModal") { warmStop(); setGaming(false); }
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
    openHref = src = CONFIG.pdfBase + subj.id + "/" + encodeURIComponent(it.file);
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
    fbPromise = Promise.all([import(base + "firebase-app.js"), import(base + "firebase-firestore.js"), import(base + "firebase-auth.js")])
      .then((m) => { const app = m[0].initializeApp(f); return { fs: m[1], db: m[1].getFirestore(app), am: m[2], auth: m[2].getAuth(app) }; })
      .catch((err) => { fbPromise = null; throw err; });
  }
  return fbPromise;
}

function openGate() {
  $("#gate").hidden = false;
  document.body.style.overflow = "hidden";
  // سجّل قبل كده على الجهاز ده؟ يفتح على الإيميل وكلمة المرور بس
  const known = lastEmail();
  if (known) { setGateMode("login"); if (!$("#fEmail").value) $("#fEmail").value = known; }
  setTimeout(() => $(known ? "#fPassword" : "#fEmail").focus(), 80);
}
function closeGate(goHome) {
  $("#gate").hidden = true;
  $("#gateErr").textContent = "";
  if (!document.querySelector(".modal.open")) document.body.style.overflow = "";
  if (goHome && location.hash !== "#home" && location.hash !== "") location.hash = "#home";
}
$("#gateClose").addEventListener("click", () => closeGate(true));
$("#gateBack").addEventListener("click", () => closeGate(true));

/* ---------- الدخول: إيميل + كلمة مرور، والتسجيل الجديد بكود تفعيل من صاحب الموقع ---------- */
const NAME_RE = /^[\u0600-\u06FFa-zA-Z ]{2,20}$/, SEC_RE = /^[\u0600-\u06FFa-zA-Z0-9\u0660-\u0669 ]{1,20}$/, CODE_RE = /^[A-Z0-9-]{4,40}$/, MAIL_RE = /^\S+@\S+\.\S+$/;
/* ---------- فلتر الأسماء والتعليقات: ألفاظ خارجة + لينكات ---------- */
// توحيد الكتابة علشان محدش يهرب بالتشكيل أو التطويل أو تكرار الحروف
const normText = (x) => String(x).toLowerCase().normalize("NFKC")
  .replace(/[\u064B-\u065F\u0670\u0640\u200B-\u200F\u2060\uFEFF]/g, "")
  .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
  .replace(/(.)\1{2,}/g, "$1");
// كلمات ممنوعة لو جت لوحدها (أو بعد "يا" و"ال")
const BAD_WORDS = ["كلب", "كلاب", "حمار", "حمير", "غبي", "اغبيا", "زفت", "خنزير", "حيوان", "جزمه", "متخلف", "اهبل", "عبيط", "وسخ", "وسخه", "زباله", "قذر", "حقير", "سافل", "واطي", "خول", "عرص", "شرموط", "شرموطه", "متناك", "منيوك", "لبوه", "قحبه", "معرص", "احا", "طيز", "زب", "زبي", "كس", "نيك", "fuck", "fucking", "shit", "bitch", "asshole", "idiot", "stupid", "dick", "pussy", "porn", "sex", "سكس", "سيكس", "بورن", "sh1t", "f0ck", "bastard", "slut", "whore", "ahbal", "ghaby", "5awal", "a7a"].map(normText);
// شتايم صريحة ممنوعة حتى لو لازقة في كلام تاني
const BAD_PARTS = ["شرموط", "متناك", "منيوك", "معرص", "كسمك", "كس امك", "كسختك", "ابن الوسخه", "ابن المتناكه", "fuck", "motherf", "sharmot", "sharmoot", "kosomak", "ksomak", "metnak"].map(normText);
function hasBadWords(x) {
  const t = normText(x);
  // "ك ل ب" و "ك.ل.ب": نلزق الحروف المتفرقة قبل الفحص
  const joined = t.replace(/(^|[^\p{L}\p{N}])((?:\p{L}[^\p{L}\p{N}]+){2,}\p{L})(?![\p{L}\p{N}])/gu, (m, pre, w) => pre + w.replace(/[^\p{L}]/gu, ""));
  const words = joined.split(/[^\p{L}\p{N}]+/u);
  return BAD_PARTS.some((p) => joined.includes(p)) ||
    words.some((w) => [w, w.replace(/^(يا|وال|ال|و)/, "")].some((v) => BAD_WORDS.includes(v) || BAD_WORDS.includes(v.replace(/(.)\1+/g, "$1"))));
}
const LINK_RE = /(https?:|ftp:|www\s*\.|:\/\/|\b(wa|t|bit)\s*\.\s*(me|ly)\b|[\p{L}\p{N}-]+\s*(\.|\(dot\)|\[dot\]| dot |دوت)\s*(com|net|org|io|me|ly|co|app|xyz|info|site|online|link|tv|gg|eg|edu|gov|top|shop|store|be|to|cc|ai|dev|كوم|نت)(?![\p{L}\p{N}])|@[\p{L}\p{N}_.]{3,})/iu;
const hasLink = (x) => LINK_RE.test(String(x).normalize("NFKC").replace(/[\u200B-\u200F\u2060\uFEFF]/g, ""));
// الاسم: حروف عربي بس أو إنجليزي بس، ومن غير كلام عشوائي
const FAKE_NAMES = ["test", "admin", "user", "name", "abc", "asd", "asdf", "qwe", "qwerty", "none", "null", "تست", "ادمن", "اسم", "مجهول", "محدش", "ولا حاجه"].map(normText);
const badName = (x) => {
  const n = String(x).trim(), low = normText(n);
  return !/^(?:[\u0621-\u064A\u064B-\u0652]+(?: [\u0621-\u064A\u064B-\u0652]+)*|[a-z]+(?: [a-z]+)*)$/i.test(n) ||
    n.length < 2 || n.length > 20 || /(.)\1\1/iu.test(n) || (/^[a-z ]+$/i.test(n) && !/[aeiouy]/i.test(n)) ||
    /asdf|qwer|zxcv|hjkl|شسيب|ضصثق/i.test(n) || FAKE_NAMES.includes(low) || hasBadWords(n);
};
const fail = (k) => Object.assign(new Error(k), { key: k });

const lastEmail = () => { try { return localStorage.getItem("lastEmail") || ""; } catch (e) { return ""; } };
function saveSession(s) {
  try { localStorage.setItem("student", JSON.stringify(s)); if (s.email) localStorage.setItem("lastEmail", s.email); } catch (e) {}
}
function authKey(e) {
  const c = (e && e.code) || "";
  if (e && e.key) return e.key;
  if (c === "auth/email-already-in-use") return "EMAIL_EXISTS";
  if (c === "auth/weak-password") return "WEAK";
  if (c === "auth/invalid-email") return "BAD_EMAIL";
  if (c === "auth/too-many-requests") return "MANY";
  if (/^auth\/(invalid-credential|user-not-found|wrong-password|invalid-login-credentials)$/.test(c)) return "CRED";
  if (c === "permission-denied") return "RULES";
  return "NET";
}
const ERR_TXT = { CODE_NF: "e_code_nf", CODE_USED: "e_code_used", EMAIL_EXISTS: "e_email_exists", WEAK: "e_weak", BAD_EMAIL: "e_bad_email", CRED: "e_cred", MANY: "e_many", NO_PROFILE: "e_noprofile", RULES: "e_rules", NET: "err_net" };

async function registerStudent(v) {
  const { fs, db, am, auth } = await getFirebase();
  let cred;
  try { cred = await am.createUserWithEmailAndPassword(auth, v.email, v.password); }
  catch (e) {
    if (e.code !== "auth/email-already-in-use") throw e;
    // حساب اتعمل قبل كده ومكملش تسجيله؟ لو الباسورد صح وملوش بيانات نكمّل عليه، غير كده الإيميل مستخدم
    let c2; try { c2 = await am.signInWithEmailAndPassword(auth, v.email, v.password); } catch (x) { throw fail("EMAIL_EXISTS"); }
    if ((await fs.getDoc(fs.doc(db, "students", c2.user.uid))).exists()) { await am.signOut(auth); throw fail("EMAIL_EXISTS"); }
    cred = c2;
  }
  const user = cred.user;
  const undo = async () => { try { await user.delete(); } catch (e) { try { await am.signOut(auth); } catch (x) {} } };
  const codeRef = fs.doc(db, "codes", v.code);
  let snap;
  try { snap = await fs.getDoc(codeRef); } catch (e) { await undo(); throw e; }
  if (!snap.exists()) { await undo(); throw fail("CODE_NF"); }
  const multi = snap.data().multi === true;   // كود دائم: بيشتغل مع أي حد ومش بيتحرق
  if (!multi && snap.data().used) { await undo(); throw fail("CODE_USED"); }
  const b = fs.writeBatch(db);
  b.set(fs.doc(db, "students", user.uid), { firstName: v.first, lastName: v.last, section: v.section, email: v.email, code: v.code, lang: lang, createdAt: fs.serverTimestamp() });
  if (!multi) b.update(codeRef, { used: true, usedBy: user.uid, usedAt: fs.serverTimestamp() });
  try { await b.commit(); } catch (e) { await undo(); throw e.code === "permission-denied" ? fail("CODE_USED") : e; }
  return { first: v.first, last: v.last, section: v.section, email: v.email, uid: user.uid, joined: Date.now() };
}

async function loginStudent(email, password) {
  const { fs, db, am, auth } = await getFirebase();
  const c = await am.signInWithEmailAndPassword(auth, email, password);
  const snap = await fs.getDoc(fs.doc(db, "students", c.user.uid));
  if (!snap.exists()) { await am.signOut(auth); throw fail("NO_PROFILE"); }
  const d = snap.data();
  return { first: d.firstName, last: d.lastName, section: d.section, email: d.email || email, uid: c.user.uid, joined: d.createdAt && d.createdAt.toMillis ? d.createdAt.toMillis() : Date.now() };
}

/* حالة الحساب هي المرجع: لو مفيش حساب مسجّل دخول بنمسح بيانات الطالب اللي على الجهاز (وبتترجع لو الحساب موجود من جهاز تاني) */
(function watchAuth() {
  const fb = getFirebase(); if (!fb) return;
  fb.then(({ fs, db, am, auth }) => {
    am.onAuthStateChanged(auth, async (u) => {
      const st = getStudent();
      if (!u) {
        if (st) { try { localStorage.removeItem("student"); } catch (e) {} refreshAvatar(); if (inSubject()) location.hash = "#home"; }
        return;
      }
      if (st && st.uid === u.uid) return;
      try {
        const snap = await fs.getDoc(fs.doc(db, "students", u.uid));
        if (!snap.exists()) return;
        const d = snap.data();
        saveSession({ first: d.firstName, last: d.lastName, section: d.section, email: d.email || u.email, uid: u.uid, joined: d.createdAt && d.createdAt.toMillis ? d.createdAt.toMillis() : Date.now() });
        refreshAvatar(); route();
      } catch (e) {}
    });
  }).catch(() => {});
})();

let gateMode = "register";
function setGateMode(m) {
  gateMode = m;
  const reg = m === "register";
  [$("#firstField").parentElement, $("#codeField"), $("#sectionField")].forEach((el) => { el.style.display = reg ? "" : "none"; });
  ["#fCode", "#fFirst", "#fLast", "#fSection"].forEach((sel) => { $(sel).required = reg; });
  $("#fPassword").autocomplete = reg ? "new-password" : "current-password";
  $("#gateForgot").style.display = reg ? "none" : "";
  $("#gTitle").dataset.i18n = reg ? "gate_title" : "gate_title_login";
  $("#gateForm .sub").dataset.i18n = reg ? "gate_sub" : "gate_sub_login";
  $("#gateGo span").dataset.i18n = reg ? "gate_go" : "gate_login";
  $("#gateLoginToggle").dataset.i18n = reg ? "gate_tog_login" : "gate_tog_reg";
  $$("#gateForm [data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $("#gateErr").textContent = "";
}
$("#gateLoginToggle").addEventListener("click", () => setGateMode(gateMode === "register" ? "login" : "register"));
setGateMode(lastEmail() ? "login" : "register");
$("#fEmail").value = lastEmail();
$("#fEmail").autocomplete = "username";   // علشان المتصفح يحفظ الإيميل وكلمة المرور مع بعض

/* زرار 👁 يظهر كلمة المرور أو يخفيها */
const pwEye = document.createElement("button");
pwEye.type = "button"; pwEye.className = "pw-eye";
const showPw = (on) => {
  $("#fPassword").type = on ? "text" : "password";
  pwEye.textContent = on ? "🙈" : "👁";
  pwEye.setAttribute("aria-label", on ? "إخفاء كلمة المرور" : "إظهار كلمة المرور");
};
showPw(false);
pwEye.addEventListener("click", (e) => { e.preventDefault(); showPw($("#fPassword").type === "password"); $("#fPassword").focus(); });
$("#fPassword").after(pwEye);

$("#gateForgot").addEventListener("click", async () => {
  const err = $("#gateErr"), email = clean($("#fEmail").value).toLowerCase();
  err.textContent = "";
  if (!MAIL_RE.test(email)) { err.textContent = t("e_bad_email"); return; }
  try { const { am, auth } = await getFirebase(); await am.sendPasswordResetEmail(auth, email); toast(t("e_reset_sent")); }
  catch (e) { err.textContent = t(ERR_TXT[authKey(e)] || "err_net"); }
});

$("#gateForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#gateErr"), go = $("#gateGo");
  err.textContent = "";
  const email = clean($("#fEmail").value).toLowerCase(), password = $("#fPassword").value;
  const reg = gateMode === "register";
  const v = { email, password, code: clean($("#fCode").value).toUpperCase(), first: clean($("#fFirst").value), last: clean($("#fLast").value), section: clean($("#fSection").value) };
  if (!email || !password || (reg && (!v.code || !v.first || !v.last || !v.section))) { err.textContent = t("err_empty"); return; }
  if (!MAIL_RE.test(email)) { err.textContent = t("e_bad_email"); return; }
  if (reg) {
    if (password.length < 8) { err.textContent = t("e_pw_len"); return; }
    if (!CODE_RE.test(v.code)) { err.textContent = t("e_code_fmt"); return; }
    if (badName(v.first) || badName(v.last)) { err.textContent = t("e_name"); return; }
    if (!SEC_RE.test(v.section)) { err.textContent = t("e_section"); return; }
  }
  go.disabled = true;
  try {
    const s = reg ? await registerStudent(v) : await loginStudent(email, password);
    saveSession(s);
    closeGate(false);
    refreshAvatar();
    toast(t("welcome") + " " + s.first + " 🔥");
    burst(innerWidth / 2, innerHeight / 2.4);
    $("#fPassword").value = ""; $("#fCode").value = ""; showPw(false);
    route();   // يكمّل على الصفحة اللي كان رايحلها
  } catch (fail2) {
    const key = authKey(fail2);
    if (key === "EMAIL_EXISTS") setGateMode("login");   // الإيميل متسجل: يكمّل بكلمة المرور على طول
    err.textContent = t(ERR_TXT[key] || "err_net");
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
      try { localStorage.removeItem("avPhoto"); } catch (err) {}
      setPfx({ emoji: e, th: getPfx().th }); applyPfx(s);
      const c = centerOf(b); burst(c[0], c[1]);
    });
    em.appendChild(b);
  });
  const cam = document.createElement("button");
  cam.type = "button"; cam.className = "av-photo"; cam.textContent = "📷"; cam.title = "صورتك"; cam.setAttribute("aria-label", "صورتك");
  cam.addEventListener("click", () => pickAvPhoto(s));
  em.prepend(document.createComment("")); em.appendChild(cam);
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
  // إيميل الحساب تحت الاسم (بيظهر لصاحب الحساب بس)
  let mail = $("#pMail");
  if (!mail) { mail = document.createElement("p"); mail.id = "pMail"; mail.dir = "ltr"; $("#pName").after(mail); }
  mail.textContent = s.email ? "✉️ " + s.email : "";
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
  paintRing("#pBarExam", "#pPctExam", "#pSubExam", allKeys("exam", "exams"), pg.solved, t("warm_unit"));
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


/* ---------- لوحة المتصدرين (اختيارية، بتتخزّن في Firebase) ---------- */
const LB_N = 20;
let lbTab = "xp";
function lbJoined() { return localStorage.getItem("lbJoin") === "1"; }
function lbHidden() { return localStorage.getItem("lbHide") === "1"; }
function lbStats() {
  const wm = getWarm(), pg = getProg();
  let stars = 0, levels = 0;
  Object.keys(wm).forEach((k) => { stars += (wm[k] && wm[k].stars) || 0; });
  Object.keys(pg.solved || {}).forEach((k) => { if (k.indexOf("warm-") >= 0) levels++; });
  return { xp: pfData().xp, stars: Math.min(stars, 200), levels: Math.min(levels, 200) };
}
async function lbPush() {
  const st = getStudent();
  if (!st || !st.uid || !lbJoined()) return false;
  const fb = getFirebase(); if (!fb) return false;
  try {
    const { fs, db } = await fb, v = lbStats(), hide = lbHidden();
    await fs.setDoc(fs.doc(db, "leaderboard", st.uid), {
      name: hide ? "" : (st.first + " " + (st.last || "").charAt(0) + ".").slice(0, 40), hidden: hide,
      section: String(st.section).slice(0, 20), xp: Math.min(v.xp, 3000), stars: v.stars, levels: v.levels, updatedAt: fs.serverTimestamp()
    }, { merge: true });
    return true;
  } catch (e) { return false; }
}
function lbMsg(txt) { const l = $("#lbList"); l.textContent = ""; const p = document.createElement("p"); p.className = "lb-msg"; p.textContent = txt; l.appendChild(p); return p; }
async function lbLoad() {
  const me = $("#lbMe"); me.textContent = "";
  const fb = getFirebase();
  if (!fb) { lbMsg(t("lb_err")); return; }
  lbMsg(t("lb_loading"));
  try {
    const { fs, db } = await fb;
    const snap = await fs.getDocs(fs.query(fs.collection(db, "leaderboard"), fs.orderBy(lbTab, "desc"), fs.limit(LB_N)));
    const list = $("#lbList"); list.textContent = "";
    const st = getStudent(), myId = st && st.uid ? st.uid : "";
    if (snap.empty) { lbMsg(t("lb_empty")); return; }
    let rank = 0, mine = 0;
    snap.forEach((d) => {
      rank++;
      const v = d.data(), row = document.createElement("div");
      row.className = "lb-row" + (d.id === myId ? " me" : "") + (rank <= 3 ? " top" : "");
      if (d.id === myId) mine = rank;
      const nm = v.hidden || !v.name ? t("lb_anon") : v.name;
      row.innerHTML = '<span class="r"></span><span class="n"><b></b><small></small></span><span class="v"></span>';
      row.querySelector(".r").textContent = rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : String(rank);
      row.querySelector("b").textContent = nm + (d.id === myId ? " (" + t("lb_you") + ")" : "");
      row.querySelector("small").textContent = (v.section || "") + " · " + (v.levels || 0) + " " + t("lb_lv");
      row.querySelector(".v").textContent = lbTab === "xp" ? (v.xp || 0) + " XP" : (v.stars || 0) + " ★";
      list.appendChild(row);
    });
    if (lbJoined()) me.textContent = mine ? t("lb_me").replace("{r}", mine).replace("{n}", LB_N) : t("lb_out").replace("{n}", LB_N);
  } catch (e) {
    lbMsg(e && e.code === "permission-denied" ? t("lb_perm") : t("lb_err"));
  }
}
function lbRender() {
  const joined = lbJoined();
  $("#lbJoinBox").hidden = joined;
  $("#lbBody").hidden = !joined;
  $("#lbHide").checked = lbHidden();
  $$(".lb-tab").forEach((b) => { const on = b.dataset.tab === lbTab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  if (joined) lbPush().then(() => lbLoad()); 
}
function lbOpen() {
  if (!getStudent()) { openGate(); return; }
  lbRender(); openModal($("#lbModal"));
}
$("#lbBtn").addEventListener("click", lbOpen);
$("#lbJoin").addEventListener("click", async () => {
  try { localStorage.setItem("lbJoin", "1"); localStorage.setItem("lbHide", $("#lbHide2").checked ? "1" : "0"); } catch (e) {}
  lbRender();
});
$("#lbHide").addEventListener("change", async (e) => {
  try { localStorage.setItem("lbHide", e.target.checked ? "1" : "0"); } catch (x) {}
  await lbPush(); lbLoad();
});
$("#lbLeave").addEventListener("click", async () => {
  try { localStorage.removeItem("lbJoin"); } catch (e) {}
  try { const st = getStudent(), fb = getFirebase(); if (st && st.uid && fb) { const { fs, db } = await fb; await fs.deleteDoc(fs.doc(db, "leaderboard", st.uid)); } } catch (e) {}
  lbRender();
});
$$(".lb-tab").forEach((b) => b.addEventListener("click", () => { lbTab = b.dataset.tab; $$(".lb-tab").forEach((x) => { x.classList.toggle("on", x === b); }); lbLoad(); }));

$("#pLogin").addEventListener("click", () => { closeModal($("#pModal")); openGate(); });
$("#pLogout").addEventListener("click", () => {
  try { ["student", "avPhoto", "progress", "pfx", "bseen", "lvseen", "warm", "wmist", "lbJoin", "lbHide"].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
  closeModal($("#pModal"));
  { const fb = getFirebase(); if (fb) fb.then(({ am, auth }) => am.signOut(auth)).catch(() => {}); }
  ["#fPassword", "#fCode", "#fFirst", "#fLast", "#fSection"].forEach((id) => { $(id).value = ""; });
  $("#fEmail").value = lastEmail(); showPw(false);
  setGateMode(lastEmail() ? "login" : "register");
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
    if (wa) { a.href = c.wa || "https://wa.me/" + d; a.target = "_blank"; a.rel = "noopener"; } else a.href = "tel:+" + d;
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
  // التعليقات القديمة اللي فيها لينك أو ألفاظ مش بتظهر
  const list = fbData.filter((c) => !hasLink(c.text) && !hasLink(c.name) && !hasBadWords(c.text) && !hasBadWords(c.name));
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
  // ممنوع اللينكات والألفاظ الخارجة في التعليق وفي الاسم
  if (hasLink(text) || hasLink(name)) { err.textContent = lang === "en" ? "Links are not allowed." : "ممنوع تكتب لينكات في التعليق."; return; }
  if (hasBadWords(text) || hasBadWords(name)) { err.textContent = lang === "en" ? "Please remove the offensive words." : "التعليق فيه ألفاظ مش مسموحة، عدّله لو سمحت."; return; }
  if (!s && badName(name)) { err.textContent = lang === "en" ? "Please write your real name." : "اكتب اسمك الحقيقي بالحروف بس."; return; }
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
addEventListener("scroll", onScroll, { passive: true });
$("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

/* ---------- start ---------- */
// أي تسجيل قديم (من غير حساب إيميل وباسورد) بيتشال: لازم الطالب يسجّل بالطريقة الجديدة
try { const old = JSON.parse(localStorage.getItem("student") || "null"); if (old && !old.uid) localStorage.removeItem("student"); } catch (e) { try { localStorage.removeItem("student"); } catch (x) {} }
makeEmbers();
makeConfetti();
applyLang();
refreshAvatar();
route();
onScroll();
(function lazyComments() {   // مكتبة Firebase تقيلة: منحمّلها لما الطالب يقرّب من قسم التعليقات بس
  const box = $("#feedback");
  let done = false;
  const go = () => { if (done) return; done = true; refreshComments(); };
  if ("IntersectionObserver" in window && box) {
    const o = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { o.disconnect(); go(); } }, { rootMargin: "400px" });
    o.observe(box);
  } else setTimeout(go, 3000);
})();
(function stats() {
  const files = CONFIG.subjects.reduce((n, s) => n + s.lectures.length + s.videos.length + s.exams.filter((x) => !x.game).length, 0);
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
      ho: "هو هو هو! 🎅 كل سنة وإنت طيب", on: "🎄 ثيم الكريسماس شغّال", off: "ثيم الهاكر اشتغل 💻"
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
    const dpr = Math.min(devicePixelRatio || 1, isLite ? 1 : 2);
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
  let skip = false;
  const step = isLite ? 2 : 1;   // على الموبايل الثلج بيترسم 30 مرة في الثانية بدل 60
  function draw() {
    if (isLite && (skip = !skip)) { raf = requestAnimationFrame(draw); return; }
    if (root.classList.contains("gaming")) { raf = 0; return; }   // اللعبة مفتوحة: مفيش رسم للثلج
    ctx.clearRect(0, 0, W, H);
    const light = root.dataset.theme === "light", col = light ? "110,160,205" : "255,255,255";
    wind *= .96;
    for (const f of flakes) {
      f.ph += .012 * step; f.y += f.vy * step; f.x += (Math.sin(f.ph) * f.sw + wind * (f.r / 3)) * step;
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
  function snowStart() { if (reduceMotion || raf || root.classList.contains("gaming")) return; size(); raf = requestAnimationFrame(draw); }
  function snowStop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }
  let lastX = 0;
  addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; mx = e.clientX; my = e.clientY; wind = Math.max(-6, Math.min(6, wind + (e.clientX - lastX) * .05)); lastX = e.clientX; }, { passive: true });
  addEventListener("pointerleave", () => { mx = my = -999; });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (isOn()) { size(); buildLights(); } }, 200); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (isOn()) snowStart(); });

  document.addEventListener("gamechange", () => {
    if (root.classList.contains("gaming")) snowStop(); else if (isOn()) snowStart();
  });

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
    if (!isOn() || document.hidden || reduceMotion || root.classList.contains("gaming") || document.querySelector(".santa")) return;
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
  // أول ما عداد السنة الجديدة يخلص، ثيم الكريسماس بيتقفل ويختفي ويفضل الثيم التاني
  const endSeason = () => {
    if (new Date().getMonth() === 11) return false;
    if (isOn()) $("#xmasBtn").click();
    $("#xmasBtn").hidden = true;
    return true;
  };
  if (!endSeason()) { const w = setInterval(() => { if (endSeason()) clearInterval(w); }, 1000); }
  sync(false);
})();

/* تثبيت الموقع كتطبيق + تخزين مؤقت (يشتغل على https بس، يعني على GitHub Pages) */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}


/* ---------- PWA: تثبيت الموقع كتطبيق + تخزين مؤقت ---------- */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}

let installEv = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEv = e; $("#installBtn").hidden = false; });
$("#installBtn").addEventListener("click", async () => {
  if (!installEv) return;
  installEv.prompt();
  try { await installEv.userChoice; } catch (e) {}
  installEv = null; $("#installBtn").hidden = true;
});
addEventListener("appinstalled", () => { $("#installBtn").hidden = true; });

/* ---------- ثيم الهاكر (الأساسي): خلفية 0 و1 + إطار دوائر + عداد السنة الجديدة ---------- */
(() => {
  const root = document.documentElement, xmas = document.querySelector("#xmasBtn"), main = document.querySelector(".hero .main");
  const make = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html || ""; return e; };
  const chip = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>';
  const frame = make("div", "hk-frame",
    ["tl", "tr", "bl", "br"].map((c) => '<svg class="' + c + '" viewBox="0 0 90 90" fill="none" stroke="currentColor"><path stroke-width="3" d="M4 46V16L16 4H46"/><path stroke-width="1" opacity=".6" d="M46 4L54 12H70M4 46L12 54V76M20 30V22H34L42 30H56"/><circle cx="74" cy="12" r="3"/><circle cx="12" cy="80" r="3"/><circle cx="60" cy="30" r="2.5"/></svg>').join("") +
    '<i class="c1">&lt;/&gt;</i><i class="c2">{ }</i><i class="c3">0101</i>');
  frame.setAttribute("aria-hidden", "true");
  main.append(frame);
  const term = make("div", "hk-term", '<div class="hk-bar"><u></u><u></u><u></u><span>root@rescue:~</span></div><pre></pre>');
  term.setAttribute("aria-hidden", "true"); term.dir = "ltr";
  main.querySelector(".kicker").before(term);
  const cv = make("canvas", "hack-rain"); cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gap = root.classList.contains("lite") ? 32 : 20;
  let drops = [], timer = 0, W = 0, H = 0;

  let cols = [];
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    cols = Array.from({ length: Math.ceil(W / gap) }, (_, i) => {
      const near = Math.random() < .35;   // أعمدة قريبة (أكبر وأوضح وأسرع) وأعمدة بعيدة، عشان يبان عمق
      return { x: i * gap, y: Math.random() * H, px: near ? 17 : 11, v: near ? 17 : 9, a: near ? 1 : .5, last: "1" };
    });
  }
  function draw() {
    if (root.classList.contains("gaming") || document.querySelector(".modal.open")) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.1)"; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    cols.forEach((c) => {
      ctx.font = "600 " + c.px + "px monospace";
      ctx.globalAlpha = c.a;
      ctx.clearRect(c.x, c.y - c.px, gap, c.px + 3);
      ctx.fillStyle = "#16d978"; ctx.fillText(c.last, c.x, c.y);   // الرقم اللي فات بيبقى أخضر
      c.y += c.v; c.last = Math.random() < .5 ? "0" : "1";
      ctx.fillStyle = "#e6fff4"; ctx.fillText(c.last, c.x, c.y);   // ورأس العمود منوّر
      if (c.y > H && Math.random() > .95) c.y = 0;
    });
    ctx.globalAlpha = 1;
  }
  const LINES = ["> connecting to rescue-server...", "> bypassing exam_stress.firewall", "> decrypting summaries [##########] 100%", "> ACCESS GRANTED. good luck_"];
  const pre = term.querySelector("pre");
  let ln = 0, ch = 0, wait = 0;
  function type() {
    if (root.classList.contains("xmas") || root.classList.contains("gaming") || document.hidden) return;
    if (still) { pre.textContent = LINES.join("\n"); return; }
    if (wait > 0) { wait--; return; }
    if (ln === LINES.length) { ln = ch = 0; }
    ch++;
    pre.textContent = LINES.slice(0, ln).concat(LINES[ln].slice(0, ch)).join("\n");
    if (ch >= LINES[ln].length) { ln++; ch = 0; wait = ln === LINES.length ? 80 : 8; }
  }
  function run(on) {
    clearInterval(timer); timer = 0;
    if (!on || document.hidden) return;
    if (still) { for (let i = 0; i < 25; i++) draw(); return; }
    timer = setInterval(draw, root.classList.contains("lite") ? 130 : 70);
  }
  function sync() {
    const on = !root.classList.contains("xmas");
    root.classList.toggle("hack", on);
    xmas.innerHTML = on ? chip : "🎄";
    xmas.setAttribute("aria-label", on ? "Christmas theme" : "Hacker theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (on && meta) meta.content = root.dataset.theme === "light" ? "#eefcf6" : "#030b0c";
    if (on) size();
    run(on);
  }
  xmas.addEventListener("click", sync);
  // لو الكريسماس اتقفل بأي طريقة، الهاكر يشتغل مكانه على طول
  new MutationObserver(() => { if (root.classList.contains("hack") === root.classList.contains("xmas")) sync(); }).observe(root, { attributes: true, attributeFilter: ["class"] });
  document.querySelector("#themeBtn").addEventListener("click", () => setTimeout(sync, 120));
  addEventListener("resize", () => { if (root.classList.contains("hack") && innerWidth !== W) size(); });
  document.addEventListener("visibilitychange", () => run(root.classList.contains("hack")));
  setInterval(type, 55);
  sync();
})();


/* ---------- كارنيه المنصة: بيانات الطالب + صورته + QR، بشكل الثيم الشغال ---------- */
(() => {
  const root = document.documentElement;
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ""; if (text) e.textContent = text; return e; };
  const read = () => { try { return localStorage.getItem("cardPhoto"); } catch (e) { return null; } };
  const image = (src) => new Promise((ok) => { if (!src) return ok(null); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const addScript = (src) => new Promise((ok, no) => { const s = el("script"); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
  const loadQr = () => window.qrcode ? Promise.resolve() : addScript("qr.js").catch(() => addScript("https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"));

  const wrap = el("div", "card-wrap"), stage = el("div", "card-3d");
  const cv = el("canvas"); cv.width = 2000; cv.height = 1260; cv.title = "Tap your photo to change it";
  const file = el("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
  const row = el("div", "card-row");
  const add = el("button", "btn", "📷 صورتك"), down = el("button", "btn", "⬇️ تحميل الكارنيه");
  add.type = down.type = "button";
  stage.append(cv); row.append(add, down); wrap.append(stage, row, file);
  document.querySelector("#pPanel .pc-banner").before(wrap);


  /* ---- كارت المؤسس: ذهبي فاخر (للأونر بس)، كله إنجليزي ---- */
  const isFounder = (s) => ["mostafa", "مصطفى"].includes(s.first.trim().toLowerCase()) && ["khalifa", "خليفة"].includes(s.last.trim().toLowerCase()) &&
    String(s.section).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632).replace(/\D/g, "") === "12" && String(s.email || "").toLowerCase() === CONFIG.ownerEmail;
  async function drawFounder(x, s) {
    const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif", SANS = "'Readex Pro', Tahoma, sans-serif";
    let seed = 20260; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    x.setTransform(2, 0, 0, 2, 0, 0); x.imageSmoothingQuality = "high"; x.clearRect(0, 0, 1000, 630);
    const goldH = (a, b) => { const g = x.createLinearGradient(a, 0, b, 0); ["#fff3c4", "#f2c94c", "#b8861b", "#ffe9a0", "#d4a02a"].forEach((c, i) => g.addColorStop(i / 4, c)); return g; };
    const goldD = () => { const g = x.createLinearGradient(0, 0, 1000, 630); ["#fff3c4", "#d4a02a", "#6b4a0b", "#ffe9a0", "#b8861b", "#fff3c4"].forEach((c, i) => g.addColorStop(i / 5, c)); return g; };
    const round = (bx, by, w, h, r) => { x.beginPath(); x.moveTo(bx + r, by); x.arcTo(bx + w, by, bx + w, by + h, r); x.arcTo(bx + w, by + h, bx, by + h, r); x.arcTo(bx, by + h, bx, by, r); x.arcTo(bx, by, bx + w, by, r); x.closePath(); };
    const T = (text, px, py, size, fill, o = {}) => {
      x.save(); x.direction = "ltr"; x.textAlign = o.align || "left"; x.font = (o.w || 700) + " " + size + "px " + (o.mono ? "monospace" : o.serif ? SERIF : SANS);
      if ("letterSpacing" in x) x.letterSpacing = (o.sp || 0) + "px";
      x.fillStyle = fill; if (o.glow) { x.shadowColor = "#f2c94c"; x.shadowBlur = o.glow; }
      x.fillText(text, px, py, o.max); x.restore();
    };
    const hline = (y, a, b, alpha = 1) => { const g = x.createLinearGradient(a, 0, b, 0); g.addColorStop(0, "rgba(242,201,76," + alpha + ")"); g.addColorStop(1, "rgba(242,201,76,0)"); x.fillStyle = g; x.fillRect(a, y, b - a, 1.6); };
    const poly = (pts, fill) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fillStyle = fill; x.fill(); };
    const spark = (cx, cy, r) => { x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill(); };

    // الخلفية: أسود عميق + إضاءة دهبي + خطوط قطرية + أرقام باينري
    x.fillStyle = "#050402"; x.fillRect(0, 0, 1000, 630);
    const rg = x.createRadialGradient(500, 300, 30, 500, 320, 640); rg.addColorStop(0, "rgba(104,76,14,.6)"); rg.addColorStop(.55, "rgba(34,23,4,.3)"); rg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = rg; x.fillRect(0, 0, 1000, 630);
    x.save(); round(9, 9, 982, 612, 30); x.clip();
    x.strokeStyle = "rgba(214,164,44,.06)"; x.lineWidth = 26;
    for (let i = -700; i < 1300; i += 78) { x.beginPath(); x.moveTo(i, 630); x.lineTo(i + 630, 0); x.stroke(); }
    x.font = "600 15px monospace"; x.fillStyle = "#f2c94c";
    for (let i = 0; i < 240; i++) { x.globalAlpha = rnd() * .13; x.fillText(rnd() < .5 ? "0" : "1", rnd() * 1000, rnd() * 630); }
    x.globalAlpha = 1; x.restore();
    x.fillStyle = "#ffe9a0"; for (let i = 0; i < 16; i++) { x.globalAlpha = .35 + rnd() * .55; x.shadowColor = "#f2c94c"; x.shadowBlur = 8; spark(40 + rnd() * 920, 40 + rnd() * 550, 2.5 + rnd() * 5); }
    x.globalAlpha = 1; x.shadowBlur = 0;

    // الإطار الدهبي المزدوج
    x.save(); x.shadowColor = "#f2c94c"; x.shadowBlur = 24; round(9, 9, 982, 612, 30); x.strokeStyle = goldD(); x.lineWidth = 6; x.stroke(); x.restore();
    round(27, 27, 946, 576, 22); x.strokeStyle = "rgba(242,201,76,.6)"; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = goldD(); [[27, 27], [973, 27], [27, 603], [973, 603]].forEach(([cx, cy]) => poly([[cx, cy - 7], [cx + 7, cy], [cx, cy + 7], [cx - 7, cy]], x.fillStyle));

    // الهيدر
    T("OFFICIAL PLATFORM", 52, 68, 21, goldH(52, 330), { sp: 6, max: 320 });
    T("FOUNDER IDENTITY CARD", 52, 95, 12.5, "#d9aa3a", { sp: 4.5, max: 320 });
    T("RESCUE DOSE", 950, 88, 48, goldH(620, 950), { align: "right", serif: true, max: 320, glow: 16 });
    x.save(); x.shadowColor = "#f2c94c"; x.shadowBlur = 18; round(398, 40, 204, 44, 22); x.fillStyle = goldH(398, 602); x.fill(); x.restore();
    T("👑 FOUNDER", 500, 69, 18, "#1a1204", { align: "center", sp: 4 });
    T("★★★★★", 500, 112, 19, goldH(440, 560), { align: "center", sp: 7, glow: 10 });
    hline(125, 50, 950, .95);

    // البيانات
    const L = 360, W = 300;
    T("NAME", L, 172, 12.5, "#c79a2e", { sp: 5 });
    T("Mostafa Khalifa", L, 222, 43, goldH(L, L + W), { serif: true, max: W, glow: 10 });
    hline(245, L, 660, .8);
    T("TITLE", L, 282, 12.5, "#c79a2e", { sp: 5 });
    T("Founder & Platform Owner", L, 322, 25, "#fff4d6", { max: W });
    hline(346, L, 660, .8);
    T("MEMBER NO.", L, 382, 12.5, "#c79a2e", { sp: 5 });
    T(studentId(s) + " · №001", L, 427, 37, goldH(L, L + W), { serif: true, max: W, glow: 10 });
    hline(448, L, 660, .8);
    let bx = L; const code = studentId(s) + "FOUNDER001"; x.fillStyle = goldH(L, 640);
    for (let i = 0; bx < 640; i++) { const w = 2 + code.charCodeAt(i % code.length) % 5; x.fillRect(bx, 505, w, 56); bx += w + 3 + (i % 3); }
    T("RESCUE DOSE  ✦  FOUNDER  ✦  №001  ✦  LIFETIME", 510, 592, 9.5, "rgba(242,201,76,.65)", { align: "center", sp: 3.5, max: 330 });

    // الصورة
    const photo = await image(read());
    x.save(); x.shadowColor = "#f2c94c"; x.shadowBlur = 30; round(688, 142, 274, 328, 18); x.fillStyle = "#0b0802"; x.fill(); x.restore();
    if (photo) {
      const k = Math.max(260 / photo.width, 312 / photo.height), sw = 260 / k, sh = 312 / k;
      x.save(); round(695, 150, 260, 312, 12); x.clip(); x.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) / 2, sw, sh, 695, 150, 260, 312); x.restore();
    } else {
      x.save(); round(695, 150, 260, 312, 12); x.clip(); x.fillStyle = "#16110a"; x.fillRect(695, 150, 260, 312);
      x.fillStyle = goldH(740, 910); x.beginPath(); x.arc(825, 270, 52, 0, 7); x.fill(); x.beginPath(); x.ellipse(825, 440, 100, 92, 0, Math.PI, 0); x.fill(); x.restore();
      T("TAP TO ADD PHOTO", 825, 440, 14, "#fff4d6", { align: "center", sp: 3, mono: true });
    }
    round(688, 142, 274, 328, 18); x.strokeStyle = goldD(); x.lineWidth = 5; x.stroke();
    round(695, 150, 260, 312, 12); x.strokeStyle = "rgba(255,233,160,.7)"; x.lineWidth = 1.2; x.stroke();
    T("✔ VERIFIED FOUNDER", 825, 505, 14, goldH(740, 910), { align: "center", sp: 3.5 });

    // QR + الشعار
    let qb = 0;
    try {
      await loadQr();
      qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
      const q = qrcode(0, "M"); q.addData(location.origin + location.pathname); q.make();
      const n = q.getModuleCount(), cell = Math.floor(215 / n), size = cell * n; qb = size + 26;
      x.save(); x.shadowColor = "#f2c94c"; x.shadowBlur = 26; round(58, 155, qb, qb, 14); x.fillStyle = "#fff6dc"; x.fill(); x.restore();
      round(58, 155, qb, qb, 14); x.strokeStyle = goldD(); x.lineWidth = 3; x.stroke();
      x.fillStyle = "#0b0802";
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(71 + c * cell, 168 + r * cell, cell, cell);
      T("> SCAN_TO_ACCESS", 58 + qb / 2, 155 + qb + 28, 14, goldH(58, 58 + qb), { align: "center", sp: 3, mono: true });
    } catch (e) { qb = 241; T("QR needs internet", 178, 280, 18, "#fff4d6", { align: "center" }); }
    // ختم: درع بجناحين وبرق
    x.save(); x.translate(58 + qb / 2, 520); x.shadowColor = "#f2c94c"; x.shadowBlur = 16;
    const gd = x.createLinearGradient(-90, -40, 90, 40); ["#fff3c4", "#d4a02a", "#8a5f0e", "#ffe9a0", "#c8921f"].forEach((c, i) => gd.addColorStop(i / 4, c));
    [1, -1].forEach((d) => poly([[22 * d, -4], [64 * d, -32 * 1], [56 * d, -17], [82 * d, -22], [64 * d, -3], [86 * d, 0], [60 * d, 13], [78 * d, 19], [42 * d, 22], [22 * d, 14]], gd));
    poly([[0, -36], [27, -25], [27, 11], [0, 36], [-27, 11], [-27, -25]], gd);
    poly([[0, -29], [21, -20], [21, 8], [0, 28], [-21, 8], [-21, -20]], "#0b0802");
    poly([[4, -19], [-11, 4], [-1, 4], [-5, 20], [11, -3], [1, -3]], gd);
    x.restore();
  }

  async function draw() {
    const s = getStudent(); wrap.hidden = !s; if (!s) return;
    // كارت المؤسس: الاسم والسكشن + إيميل جوجل بتاع صاحب الموقع
    const fd = isFounder(s); stage.classList.toggle("founder", fd);
    cv.height = fd ? 1260 : 1440;   // كارنيه الطلبة أطول علشان شريط الرتبة
    if (fd) { await drawFounder(cv.getContext("2d"), s); return; }
    const x = cv.getContext("2d"), xmas = root.classList.contains("xmas");
    x.setTransform(2, 0, 0, 2, 0, 0); x.imageSmoothingQuality = "high";   // دقة مضاعفة علشان الصورة تبان واضحة
    // رتبة الكارنيه بتتغير مع مستوى الطالب
    const lvl = Math.floor(pfData().xp / 100) + 1;
    const tier = lvl >= 15 ? 4 : lvl >= 10 ? 3 : lvl >= 6 ? 2 : lvl >= 3 ? 1 : 0;
    const rank = [["ROOKIE", null], ["SILVER", "#dfe9f7"], ["GOLD", "#ffcf3f"], ["DIAMOND", "#6fefff"], ["LEGEND", "#ff6ad5"]][tier];
    stage.dataset.tier = tier;
    const main = rank[1] || (xmas ? "#ffd56b" : "#2bff9c"), second = xmas ? "#3ee6a0" : "#22d3ee";
    const font = (size, mono) => "700 " + size + "px " + (mono ? "monospace" : "'Readex Pro', Tahoma, sans-serif");
    const say = (text, px, py, size, color, o = {}) => {
      x.save(); x.direction = o.ltr ? "ltr" : "rtl"; x.textAlign = o.align || "right"; x.font = font(size, o.mono); x.fillStyle = color;
      if (o.glow) { x.shadowColor = color; x.shadowBlur = o.glow; }
      x.fillText(text, px, py, o.max); x.restore();
    };
    const line = (pts, color, w = 2) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.strokeStyle = color; x.lineWidth = w; x.stroke(); };
    const g = x.createLinearGradient(0, 0, 1000, 630);
    g.addColorStop(0, xmas ? "#8a0f24" : "#062a27"); g.addColorStop(.5, xmas ? "#2a0a14" : "#030d10"); g.addColorStop(1, xmas ? "#0a4a32" : "#041a24");
    x.clearRect(0, 0, 1000, 720); x.fillStyle = g; x.fillRect(0, 0, 1000, 720);
    for (let i = 0; i < (xmas ? 110 : 330); i++) {
      x.globalAlpha = Math.random() * (xmas ? .45 : .14); x.fillStyle = xmas ? "#fff" : main;
      const px = Math.random() * 1000, py = Math.random() * 630;
      if (xmas) { x.beginPath(); x.arc(px, py, 1.5 + Math.random() * 3.5, 0, 7); x.fill(); } else { x.font = font(18, true); x.fillText(Math.random() < .5 ? "0" : "1", px, py); }
    }
    x.globalAlpha = .35;
    [[[0, 560], [150, 560], [185, 595], [420, 595]], [[1000, 190], [900, 190], [865, 155], [700, 155]], [[330, 0], [330, 70], [365, 105], [440, 105]]].forEach((p) => { line(p, second); const e = p[p.length - 1]; x.beginPath(); x.arc(e[0], e[1], 5, 0, 7); x.stroke(); });
    x.globalAlpha = 1;
    // الهيدر والإطار
    x.fillStyle = "rgba(255,255,255,.05)"; x.fillRect(0, 0, 1000, 125); line([[0, 125], [1000, 125]], main, 3);
    say((xmas ? "🎄 " : "🥷 ") + "RESCUE DOSE", 950, 82, 46, main, { glow: 22, ltr: true, max: 420 });
    say("OFFICIAL STUDENT ID", 50, 75, 25, "#dffff3", { align: "left", ltr: true, mono: true });
    x.shadowColor = main; x.shadowBlur = 16;
    [[[18, 90], [18, 45], [45, 18], [90, 18]], [[910, 18], [955, 18], [982, 45], [982, 90]], [[18, 630], [18, 675], [45, 702], [90, 702]], [[910, 702], [955, 702], [982, 675], [982, 630]]].forEach((p) => line(p, main, 7));
    x.shadowBlur = 0;
    const round = (bx, by, w, h, r) => { x.beginPath(); x.moveTo(bx + r, by); x.arcTo(bx + w, by, bx + w, by + h, r); x.arcTo(bx + w, by + h, bx, by + h, r); x.arcTo(bx, by + h, bx, by, r); x.arcTo(bx, by, bx + w, by, r); x.closePath(); };
    // إطار نيون مزدوج
    x.save(); x.shadowColor = main; x.shadowBlur = 24; round(9, 9, 982, 702, 30); x.strokeStyle = main; x.lineWidth = 3; x.stroke(); x.restore();
    round(30, 30, 940, 660, 20); x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 1; x.stroke();
    // لوحة زجاج ورا البيانات
    round(345, 148, 330, 345, 18); x.fillStyle = "rgba(255,255,255,.06)"; x.fill(); x.strokeStyle = "rgba(255,255,255,.14)"; x.stroke();
    [283, 393].forEach((y) => { const l = x.createLinearGradient(360, 0, 660, 0); l.addColorStop(0, "rgba(255,255,255,0)"); l.addColorStop(1, main); line([[360, y - 14], [660, y - 14]], l, 2); });
    // ختم المنصة: نسر دهبي (تصميم خاص بالمنصة)
    const eagleSeal = (cx, cy, r) => {
      x.save(); x.translate(cx, cy); x.scale(r / 100, r / 100); x.rotate(-.1);
      const gold = x.createLinearGradient(-90, -90, 90, 90);
      ["#fff6c2", "#d9a42b", "#ffe58a", "#9c6a10", "#ffd75e"].forEach((c, i) => gold.addColorStop(i / 4, c));
      const circle = (rad, fill, stroke, w) => { x.beginPath(); x.arc(0, 0, rad, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = w; x.stroke(); } };
      x.save(); x.shadowColor = "#ffc94a"; x.shadowBlur = 26; x.fillStyle = gold; x.beginPath();
      for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, d = i % 2 ? 94 : 101; x.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
      x.closePath(); x.fill(); x.restore();
      circle(90, "#14100a"); circle(86, null, gold, 2); circle(63, null, gold, 2.5);
      // الكتابة على دايرة
      const arc = (text, start, step, flip) => [...text].forEach((ch, i) => {
        const a = start + i * step;
        x.save(); x.rotate(a); x.translate(0, flip ? 75 : -75); x.fillText(ch, 0, 0); x.restore();
      });
      x.fillStyle = gold; x.font = "700 15px monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "ltr";
      arc("RESCUE DOSE", -.95, .19, false); arc("OFFICIAL ID", .95, -.19, true);
      [-1, 1].forEach((d) => x.fillText("★", d * 75, 0));
      // النسر: جناحين بالريش، وبعدين الجسم والراس
      const shape = (pts) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill(); };
      x.fillStyle = gold;
      [1, -1].forEach((d) => {
        x.save(); x.scale(d, 1);
        shape([[8, -10], [22, -30], [55, -44], [49, -33], [57, -32], [47, -21], [53, -18], [41, -9], [46, -5], [32, 2], [35, 7], [11, 13]]);
        x.restore();
      });
      shape([[-11, -12], [11, -12], [14, 14], [6, 27], [-6, 27], [-14, 14]]);
      shape([[-9, 22], [9, 22], [19, 45], [8, 38], [0, 48], [-8, 38], [-19, 45]]);
      x.beginPath(); x.arc(0, -23, 11, 0, 7); x.fill();
      shape([[7, -30], [23, -23], [19, -16], [16, -21], [8, -18]]);
      x.fillStyle = "#14100a"; x.beginPath(); x.arc(4, -26, 2.4, 0, 7); x.fill();
      shape([[3, -8], [-8, 8], [0, 8], [-4, 23], [9, 4], [1, 4]]);   // برق الإنقاذ على صدره
      // شريط الاسم
      x.fillStyle = gold; shape([[-50, 34], [50, 34], [43, 43], [50, 52], [-50, 52], [-43, 43]]);
      x.fillStyle = "#14100a"; x.direction = "rtl"; x.font = "700 15px 'Readex Pro', Tahoma, sans-serif"; x.direction = "ltr"; x.font = "700 11px monospace"; x.fillText("RESCUE DOSE", 0, 44);
      x.restore();
    };
    eagleSeal(185, 570, 55);
    // زينة الرتبة: كل رتبة بتضيف على اللي قبلها
    const star = (cx, cy, r, color) => { x.save(); x.shadowColor = color; x.shadowBlur = 12; x.fillStyle = color; x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); x.fill(); x.restore(); };
    if (tier >= 2) {   // أشعة هولوجرام
      x.save(); round(9, 9, 982, 702, 30); x.clip(); x.globalAlpha = .09; x.fillStyle = main;
      for (let k = -600; k < 1000; k += 170) { x.beginPath(); x.moveTo(k, 630); x.lineTo(k + 60, 630); x.lineTo(k + 660, 0); x.lineTo(k + 600, 0); x.fill(); }
      x.restore();
    }
    if (tier >= 3) for (let i = 0; i < 26; i++) star(40 + Math.random() * 920, 135 + Math.random() * 470, 3 + Math.random() * 6, "#ffffff");   // لمعان ماسي
    if (tier >= 4) {   // إطار قوس قزح وتاج
      const rb = x.createLinearGradient(0, 0, 1000, 630);
      ["#ff6ad5", "#ffd75e", "#2bff9c", "#6fefff", "#b28bff", "#ff6ad5"].forEach((c, i) => rb.addColorStop(i / 5, c));
      round(19, 19, 962, 682, 26); x.strokeStyle = rb; x.lineWidth = 9; x.stroke();
      say("👑", 825, 152, 46, "#fff", { align: "center" });
    }
    // اسم الرتبة ضخم في الخلفية
    x.save(); x.globalAlpha = .07; say(rank[0], 500, 470, 190, main, { align: "center", ltr: true, mono: true, max: 940 }); x.restore();
    // شريط الرتبة: شعار بأجنحة بتكبر مع المستوى، ولقب، وتقدم الـ XP
    const metal = x.createLinearGradient(380, 610, 620, 700);
    metal.addColorStop(0, "#ffffff"); metal.addColorStop(.45, main); metal.addColorStop(.7, "#ffffff"); metal.addColorStop(1, main);
    x.save(); x.shadowColor = main; x.shadowBlur = 10 + tier * 7; x.fillStyle = metal;
    [1, -1].forEach((d) => {
      for (let f = 0; f < 2 + tier; f++) {
        const len = 150 - f * 20, y = 626 + f * 10;
        x.beginPath(); x.moveTo(500 + d * 34, y + 8); x.lineTo(500 + d * (44 + len), y - 14); x.lineTo(500 + d * (26 + len), y + 2); x.lineTo(500 + d * 34, y + 17); x.closePath(); x.fill();
      }
    });
    x.beginPath(); x.moveTo(500, 604); x.lineTo(544, 624); x.lineTo(536, 668); x.lineTo(500, 694); x.lineTo(464, 668); x.lineTo(456, 624); x.closePath(); x.fill(); x.restore();
    x.beginPath(); x.moveTo(500, 614); x.lineTo(534, 630); x.lineTo(527, 663); x.lineTo(500, 683); x.lineTo(473, 663); x.lineTo(466, 630); x.closePath(); x.fillStyle = "#07100f"; x.fill();
    say(["🌱", "⚔️", "🏆", "💎", "👑"][tier], 500, 661, 34, "#fff", { align: "center", ltr: true });
    say(["RISING STAR", "SILVER WARRIOR", "GOLD CHAMPION", "DIAMOND ELITE", "LEGEND"][tier], 945, 668, 26, main, { glow: 14, max: 220, ltr: true });
    const xp = pfData().xp, goal = [200, 500, 900, 1400, 0][tier], from = [0, 200, 500, 900, 1400][tier];
    const done = goal ? Math.max(.03, Math.min(1, (Math.max(xp, from) - from) / (goal - from))) : 1;
    round(55, 660, 230, 14, 7); x.fillStyle = "rgba(255,255,255,.12)"; x.fill();
    round(55, 660, Math.max(14, 230 * done), 14, 7); x.fillStyle = metal; x.fill();
    say(goal ? xp + " / " + goal + " XP" : "MAX RANK", 55, 650, 18, "#fff", { align: "left", ltr: true, mono: true });
    // شارة المستوى والنجوم
    round(390, 40, 150, 46, 23); x.fillStyle = "rgba(0,0,0,.55)"; x.fill(); x.strokeStyle = main; x.lineWidth = 3; x.stroke();
    say("LV " + lvl + " · " + rank[0], 465, 70, 15, main, { align: "center", ltr: true, mono: true, glow: 10 });
    for (let i = 0; i <= tier; i++) star(465 + (i - tier / 2) * 30, 106, 11, main);
    // البيانات
    say("NAME", 360, 180, 22, second, { align: "left", ltr: true, mono: true }); { const ng = x.createLinearGradient(360, 0, 660, 0); ng.addColorStop(0, main); ng.addColorStop(1, "#ffffff"); say(s.first + " " + s.last, 360, 235, 50, ng, { max: 300, align: "left", ltr: true }); }
    say("SECTION", 360, 300, 22, second, { align: "left", ltr: true, mono: true }); say(s.section, 360, 345, 38, "#fff", { max: 300, align: "left", ltr: true });
    say("STUDENT ID", 360, 410, 22, second, { align: "left", ltr: true, mono: true }); say(studentId(s), 360, 458, 42, main, { align: "left", ltr: true, mono: true, glow: 14 });
    // باركود وختم
    let px = 360; const code = studentId(s) + s.first + s.last;
    x.fillStyle = "#fff";
    for (let i = 0; px < 660; i++) { const w = 2 + code.charCodeAt(i % code.length) % 5; x.fillRect(px, 525, w, 55); px += w + 3 + (i % 3); }
    say("✔ VERIFIED STUDENT", 510, 607, 18, second, { align: "center", ltr: true, mono: true });
    // الصورة (يمين) و QR (شمال)
    const photo = await image(read());
    const corners = (bx, by, w, h, len) => [[bx, by, 1, 1], [bx + w, by, -1, 1], [bx, by + h, 1, -1], [bx + w, by + h, -1, -1]].forEach(([cx, cy, dx, dy]) => line([[cx, cy + dy * len], [cx, cy], [cx + dx * len, cy]], main, 6));
    x.save(); x.shadowColor = main; x.shadowBlur = 30; x.fillStyle = "#020b09"; x.fillRect(700, 165, 250, 300); x.restore();
    if (photo) {
      const k = Math.max(250 / photo.width, 300 / photo.height), sw = 250 / k, sh = 300 / k;
      x.save(); round(700, 165, 250, 300, 14); x.clip(); x.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) / 2, sw, sh, 700, 165, 250, 300); x.restore();
    }
    else {
      // صورة هاكر بقلنسوة لحد ما الطالب يضيف صورته
      x.save(); x.fillStyle = main; x.shadowColor = main; x.shadowBlur = 18;
      x.beginPath(); x.moveTo(735, 420); x.quadraticCurveTo(745, 345, 785, 330); x.quadraticCurveTo(750, 200, 825, 195); x.quadraticCurveTo(900, 200, 865, 330); x.quadraticCurveTo(905, 345, 915, 420); x.closePath(); x.fill();
      x.shadowBlur = 0; x.fillStyle = "#020b09"; x.beginPath(); x.ellipse(825, 275, 38, 50, 0, 0, 7); x.fill();
      x.fillStyle = main; x.fillRect(800, 262, 18, 7); x.fillRect(832, 262, 18, 7); x.restore();
      say("TAP TO ADD PHOTO", 825, 450, 20, "#fff", { align: "center", ltr: true, mono: true });
    }
    x.globalAlpha = .5; x.strokeStyle = second; x.lineWidth = 1; x.strokeRect(700, 165, 250, 300); x.globalAlpha = 1;
    corners(693, 153, 264, 324, 45);
    say(xmas ? "★ HAPPY NEW YEAR ★" : "> IDENTITY_CONFIRMED", 825, 510, 20, main, { align: "center", ltr: true, mono: true });
    // QR
    try {
      await loadQr();
      qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
      const q = qrcode(0, "M");
      q.addData(location.origin + location.pathname);
      q.make();
      const n = q.getModuleCount(), cell = Math.floor(250 / n), size = cell * n;
      const box = size + 28, light = xmas ? "#fff3d1" : "#c9ffe6", dark = xmas ? "#4a0713" : "#012b1c";
      x.save(); x.shadowColor = main; x.shadowBlur = 28; x.fillStyle = light; x.fillRect(58, 170, box, box); x.restore();
      x.fillStyle = dark;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(72 + c * cell, 184 + r * cell, cell, cell);
      corners(46, 158, box + 24, box + 24, 40);
      say("> SCAN_TO_ACCESS", 58 + box / 2, 218 + box, 20, main, { align: "center", ltr: true, mono: true });
    } catch (e) { say("QR needs internet", 187, 300, 24, "#fff", { align: "center", ltr: true }); }
  }

  document.querySelector("#profBtn").addEventListener("click", draw);
  add.addEventListener("click", () => file.click());
  cv.addEventListener("click", (e) => { const r = cv.getBoundingClientRect(); if ((e.clientX - r.left) / r.width > .68) file.click(); });
  // محرر الصورة: حرّك وكبّر لحد ما وشك يبقى في نص البرواز
  const editPhoto = (img) => new Promise((done) => {
    const ov = el("div", "pe-ov"), box = el("div", "pe-box"), cvs = el("canvas"), hint = el("p", "pe-hint", "حرّك الصورة بإصبعك وكبّرها لحد ما وشك يبقى في نص البرواز"),
      zoom = el("input"), bar = el("div", "pe-bar"), ok = el("button", "btn primary", "✅ حفظ"), no = el("button", "btn", "إلغاء");
    cvs.width = 300; cvs.height = 360; zoom.type = "range"; zoom.min = 1; zoom.max = 4; zoom.step = .01; zoom.value = 1; ok.type = no.type = "button";
    bar.append(no, ok); box.append(hint, cvs, zoom, bar); ov.append(box); document.body.append(ov);
    const base = Math.max(300 / img.width, 360 / img.height); let z = 1, ox = 0, oy = 0;
    const paint = () => {
      const w = img.width * base * z, h = img.height * base * z, mx = Math.max(0, (w - 300) / 2), my = Math.max(0, (h - 360) / 2);
      ox = Math.max(-mx, Math.min(mx, ox)); oy = Math.max(-my, Math.min(my, oy));
      const c = cvs.getContext("2d"); c.fillStyle = "#000"; c.fillRect(0, 0, 300, 360); c.drawImage(img, 150 + ox - w / 2, 180 + oy - h / 2, w, h);
      c.save(); c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 1; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(150, 0); c.lineTo(150, 360); c.moveTo(0, 180); c.lineTo(300, 180); c.stroke(); c.restore();
    };
    const pts = new Map(); let pinch = 0;
    cvs.addEventListener("pointerdown", (e) => { cvs.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; });
    cvs.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId), r = 300 / cvs.getBoundingClientRect().width; pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { ox += (e.clientX - prev[0]) * r; oy += (e.clientY - prev[1]) * r; }
      else if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) { z = Math.max(1, Math.min(4, z * d / pinch)); zoom.value = z; } pinch = d; }
      paint();
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; };
    cvs.addEventListener("pointerup", up); cvs.addEventListener("pointercancel", up);
    cvs.addEventListener("wheel", (e) => { e.preventDefault(); z = Math.max(1, Math.min(4, z * (e.deltaY < 0 ? 1.06 : .94))); zoom.value = z; paint(); }, { passive: false });
    zoom.addEventListener("input", () => { z = +zoom.value; paint(); });
    const close = (v) => { ov.remove(); done(v); };
    no.addEventListener("click", () => close(null));
    ok.addEventListener("click", () => {
      const o = el("canvas"); o.width = 750; o.height = 900; const w = img.width * base * z * 2.5, h = img.height * base * z * 2.5;
      o.getContext("2d").drawImage(img, 375 + ox * 2.5 - w / 2, 450 + oy * 2.5 - h / 2, w, h);
      close(o.toDataURL("image/jpeg", .92));
    });
    paint();
  });
  const savePhoto = (dataUrl) => { try { localStorage.setItem("cardPhoto", dataUrl); } catch (e) { toast("مقدرناش نحفظ الصورة"); } draw(); };
  const adjust = el("button", "btn", "✂️ ظبّط الصورة"); adjust.type = "button"; adjust.hidden = true;   // الزرار مش بيتعرض
  const syncAdjust = () => {};
  file.addEventListener("change", async () => {
    const f = file.files[0]; file.value = ""; if (!f) return;
    const url = URL.createObjectURL(f), raw = await image(url); URL.revokeObjectURL(url);
    if (!raw) return toast("الملف ده مش صورة");
    const k = Math.min(1, 1100 / Math.max(raw.width, raw.height)), c = el("canvas"); c.width = Math.round(raw.width * k); c.height = Math.round(raw.height * k);
    c.getContext("2d").drawImage(raw, 0, 0, c.width, c.height);
    const src = c.toDataURL("image/jpeg", .88), img = await image(src);
    const out = await editPhoto(img); if (!out) return;
    try { localStorage.setItem("cardPhotoSrc", src); } catch (e) {}
    savePhoto(out); syncAdjust();
  });
  adjust.addEventListener("click", async () => {
    let src = null; try { src = localStorage.getItem("cardPhotoSrc"); } catch (e) {}
    const img = await image(src); if (!img) return;
    const out = await editPhoto(img); if (out) savePhoto(out);
  });
  document.querySelector("#profBtn").addEventListener("click", syncAdjust); syncAdjust();
  down.addEventListener("click", () => cv.toBlob((b) => { const a = el("a"); a.href = URL.createObjectURL(b); a.download = "rescue-dose-card.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }));
  document.querySelector("#pLogout").addEventListener("click", () => { try { localStorage.removeItem("cardPhoto"); localStorage.removeItem("cardPhotoSrc"); } catch (e) {} wrap.hidden = true; syncAdjust(); });
})();

/* ---------- تواصل معنا: أيقونة مصطفى علي جنب ريتاج، وألوان الأيقونات حسب الثيم (كريسماس / هاكر) ---------- */
(() => {
  const team = document.querySelector(".cx-team");
  if (team && team.children.length < 3) { const m = document.createElement("span"); m.textContent = "MA"; team.append(m); }
  const st = document.createElement("style");
  st.textContent = `
.cx-team span:not(:first-child) { margin-inline-start: -12px; }
.cx-team span:nth-child(2) { background: linear-gradient(135deg, #9b5cff, #ff5cc8); box-shadow: 0 14px 34px rgba(155,92,255,.5); }
.cx-team span:nth-child(3) { background: linear-gradient(135deg, #14c9bd, #2d7bff); box-shadow: 0 14px 34px rgba(45,123,255,.5); }
.cx-team span:nth-child(3)::before { animation-direction: normal; }
.xmas .cx-team span:nth-child(1) { background: linear-gradient(135deg, #ff4b4b, #c40f2a); box-shadow: 0 14px 34px rgba(224,22,43,.55); }
.xmas .cx-team span:nth-child(2) { background: linear-gradient(135deg, #19c37d, #0b7a4b); box-shadow: 0 14px 34px rgba(15,169,88,.5); }
.xmas .cx-team span:nth-child(3) { background: linear-gradient(135deg, #ffe08a, #e0a526); color: #5a0a14; box-shadow: 0 14px 34px rgba(255,200,80,.5); }
.xmas .cx-team span::before { background: conic-gradient(from var(--ang), #ff4b4b, #ffe08a, #19c37d, #fff, #ff4b4b); }
.hack .cx-team span { background: linear-gradient(135deg, #062a27, #0b4a3a); color: #2bff9c; text-shadow: 0 0 12px #2bff9c; box-shadow: 0 0 26px rgba(43,255,156,.45); }
.hack .cx-team span:nth-child(2) { background: linear-gradient(135deg, #04202b, #0a4a5e); color: #22d3ee; text-shadow: 0 0 12px #22d3ee; box-shadow: 0 0 26px rgba(34,211,238,.45); }
.hack .cx-team span:nth-child(3) { background: linear-gradient(135deg, #0b2a14, #14602e); color: #b6f23d; text-shadow: 0 0 12px #b6f23d; box-shadow: 0 0 26px rgba(182,242,61,.4); }
.hack .cx-team span::before { background: conic-gradient(from var(--ang), #2bff88, #19e6a0, #22d3ee, #0e9fb8, #2bff88); }
.cx-pill { background: none !important; box-shadow: none !important; width: auto !important; height: auto !important; rotate: 0deg !important; display: grid; place-items: center; }
.cx-pill::before { display: block; line-height: 1; }
.cx-pill { top: 18px !important; }
.xmas .cx-pill::before { content: "🎅"; font-size: 2.8rem; filter: drop-shadow(0 8px 14px rgba(120,0,20,.45)); }
.hack .cx-pill { display: none !important; }
.cx-rain { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; display: none; }
.hack .cx-rain { display: block; }
@media (max-width: 380px) { .cx-team span { width: 84px; height: 84px; font-size: 1.7rem; } }`;
  document.head.append(st);
})();

/* ---------- تواصل معنا (ثيم الهاكر): أرقام 0 و1 بتنزل في الخلفية زي خلفية المنصة ---------- */
(() => {
  const banner = document.querySelector(".cx-banner"), modal = document.querySelector("#cModal"), root = document.documentElement;
  if (!banner || !modal) return;
  const cv = document.createElement("canvas"); cv.className = "cx-rain"; cv.setAttribute("aria-hidden", "true");
  banner.prepend(cv);
  const x = cv.getContext("2d"), gap = 18; let cols = [], W = 0, H = 0, timer = 0;
  const size = () => {
    const r = banner.getBoundingClientRect(); W = cv.width = Math.max(1, Math.round(r.width)); H = cv.height = Math.max(1, Math.round(r.height));
    cols = Array.from({ length: Math.ceil(W / gap) }, (_, i) => { const near = Math.random() < .35; return { x: i * gap, y: Math.random() * H, px: near ? 16 : 11, v: near ? 7 : 4, a: near ? 1 : .55, last: "1" }; });
  };
  const draw = () => {
    x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.14)"; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "source-over";
    cols.forEach((c) => {
      x.font = "600 " + c.px + "px monospace"; x.globalAlpha = c.a;
      x.fillStyle = "#0b3d27"; x.fillText(c.last, c.x, c.y);
      c.y += c.v; c.last = Math.random() < .5 ? "0" : "1";
      x.fillStyle = "#e6fff4"; x.fillText(c.last, c.x, c.y);
      if (c.y > H && Math.random() > .93) c.y = 0;
    });
    x.globalAlpha = 1;
  };
  const sync = () => {
    clearInterval(timer); timer = 0;
    if (!root.classList.contains("hack") || !modal.classList.contains("open") || document.hidden) return;
    size(); timer = setInterval(draw, root.classList.contains("lite") ? 90 : 55);
  };
  new MutationObserver(sync).observe(modal, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", sync);
})();

/* ---------- خلفية البروفايل: الطالب يحط صورته ---------- */
(() => {
  const panel = document.querySelector("#pPanel"), row = document.querySelector(".card-row"); if (!panel || !row) return;
  const read = () => { try { return localStorage.getItem("pfBg"); } catch (e) { return null; } };
  const add = document.createElement("button"), del = document.createElement("button"), file = document.createElement("input");
  add.type = del.type = "button"; add.className = "btn"; del.className = "btn pf-bgdel";
  add.textContent = "🖼️ خلفية البروفايل"; del.textContent = "✕"; del.setAttribute("aria-label", "Remove background");
  file.type = "file"; file.accept = "image/*"; file.hidden = true;
  row.append(add, del, file);
  const apply = () => {
    const c = read(); panel.classList.toggle("has-bg", !!c); del.hidden = !c;
    panel.style.backgroundImage = c ? "linear-gradient(rgba(4, 10, 12, .74), rgba(4, 10, 12, .84)), url(" + c + ")" : "";
  };
  add.addEventListener("click", () => file.click());
  del.addEventListener("click", () => { try { localStorage.removeItem("pfBg"); } catch (e) {} apply(); });
  file.addEventListener("change", () => {
    const f = file.files[0]; file.value = ""; if (!f) return;
    const url = URL.createObjectURL(f), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const c = document.createElement("canvas"); c.width = 800; c.height = 1200;
      const k = Math.max(800 / img.width, 1200 / img.height), w = 800 / k, h = 1200 / k;
      c.getContext("2d").drawImage(img, (img.width - w) / 2, (img.height - h) / 2, w, h, 0, 0, 800, 1200);
      try { localStorage.setItem("pfBg", c.toDataURL("image/jpeg", .8)); } catch (e) { toast("مقدرناش نحفظ الصورة"); }
      apply();
    };
    img.onerror = () => { URL.revokeObjectURL(url); toast("الملف ده مش صورة"); };
    img.src = url;
  });
  document.querySelector("#pLogout").addEventListener("click", () => { try { localStorage.removeItem("pfBg"); } catch (e) {} apply(); });
  apply();
})();