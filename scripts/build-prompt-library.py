#!/usr/bin/env python3
"""
يبني prompt-library.html (نسخة نايوش هوب) من ملف مكتبة البرومبتات الأصلي.

الاستخدام:
  python3 scripts/build-prompt-library.py path/to/source-index.html

ما يفعله:
  - يضيف جسر js/hub-prompt-library-bridge.js قبل أي سكربت (المساعد وقاعدة البيانات عبر خادم نايوش هوب)
  - يضيف تنسيقات وضع التضمين داخل صفحة محرك البحث (?embed=1)
  - يستبدل النصوص الخاصة بـ Claude بنصوص تناسب نايوش هوب
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1]).read_text(encoding="utf-8")

BRIDGE = '<script src="js/hub-prompt-library-bridge.js?v=1"></script>\n'
EMBED_CSS = """<style>
/* داخل صفحة محرك البحث الشامل */
:root.pl-embed .marq,:root.pl-embed header.top,:root.pl-embed .float,:root.pl-embed .toast{display:none!important}
:root.pl-embed body{min-height:0}
:root.pl-embed .dock{position:static;top:auto}
</style>
"""

REPLACE = [
    ("<head>\n", "<head>\n" + BRIDGE),
    ("</head>", EMBED_CSS + "</head>"),
    ("المساعد يعمل عند فتح الصفحة داخل Claude. إذا ما اشتغل، انسخ البرومبت واستخدمه في Claude أو ChatGPT.",
     "المساعد يعمل بعد تسجيل الدخول في نايوش هوب. إذا ما اشتغل، انسخ البرومبت واستخدمه في Claude أو ChatGPT."),
    ("يتم التعرف على المالك تلقائيًا عند فتح الصفحة داخل Claude.",
     "يتم التعرف على السوبر أدمن تلقائيًا من تسجيل الدخول في نايوش هوب."),
    ("المساعد غير متاح هنا، انسخ البرومبت واستخدمه في Claude",
     "المساعد غير متاح الآن، سجّل الدخول أو انسخ البرومبت واستخدمه في Claude"),
    ("داخل Claude قد يعرض التبويب أيقونته الخاصة. أيقونة المتصفح تظهر عندما تسمح بها نافذة العرض.",
     "أيقونة المتصفح تظهر عند فتح الصفحة مباشرة."),
    ("يُحفظ في هذا المتصفح فقط (الحفظ المشترك يعمل عند فتح الصفحة داخل Claude).",
     "يُحفظ في هذا المتصفح فقط (الحفظ المشترك يعمل بعد تسجيل الدخول كسوبر أدمن)."),
    ("رفع الفيديو يعمل عند فتح الصفحة داخل Claude",
     "رفع الفيديو غير متاح هنا، استخدم رابط فيديو"),
    ("مراقبة المنشورات تعمل لما تفتح الصفحة من حسابك (صاحب الصفحة) داخل Claude.",
     "مراقبة المنشورات تعمل بعد تسجيل الدخول بحساب السوبر أدمن في نايوش هوب."),
    ("سجّل الدخول بحسابك المدعو للصفحة عشان تُحفظ وتظهر على كل أجهزتك.",
     "سجّل الدخول في نايوش هوب عشان تُحفظ وتظهر على كل أجهزتك."),
    ("e&&e.code==='not_granted'?'ما تم السماح للمساعد بالعمل. اسمح له من نافذة الإذن وجرّب مرة ثانية.'",
     "e&&e.hubMessage?e.hubMessage:e&&e.code==='not_granted'?'ما تم السماح للمساعد بالعمل. اسمح له من نافذة الإذن وجرّب مرة ثانية.'"),
]

out = src
for old, new in REPLACE:
    n = out.count(old)
    if n != 1:
        sys.exit(f"build-prompt-library: expected 1 match, found {n}: {old[:60]!r}")
    out = out.replace(old, new)

(ROOT / "prompt-library.html").write_text(out, encoding="utf-8")
print("wrote prompt-library.html", len(out.encode("utf-8")), "bytes")
