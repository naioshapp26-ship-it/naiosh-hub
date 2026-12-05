/**
 * دليل نايوش هوب الصوتي — نصوص محوكمة متعددة اللغات واللهجات
 * ar-fusha · لهجات عربية · en · ur
 */
(() => {
  'use strict';

  const wrap = (parts) => parts.filter(Boolean).join(' ');

  /** سكربتات الصفحة حسب المفتاح اللغوي */
  const PAGE = {
    home: {
      'ar-fusha': wrap([
        'مرحبًا بكم في نايوش هوب ثلاثمائة وستون، غرفة العمليات المركزية لإمبراطورية نايوش الدولية.',
        'هذه الصفحة الرئيسية تعرض هوية المنصة، والطبقات التشغيلية، ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو يمكنكم: استئجار نظام، بدء الرحلة، استكشاف المنصات، حجز جولة أو حاضنة أو منصة أو مكتب، والاطلاع على السياسات.',
        'القائمة الجانبية تفتح فرعي وحاضنتي ومنصتي ومكتبي وأنظمتي مباشرة.',
        'غرفة العمليات تفتح بعد تسجيل الدخول لمتابعة المؤشرات والسيادة التشغيلية.',
      ]),
      'ar-eg': wrap([
        'أهلاً بيكم في نايوش هوب تلاتمية وستين، غرفة العمليات المركزية لإمبراطورية نايوش.',
        'الصفحة دي بتعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو تقدروا تستأجروا نظام، تبدأوا الرحلة، تستكشفوا المنصات، وتحجزوا جولة أو حاضنة أو منصة أو مكتب.',
        'القائمة الجانبية بتفتح فرعي وحاضنتي ومنصتي ومكتبي وأنظمتي على طول.',
        'غرفة العمليات بتتفتح بعد تسجيل الدخول عشان تتابعوا المؤشرات.',
      ]),
      'ar-sa': wrap([
        'حياكم الله في نايوش هوب ثلاثمائة وستين، غرفة العمليات المركزية لإمبراطورية نايوش.',
        'الصفحة الرئيسية تعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو تقدرون تستأجرون نظام، تبدؤون الرحلة، تستكشفون المنصات، وتحجزون جولة أو حاضنة أو منصة أو مكتب.',
        'القائمة الجانبية تفتح فرعي وحاضنتي ومنصتي ومكتبي وأنظمتي مباشرة.',
        'غرفة العمليات تفتح بعد تسجيل الدخول لمتابعة المؤشرات.',
      ]),
      'ar-ae': wrap([
        'أهلًا وسهلًا في نايوش هوب ثلاثمائة وستين، غرفة العمليات المركزية لإمبراطورية نايوش.',
        'الصفحة الرئيسية تعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو تقدرون تستأجرون نظام وتبدأون الرحلة وتستكشفون المنصات وتحجزون جولة أو حاضنة أو منصة أو مكتب.',
        'القائمة الجانبية تفتح فرعي وحاضنتي ومنصتي ومكتبي وأنظمتي مباشرة.',
      ]),
      'ar-iq': wrap([
        'أهلاً بيكم بينايوش هوب ثلاثمية وستين، غرفة العمليات المركزية لإمبراطورية نايوش.',
        'الصفحة الرئيسية تعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو تكدرون تستأجرون نظام وتبدون الرحلة وتستكشفون المنصات وتحجزون جولة أو حاضنة أو منصة أو مكتب.',
      ]),
      'ar-ma': wrap([
        'مرحبا بكم في نايوش هوب ثلاثمائة وستين، غرفة العمليات المركزية ديال إمبراطورية نايوش.',
        'الصفحة الرئيسية كتعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو تقدروا تستأجروا نظام وتبداو الرحلة وتستكشفوا المنصات وتحجزوا جولة أو حاضنة أو منصة أو مكتب.',
      ]),
      'ar-sy': wrap([
        'أهلا وسهلا في نايوش هوب ثلاثمية وستين، غرفة العمليات المركزية لإمبراطورية نايوش.',
        'الصفحة الرئيسية بتعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو فيكن تستأجروا نظام وتبلّشوا الرحلة وتستكشفوا المنصات وتحجزوا جولة أو حاضنة أو منصة أو مكتب.',
      ]),
      'ar-jo': wrap([
        'أهلًا وسهلًا في نايوش هوب ثلاثمية وستين، غرفة العمليات المركزية لإمبراطورية نايوش.',
        'الصفحة الرئيسية بتعرض هوية المنصة والطبقات التشغيلية ومسارات الفروع والحاضنات والمنصات والأنظمة.',
        'من الهيرو بتقدروا تستأجروا نظام وتبدؤوا الرحلة وتستكشفوا المنصات وتحجزوا جولة أو حاضنة أو منصة أو مكتب.',
      ]),
      en: wrap([
        'Welcome to Naiosh Hub 360, the central operations room of the Naiosh International Empire.',
        'This home page presents the platform identity, operating layers, and journeys across branches, incubators, platforms, and systems.',
        'From the hero you can rent a system, start now, explore platforms, book a tour, incubator, platform, or office, and review policies.',
        'The side menu opens My Branch, My Incubator, My Platform, My Office, and My Systems instantly.',
        'The Operations Room opens after login to monitor live sovereignty metrics.',
      ]),
      ur: wrap([
        'نایوش ہب تین سو ساٹھ میں خوش آمدید، نایوش انٹرنیشنل ایمپائر کا مرکزی آپریشنز روم۔',
        'یہ ہوم پیج پلیٹ فارم کی شناخت، آپریٹنگ تہوں، اور برانچز، انکیوبیٹرز، پلیٹ فارمز اور سسٹمز کے راستے دکھاتا ہے۔',
        'ہیرو سے آپ سسٹم کرائے پر لے سکتے ہیں، سفر شروع کر سکتے ہیں، پلیٹ فارمز دیکھ سکتے ہیں، اور دورہ، انکیوبیٹر، پلیٹ فارم یا آفس بک کر سکتے ہیں۔',
        'سائیڈ مینو فوری طور پر میری برانچ، میرا انکیوبیٹر، میرا پلیٹ فارم، میرا آفس اور میرے سسٹمز کھولتا ہے۔',
        'لاگ اِن کے بعد آپریشنز روم لائیو میٹرکس کے لیے کھلتا ہے۔',
      ]),
    },
    login: {
      'ar-fusha': 'هذه صفحة تسجيل الدخول إلى نايوش هوب. أدخلوا البريد الإلكتروني وكلمة المرور للوصول إلى غرفة العمليات أو منصتكم بعد الموافقة.',
      'ar-eg': 'دي صفحة تسجيل الدخول لنايوش هوب. اكتبوا الإيميل وكلمة المرور عشان تدخلوا غرفة العمليات أو منصتكم بعد الموافقة.',
      'ar-sa': 'هذي صفحة تسجيل الدخول لنايوش هوب. أدخلوا الإيميل وكلمة المرور للوصول لغرفة العمليات أو منصتكم بعد الموافقة.',
      en: 'This is the Naiosh Hub login page. Enter your email and password to reach the Operations Room or your platform after approval.',
      ur: 'یہ نایوش ہب لاگ اِن صفحہ ہے۔ آپریشنز روم یا منظوری کے بعد اپنے پلیٹ فارم تک پہنچنے کے لیے ای میل اور پاس ورڈ درج کریں۔',
    },
    dashboard: {
      'ar-fusha': 'غرفة العمليات هي لوحة السيادة اللحظية. تنقلوا بين الطبقات والمنصات والمؤشرات، واستخدموا إعادة الحساب بعد أي تغيير.',
      'ar-eg': 'غرفة العمليات هي لوحة السيادة اللحظية. تنقلوا بين الطبقات والمنصات والمؤشرات، وحدّثوا البيانات بعد أي تغيير.',
      en: 'The Operations Room is the live sovereignty dashboard. Move between layers, platforms, and metrics, and refresh after any change.',
      ur: 'آپریشنز روم لائیو ساورنٹی ڈیش بورڈ ہے۔ تہوں، پلیٹ فارمز اور میٹرکس کے درمیان جائیں اور تبدیلی کے بعد ریفریش کریں۔',
    },
    register: {
      'ar-fusha': 'صفحة سجل معنا لصاحب المنصة. عبّئوا الاسم والجوال والإيميل وكلمة المرور، ثم الدولة والفرع والحاضنة والمنصة والنظام والدومين الفرعي. الطلب يذهب لموافقة السوبر أدمن فقط.',
      'ar-eg': 'صفحة سجل معنا لصاحب المنصة. املوا الاسم والجوال والإيميل وكلمة المرور، وبعدين الدولة والفرع والحاضنة والمنصة والنظام والدومين. الطلب بيروح لموافقة السوبر أدمن بس.',
      en: 'Register With Us is for the platform owner. Fill name, phone, email, password, then country, branch, incubator, platform, system, and subdomain. Only Super Admin approval is required next.',
      ur: 'رجسٹر ودھ اَس پلیٹ فارم اونر کے لیے ہے۔ نام، فون، ای میل، پاس ورڈ، پھر کنٹری، برانچ، انکیوبیٹر، پلیٹ فارم، سسٹم اور سب ڈومین بھریں۔ اگلا قدم صرف سپر ایڈمن کی منظوری ہے۔',
    },
    'my-platform': {
      'ar-fusha': 'صفحة منصتي تعرض حالة طلب سجل معنا. أدخلوا إيميل التسجيل واضغطوا عرض طلبي لرؤية الحالة والدومين والنظام. عند التفعيل اضغطوا فتح النظام أو الدومين لتشغيل النظام الممنوح.',
      'ar-eg': 'صفحة منصتي بتعرض حالة طلب سجل معنا. اكتبوا إيميل التسجيل واضغطوا عرض طلبي عشان تشوفوا الحالة والدومين والنظام. لو مفعّل اضغطوا فتح النظام أو الدومين.',
      en: 'My Platform shows your Register With Us request. Enter your signup email and click Show My Request to see status, domain, and system. When active, open the system or click the domain.',
      ur: 'میرا پلیٹ فارم رجسٹر ودھ اَس کی صورتحال دکھاتا ہے۔ سائن اپ ای میل لکھ کر شو مائی ریکوئسٹ دبائیں تاکہ اسٹیٹس، ڈومین اور سسٹم نظر آئے۔ ایکٹو ہونے پر سسٹم کھولیں یا ڈومین دبائیں۔',
    },
    platforms: {
      'ar-fusha': 'صفحة المنصات السيادية. ثمانية عشر منصة تشغّل نايوش هوب، من الدماغ المركزي إلى السلطة العليا. استخدموا التبويبات للتنقل بين المجموعات.',
      en: 'Sovereign platforms page. Eighteen platforms power Naiosh Hub, from the central brain to supreme authority. Use the tabs to move between groups.',
      ur: 'ساورن پلیٹ فارمز صفحہ۔ اٹھارہ پلیٹ فارمز نایوش ہب چلاتے ہیں، مرکزی برین سے اعلیٰ اتھارٹی تک۔ گروپس کے لیے ٹیبز استعمال کریں۔',
    },
    branches: {
      'ar-fusha': 'صفحة الفروع تعرض شبكة نايوش حول العالم. ابحثوا بالدولة أو صفّوا حسب النوع: مكاتب خاصة، حاضنة أعمال، أو مسرعة أعمال.',
      en: 'Branches page shows the global Naiosh network. Search by country or filter by type: private offices, business incubator, or accelerator.',
      ur: 'برانچز صفحہ عالمی نایوش نیٹ ورک دکھاتا ہے۔ ملک سے تلاش کریں یا قسم سے فلٹر کریں: پرائیویٹ آفسز، بزنس انکیوبیٹر، یا ایکسیلریٹر۔',
    },
    incubators: {
      'ar-fusha': 'صفحة الحاضنات: مئة حاضنة قطاعية مرتبة حسب الأقسام. استخدموا التبويبات والبحث للوصول للحاضنة المناسبة.',
      en: 'Incubators page: one hundred sector incubators organized by sections. Use tabs and search to find the right incubator.',
      ur: 'انکیوبیٹرز صفحہ: سو سیکٹر انکیوبیٹرز سیکشنز میں۔ صحیح انکیوبیٹر کے لیے ٹیبز اور سرچ استعمال کریں۔',
    },
    apps: {
      'ar-fusha': 'سجل الأنظمة الموحّد في هوب. افتحوا أي نظام نايوش مرتبط: إي آر بي، نايس، لو، فيت، الأكاديمية، وغيرها بعد الاشتراك أو المنح.',
      en: 'Unified systems registry in Hub. Open any linked Naiosh system: ERP, NAIS, Law, Fit, Academy, and more after subscription or grant.',
      ur: 'ہب میں متحد سسٹمز رجسٹری۔ سبسکرپشن یا گرانٹ کے بعد کوئی بھی لنکڈ نایوش سسٹم کھولیں: ای آر پی، نائس، لا، فٹ، اکیڈمی وغیرہ۔',
    },
    store: {
      'ar-fusha': 'متجر المبيعات: اشتروا الآن لتفعيل الصلاحية ثم ادخلوا موقعكم الجاهز. الأسعار بالدولار.',
      en: 'Sales store: buy now to activate access, then enter your ready site. Prices are in US dollars.',
      ur: 'سیلز اسٹور: ابھی خریدیں تاکہ رسائی فعال ہو، پھر اپنا ریڈی سائٹ کھولیں۔ قیمتیں امریکی ڈالر میں ہیں۔',
    },
    products: {
      'ar-fusha': 'متجر المنتجات يعرض التصنيفات وشبكة البطاقات. اضغطوا ادخل الموقع أو اشتري للتفعيل عبر المتجر.',
      en: 'Products marketplace shows categories and card grids. Press enter site or buy to activate via the store.',
      ur: 'پروڈکٹس مارکیٹ پلیس کیٹیگریز اور کارڈز دکھاتا ہے۔ اسٹور کے ذریعے ایکٹیویٹ کرنے کے لیے انٹر سائٹ یا بائی دبائیں۔',
    },
    ads: {
      'ar-fusha': 'استوديو الإعلانات: اختاروا المستوى التشغيلي، أضيفوا العنوان والسعر، ثم انشروا للواجهة أو المكاتب والمنصات والحاضنات والفروع.',
      en: 'Ads studio: choose the operating level, add title and price, then publish to the homepage or offices, platforms, incubators, and branches.',
      ur: 'ایڈز اسٹوڈیو: آپریٹنگ لیول چنیں، عنوان اور قیمت لکھیں، پھر ہوم یا آفسز، پلیٹ فارمز، انکیوبیٹرز اور برانچز پر شائع کریں۔',
    },
    events: {
      'ar-fusha': 'استوديو الفعاليات لإدارة الفعاليات والبث والورش وربطها بالمنصات والمتجر.',
      en: 'Events studio for managing events, streams, and workshops linked to platforms and the store.',
      ur: 'ایونٹس اسٹوڈیو پلیٹ فارمز اور اسٹور سے منسلک ایونٹس، اسٹریمز اور ورکشاپس کے لیے۔',
    },
    courses: {
      'ar-fusha': 'صفحة الدورات لأكاديمية نايوش. راجعوا المستوى والمدة ثم سجّلوا عبر المتجر وافتحوا الأكاديمية.',
      en: 'Courses page for Naiosh Academy. Review level and duration, then register via the store and open the Academy.',
      ur: 'نایوش اکیڈمی کے کورسز صفحہ۔ لیول اور مدت دیکھیں، پھر اسٹور سے رجسٹر کر کے اکیڈمی کھولیں۔',
    },
    diplomas: {
      'ar-fusha': 'صفحة الدبلومات المعتمدة بمشاريع تخرج تطبيقية داخل منظومة هوب.',
      en: 'Diplomas page for accredited paths with applied graduation projects inside Hub.',
      ur: 'ڈپلومہ صفحہ ہب کے اندر اپلائیڈ گریجویشن پروجیکٹس والے تسلیم شدہ راستوں کے لیے۔',
    },
    'side-projects': {
      'ar-fusha': 'محرك الفرص والمشاريع الجانبية. أدخلوا بياناتكم، احصلوا على فرص محتملة مع المخاطر، ثم اختبروا على نطاق صغير واربطوا التشغيل بأنظمة هوب.',
      en: 'Side projects and opportunity engine. Enter your profile, get potential opportunities with risks, test small, then connect operations to Hub systems.',
      ur: 'سائیڈ پروجیکٹس اور موقع انجن۔ پروفائل درج کریں، خطرات سمیت ممکنہ مواقع حاصل کریں، چھوٹے پیمانے پر آزمائیں، پھر ہب سسٹمز سے جوڑیں۔',
    },
    'global-os': {
      'ar-fusha': 'نظام التشغيل العالمي لنايوش: المعمارية، سجل الأنظمة، التكامل، وبوابة الذكاء الاصطناعي. راجعوا الطبقات قبل أي تطوير جديد.',
      en: 'Naiosh Global Operating System: architecture, systems registry, integration, and AI gateway. Review layers before any new development.',
      ur: 'نایوش گلوبل آپریٹنگ سسٹم: آرکیٹیکچر، سسٹمز رجسٹری، انٹیگریشن اور اے آئی گیٹ وے۔ نئی ڈیولپمنٹ سے پہلے تہیں دیکھیں۔',
    },
    'system-ops': {
      'ar-fusha': 'تشغيل الأنظمة في هوب: الدومين، الأدوار، والبنود التشغيلية. منح الدومين لصاحب المنصة يتم عبر سجل معنا وموافقة السوبر أدمن.',
      en: 'System operations in Hub: domain, roles, and operating items. Domain grants for platform owners go through Register With Us and Super Admin approval.',
      ur: 'ہب میں سسٹم آپریشنز: ڈومین، رولز اور آپریٹنگ آئٹمز۔ پلیٹ فارم اونرز کے ڈومین گرانٹس رجسٹر ودھ اَس اور سپر ایڈمن منظوری سے ہوتے ہیں۔',
    },
    'rent-admin': {
      'ar-fusha': 'صفحة موافقة السوبر أدمن على طلبات سجل معنا واستئجار الأنظمة. اعتمدوا لمنح الدومين والنظام، أو فعّلوا دخول العميل بعد الاعتماد.',
      en: 'Super Admin approval page for Register With Us and system rentals. Approve to grant domain and system, or activate client login after approval.',
      ur: 'رجسٹر ودھ اَس اور سسٹم رینٹلز کے لیے سپر ایڈمن منظوری صفحہ۔ ڈومین اور سسٹم دینے کے لیے منظور کریں، یا بعد میں کلائنٹ لاگ اِن فعال کریں۔',
    },
    office: {
      'ar-fusha': 'المكتب الإلكتروني للمستأجر: اختصارات لفرعي وحاضنتي ومنصتي وأنظمتي وتشغيل الأنظمة والدعم.',
      en: 'Tenant electronic office: shortcuts to My Branch, My Incubator, My Platform, My Systems, system ops, and support.',
      ur: 'ٹیننٹ الیکٹرانک آفس: میری برانچ، میرا انکیوبیٹر، میرا پلیٹ فارم، میرے سسٹمز، سسٹم آپس اور سپورٹ کے شارٹ کٹس۔',
    },
    'my-systems': {
      'ar-fusha': 'أنظمتي تعرض الأنظمة المستأجرة والدومينات وفتح الدخول الموحّد.',
      en: 'My Systems lists rented systems, domains, and SSO launch.',
      ur: 'میرے سسٹمز کرائے کے سسٹمز، ڈومینز اور ایس ایس او لانچ دکھاتے ہیں۔',
    },
    support: {
      'ar-fusha': 'مركز الدعم لطلبات الصيانة والاستفسارات التشغيلية داخل نايوش هوب.',
      en: 'Support center for maintenance requests and operational inquiries inside Naiosh Hub.',
      ur: 'نایوش ہب کے اندر مینٹیننس درخواستوں اور آپریشنل سوالات کے لیے سپورٹ سینٹر۔',
    },
    policies: {
      'ar-fusha': 'سياسات وإجراءات نايوش: الحوكمة والالتزام داخل المنصة والأنظمة التابعة.',
      en: 'Naiosh policies and procedures: governance and compliance across the platform and affiliated systems.',
      ur: 'نایوش پالیسیز اور طریقہ کار: پلیٹ فارم اور منسلک سسٹمز میں گورننس اور کمپلائنس۔',
    },
    membership: {
      'ar-fusha': 'صفحة العضوية والرصيد بالنقاط. تابعوا الرصيد المجاني والمدفوع واشحنوا عند الحاجة.',
      en: 'Membership and points balance page. Track free and paid points and top up when needed.',
      ur: 'ممبرشپ اور پوائنٹس بیلنس صفحہ۔ مفت اور ادا شدہ پوائنٹس دیکھیں اور ضرورت پر ٹاپ اَپ کریں۔',
    },
    cart: {
      'ar-fusha': 'السلة تجمع المنتجات قبل إتمام الشراء بالدولار داخل متجر هوب.',
      en: 'The cart collects products before checkout in US dollars inside the Hub store.',
      ur: 'کارٹ ہب اسٹور میں ڈالر میں چیک آؤٹ سے پہلے پروڈکٹس جمع کرتا ہے۔',
    },
    operating: {
      'ar-fusha': 'آلية التشغيل تشرح نموذج التشغيل المحوكم لنايوش هوب عبر الطبقات والمسارات.',
      en: 'Operating model explains the governed Naiosh Hub operating approach across layers and paths.',
      ur: 'آپریٹنگ ماڈل تہوں اور راستوں پر محکوم نایوش ہب آپریٹنگ طریقہ بتاتا ہے۔',
    },
  };

  const SYSTEMS = {
    ERP: {
      'ar-fusha': 'نظام نايوش إي آر بي: الدماغ التشغيلي للمؤسسات. يربط المالية والمخزون والموارد البشرية والعمليات داخل هوية نايوش الموحّدة.',
      'ar-eg': 'نظام نايوش إي آر بي: الدماغ التشغيلي للمؤسسات. بيربط المالية والمخزون والموارد البشرية والعمليات جوه هوية نايوش الموحّدة.',
      en: 'Naiosh ERP: the institutional operating brain. It connects finance, inventory, HR, and operations under unified Naiosh identity.',
      ur: 'نایوش ای آر پی: اداروں کا آپریٹنگ برین۔ فنانس، انوینٹری، ایچ آر اور آپریشنز کو متحد نایوش شناخت کے تحت جوڑتا ہے۔',
    },
    NAIS: {
      'ar-fusha': 'نظام نايس: ذكاء التشغيل والقياس. يساعدك على متابعة المؤشرات واتخاذ القرار التشغيلي داخل هوب.',
      en: 'NAIS: operational intelligence and measurement. It helps you track indicators and make operating decisions inside Hub.',
      ur: 'نائس: آپریشنل انٹیلیجنس اور پیمائش۔ ہب کے اندر اشاروں کو ٹریک کر کے فیصلے کرنے میں مدد دیتا ہے۔',
    },
    LAW: {
      'ar-fusha': 'نايوش لو: النظام القانوني المحوكم للعقود والالتزام والإجراءات داخل منظومة نايوش.',
      en: 'Naiosh Law: the governed legal system for contracts, compliance, and procedures inside Naiosh.',
      ur: 'نایوش لا: نایوش کے اندر معاہدوں، کمپلائنس اور طریقہ کار کا محکوم قانونی نظام۔',
    },
    FIT: {
      'ar-fusha': 'نايوش فيت: نظام اللياقة والصحة التشغيلية المرتبط بهوية نايوش.',
      en: 'Naiosh Fit: fitness and health operations system linked to Naiosh identity.',
      ur: 'نایوش فٹ: نایوش شناخت سے منسلک فٹنس اور ہیلتھ آپریشنز سسٹم۔',
    },
    ACADEMY: {
      'ar-fusha': 'أكاديمية نايوش: التعلم والدورات والدبلومات داخل المنظومة التعليمية.',
      en: 'Naiosh Academy: learning, courses, and diplomas inside the education ecosystem.',
      ur: 'نایوش اکیڈمی: تعلیمی ماحولیاتی نظام کے اندر لرننگ، کورسز اور ڈپلومہ۔',
    },
    SMARTX: {
      'ar-fusha': 'سمارتكس: منصة الوسائط والبث المرتبطة بنايوش.',
      en: 'SmartX: media and streaming platform linked to Naiosh.',
      ur: 'سمارٹ ایکس: نایوش سے منسلک میڈیا اور اسٹریمنگ پلیٹ فارم۔',
    },
    EDUSMARTX: {
      'ar-fusha': 'إيديو سمارتكس: التعليم والوسائط الذكية ضمن عائلة نايوش.',
      en: 'EduSmartX: smart education and media within the Naiosh family.',
      ur: 'ایڈو سمارٹ ایکس: نایوش خاندان کے اندر سمارٹ تعلیم اور میڈیا۔',
    },
    EDUNAIOSH: {
      'ar-fusha': 'نايوش للمناهج والدورات: محتوى تعليمي جاهز ضمن هوب.',
      en: 'EduNaiosh curricula and courses: ready educational content within Hub.',
      ur: 'ایڈو نایوش نصاب اور کورسز: ہب کے اندر تیار تعلیمی مواد۔',
    },
    LMS: {
      'ar-fusha': 'نظام التعلم إل إم إس لإدارة المسارات التعليمية والتقدّم.',
      en: 'LMS learning system for managing learning paths and progress.',
      ur: 'ایل ایم ایس لرننگ سسٹم لرننگ پاتھس اور پیش رفت کے انتظام کے لیے۔',
    },
    CRM: {
      'ar-fusha': 'نظام إدارة علاقات العملاء سي آر إم لعملاء المستأجر داخل هوب.',
      en: 'CRM customer relationship system for the tenant’s clients inside Hub.',
      ur: 'سی آر ایم کسٹمر ریلیشن شپ سسٹم ہب کے اندر ٹیننٹ کے کلائنٹس کے لیے۔',
    },
  };

  const INTRO = {
    'ar-fusha': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-eg': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-sa': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-ae': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-iq': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-ma': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-sy': 'الدليل الصوتي المحوكم لنايوش هوب.',
    'ar-jo': 'الدليل الصوتي المحوكم لنايوش هوب.',
    en: 'Governed audio guide for Naiosh Hub.',
    ur: 'نایوش ہب کے لیے محکوم آڈیو گائیڈ۔',
  };

  const FALLBACK = {
    'ar-fusha': (title) =>
      `أنتم الآن في صفحة ${title} ضمن نايوش هوب. استخدموا القائمة والأزرار الظاهرة للتنقّل، ودليل الصفحة لفهم الإجراءات.`,
    'ar-eg': (title) =>
      `أنتوا دلوقتي في صفحة ${title} جوه نايوش هوب. استخدموا القائمة والأزرار الظاهرة، ودليل الصفحة عشان تفهموا الإجراءات.`,
    en: (title) =>
      `You are now on the ${title} page inside Naiosh Hub. Use the visible menu and buttons to navigate, and the page guide to understand actions.`,
    ur: (title) =>
      `آپ اب نایوش ہب کے ${title} صفحے پر ہیں۔ نیویگیشن کے لیے نظر آنے والا مینو اور بٹن استعمال کریں، اور اعمال سمجھنے کے لیے پیج گائیڈ دیکھیں۔`,
  };

  const pick = (bag, lang) => {
    if (!bag) return '';
    if (bag[lang]) return bag[lang];
    if (String(lang).startsWith('ar-') && bag['ar-fusha']) return bag['ar-fusha'];
    if (bag.en) return bag.en;
    return Object.values(bag)[0] || '';
  };

  const pageKeyFromPath = () => {
    const path = (window.location.pathname || '').replace(/\\/g, '/').toLowerCase();
    const file = path.split('/').pop() || 'index.html';
    const base = file.replace(/\.html?$/, '') || 'index';
    if (!base || base === 'index' || path.endsWith('/')) return 'home';
    if (path.includes('/systems/')) return `system:${base.toUpperCase()}`;
    return base;
  };

  const resolveScript = (lang = 'ar-fusha') => {
    const key = pageKeyFromPath();
    const intro = pick(INTRO, lang);
    if (key.startsWith('system:')) {
      const code = key.slice(7);
      const body = pick(SYSTEMS[code], lang) || pick(FALLBACK, lang)(code);
      return wrap([intro, body]);
    }
    const bag = PAGE[key];
    if (bag) return wrap([intro, pick(bag, lang)]);
    const title = (document.title || key).split('|')[0].split('—')[0].trim() || key;
    return wrap([intro, (FALLBACK[lang] || FALLBACK['ar-fusha'] || FALLBACK.en)(title)]);
  };

  const extractLivePageText = () => {
    const bits = [];
    const h1 = document.querySelector('h1');
    if (h1) bits.push(h1.textContent.trim());
    document.querySelectorAll('main p, .hub-feature-hero p, .hero-content > p').forEach((p, i) => {
      if (i > 2) return;
      const t = (p.textContent || '').replace(/\s+/g, ' ').trim();
      if (t && t.length > 20 && t.length < 280) bits.push(t);
    });
    return bits.join(' ');
  };

  window.HubAudioGuideScripts = {
    PAGE,
    SYSTEMS,
    INTRO,
    pageKeyFromPath,
    resolveScript,
    extractLivePageText,
    pick,
  };
})();
