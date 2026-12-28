"""Usage: python3 scripts/codes-registry.py scripts/reference-ids.json js/hub-codes-data.js
Builds js/hub-codes-data.js: the fixed reference-number registry (posha style).
PG pages by hundreds · IC icons/buttons · SC home sections · FM forms · RL roles · CP shared components.
Numbers never change once given; new items get the next free number in their group."""
import json, sys
src = json.load(open(sys.argv[1]))
GROUPS = [  # hundreds block, group name
  (100, 'الرئيسية والصفحات العامة'), (200, 'الحساب والدخول'), (300, 'الحجز والشراء والباقات'),
  (400, 'الإدارة وغرفة العمليات'), (500, 'مساحاتي الشخصية'), (600, 'مركز المعلومات والسياسات والدعم'),
  (700, 'البحث'), (800, 'الأكاديمية'), (900, 'صفحات التسويق (الأنظمة والقطاعات)')]
blk = {g: b for b, g in GROUPS}
seq = {}
pg = []
for p in src['pages']:
    b = blk[p['group']]; seq[b] = seq.get(b, 0) + 1
    pg.append({'c': 'PG-%d' % (b + seq[b]), 't': p['name'], 'g': p['group'], 'f': p['file'], 'old': p['id']})
for i, s in enumerate(src['systems'], 1):  # system launch pages: 951+
    pg.append({'c': 'PG-%d' % (950 + i), 't': 'تشغيل نظام ' + s['name'], 'g': 'صفحات تشغيل الأنظمة', 'f': s['file'], 'old': s['id']})

ic = []
def add_ic(t, w, sel, old=''):
    ic.append({'c': 'IC-%02d' % (len(ic) + 1), 't': t, 'w': w, 's': sel, 'old': old})
# 01–15 header icons and buttons (every page)
add_ic('زر «تحديث النظام»: يدور ويحمّل آخر نسخة', 'الترويسة', '[data-hub-refresh]', 'N-15')
add_ic('أيقونة «إعدادات الصفحة الرئيسية» (السوبر أدمن)', 'الترويسة', '[data-hub-home-settings]', 'N-16')
add_ic('زر الوضع الليلي/النهاري', 'الترويسة', '.hub-theme-toggle')
add_ic('زر «نزّل التطبيق»', 'الترويسة', '.hub-pwa-install-btn')
add_ic('أيقونة الإشعارات', 'الترويسة', '.hub-notify-btn')
add_ic('أيقونة السلة', 'الترويسة', '.hub-cart-btn, a[href="cart.html"].hub-hicon-cart')
add_ic('زر تسجيل الدخول / حسابي', 'الترويسة', 'header.top-nav .auth-actions > a.auth-btn')
add_ic('زر القائمة في الجوال', 'الترويسة', '.mobile-nav-toggle, #mobile-toggle')
add_ic('زر «ملكية نايوش»', 'الترويسة', '[data-hub-hbtn="ownership"]')
add_ic('زر «مركز معلومات نايوش هوب»', 'الترويسة', '[data-hub-hbtn="info"]')
add_ic('زر «المدونة»', 'الترويسة', '[data-hub-hbtn="blog"]')
add_ic('زر «العضوية»', 'الترويسة', '[data-hub-hbtn="membership"]')
add_ic('الشعار (يرجع للرئيسية)', 'الترويسة', 'header.top-nav a.brand')
# hero
add_ic('أيقونة «إعدادات الهيرو والصفحة الرئيسية» (السوبر أدمن)', 'الهيرو', '[data-hub-hero-settings]')
add_ic('بحث جوجل في الهيرو', 'الهيرو', '#hero-google-panel')
for l in src['sidebar']:
    tgt = l['target'].split('?')[0]
    add_ic('أيقونة «%s» في القائمة الجانبية للهيرو' % l['name'], 'القائمة الجانبية للهيرو', '.hero-sidebar a[href^="%s"]' % tgt, l['id'])
for f in src['floating']:
    sel = '#to-top' if f['id'] == 'F-05' else 'nav.floating-actions a[href="%s"]' % f['target']
    add_ic('زر «%s» العائم' % f['name'], 'الأزرار العائمة', sel, f['id'])
add_ic('زر المساعد الذكي العائم', 'كل الصفحات', '.hub-ai-fab', 'C-06')
add_ic('زر الرجوع العام', 'كل الصفحات', '#hub-back-button', 'C-11')
# dashboard (super admin)
add_ic('أيقونة «الرقم المرجعي»: إظهار أو إخفاء أرقام المكونات (لوحة السوبر أدمن)', 'لوحة السوبر أدمن', '[data-hra="toggle"]')
add_ic('زر «اختيار وإخفاء» لمحتويات لوحة التحكم (السوبر أدمن)', 'لوحة السوبر أدمن', '.dh-host [data-hra="pick"]')
add_ic('زر «إخفاء الكل / إظهار الكل» لمحتويات لوحة التحكم', 'لوحة السوبر أدمن', '.dh-host [data-hra="all"]')
add_ic('رابط «سجل الأرقام المرجعية»', 'لوحة السوبر أدمن', '[data-hra="registry"]')
add_ic('زر «إعادة حساب»', 'لوحة التحكم', '#btn-recalc')
add_ic('زر «تصفير البيانات»', 'لوحة التحكم', '#btn-reset')
add_ic('زر «خروج»', 'لوحة التحكم', '#logout-btn')

sc = []
for h in src['home_sections']:
    sc.append({'c': 'SC-%02d' % (len(sc) + 1), 't': h['name'], 'w': h['where'], 'old': h['id']})

fm = []
def add_fm(t, page, sel):
    fm.append({'c': 'FM-%02d' % (len(fm) + 1), 't': t, 'f': page, 's': sel})
add_fm('نموذج تسجيل الدخول', 'login.html', '#loginForm')
add_fm('نموذج إنشاء حساب', 'create-account.html', '#createAccountForm')
add_fm('نموذج «نسيت كلمة المرور»', 'forgot-password.html', '#forgotForm')
add_fm('نموذج تعيين كلمة مرور جديدة', 'forgot-password.html', '#resetForm')
add_fm('نموذج «سجل معنا»', 'register.html', 'form')
add_fm('نموذج التسجيل كمستقل', 'register-freelancer.html', 'form')
add_fm('نموذج طلب استشارة / عرض توضيحي', 'consultation.html', 'form')
add_fm('نموذج بيانات العميل في الدفع', 'checkout.html', '#co-customer-form')
add_fm('نموذج حجز منصة', 'book-platform.html', 'form')
add_fm('نموذج حجز حاضنة', 'book-incubator.html', 'form')
add_fm('نموذج حجز مكتب', 'book-office.html', 'form')
add_fm('نموذج الشكاوى', 'complaints.html', 'form')
add_fm('نموذج الدعم', 'support.html', 'form')
add_fm('نموذج الاقتراحات', 'suggestions.html', 'form')
add_fm('نموذج النشرة البريدية', 'index.html', '#newsletter-form')
add_fm('بحث جوجل في الهيرو', 'index.html', '#hero-google-panel')
add_fm('نموذج رفع منتج للمتجر', 'store.html', '#store-upload-form')
add_fm('بحث المنتجات', 'products.html', '#products-search-form')
add_fm('نموذج نشر بحث', 'publish-research.html', '#researchPublishForm')
add_fm('نموذج الدردشة الداخلية', 'chat.html', '#hub-chat-form')
add_fm('نموذج تهيئة حساب الإدارة', 'admin-bootstrap.html', '#bootForm')
add_fm('بحث الحاضنات', 'incubators.html', '#incubatorsSearchForm')
add_fm('نموذج إعدادات الصفحة الرئيسية', 'home-settings.html', '#hs-main')
add_fm('نموذج وسائل التواصل المعلنة', 'home-settings.html', '#hs-contact')

rl = [
  {'c': 'RL-01', 't': 'السوبر أدمن (القائد الأعلى)', 'r': 'supreme_leader, super_admin'},
  {'c': 'RL-02', 't': 'المهندسة الرئيسية', 'r': 'chief_engineer'},
  {'c': 'RL-03', 't': 'مدير / موظف إدارة', 'r': 'admin'},
  {'c': 'RL-04', 't': 'صاحب منصة', 'r': 'platform_owner'},
  {'c': 'RL-05', 't': 'العميل', 'r': 'customer, client'},
  {'c': 'RL-06', 't': 'الزائر', 'r': '—'},
]
cp = [{'c': 'CP-%02d' % (i + 1), 't': c['name'], 'files': c['files'], 'old': c['id'], 'removed': bool(c.get('removed'))} for i, c in enumerate(src['components'])]
out = {'pg': pg, 'ic': ic, 'sc': sc, 'fm': fm, 'rl': rl, 'cp': cp}
open(sys.argv[2], 'w').write('/* سجل الترقيم الثابت لنايوش هوب (مولّد من scripts/codes-registry.py). لا يتغير رقم أي مكون عند الإضافة أو الحذف. */\nwindow.HUB_CODES = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
print({k: len(v) for k, v in out.items()})
