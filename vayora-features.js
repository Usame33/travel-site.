/* VAYORA Smart Travel Center v2 — يعمل محلياً بدون خادم ولا مفاتيح API */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var LANGS = ['ar', 'en', 'tr', 'fr', 'ru', 'zh'];
  var LOC = { ar: 'ar-u-nu-latn-ca-gregory', en: 'en', tr: 'tr', fr: 'fr', ru: 'ru', zh: 'zh' };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ===== الترجمات: [ar, en, tr, fr, ru, zh] ===== */
  var T = {
    tools_h: ['مركز السفر الذكي', 'Smart Travel Center', 'Akıllı Seyahat Merkezi', 'Centre de voyage intelligent', 'Умный центр путешествий', '智能旅行中心'],
    tools_p: ['أدوات تساعدك على التخطيط والمقارنة وحفظ رحلاتك من مكان واحد.', 'Tools to plan, compare and save your trips in one place.', 'Seyahatlerinizi tek yerden planlayın, karşılaştırın ve kaydedin.', 'Des outils pour planifier, comparer et enregistrer vos voyages.', 'Инструменты для планирования, сравнения и сохранения поездок.', '在一处规划、比较并保存您的行程。'],
    fab: ['مساعد Vayora الذكي', 'Vayora Smart Assistant', 'Vayora Akıllı Asistan', 'Assistant intelligent Vayora', 'Умный помощник Vayora', 'Vayora 智能助手'],
    tab_a: ['المساعد', 'Assistant', 'Asistan', 'Assistant', 'Помощник', '助手'],
    tab_c: ['تقويم الأسعار', 'Fare calendar', 'Fiyat takvimi', 'Calendrier des prix', 'Календарь цен', '价格日历'],
    tab_m: ['الخريطة', 'Map', 'Harita', 'Carte', 'Карта', '地图'],
    a_dest: ['إلى أين تريد السفر؟', 'Where do you want to go?', 'Nereye gitmek istiyorsunuz?', 'Où voulez-vous aller ?', 'Куда вы хотите поехать?', '您想去哪里?'],
    a_dest_ph: ['مثال: دبي أو Paris', 'e.g. Dubai or Paris', 'örn. Dubai veya Paris', 'ex. Dubaï ou Paris', 'напр. Дубай или Париж', '例如:迪拜或巴黎'],
    a_from: ['من أين تنطلق؟ (اختياري)', 'Where are you starting from? (optional)', 'Nereden çıkıyorsunuz? (isteğe bağlı)', 'Départ de ? (facultatif)', 'Откуда вы вылетаете? (необязательно)', '出发地(可选)'],
    a_from_ph: ['مدينتك أو رمز المطار', 'Your city or airport code', 'Şehriniz veya havalimanı kodu', 'Votre ville ou code aéroport', 'Ваш город или код аэропорта', '您的城市或机场代码'],
    a_loc: ['📍 موقعي', '📍 My location', '📍 Konumum', '📍 Ma position', '📍 Моё место', '📍 我的位置'],
    a_plan: ['اقترح خطة سفر', 'Suggest a travel plan', 'Seyahat planı öner', 'Proposer un plan de voyage', 'Предложить план поездки', '生成旅行方案'],
    c_from: ['من', 'From', 'Nereden', 'De', 'Откуда', '从'],
    c_to: ['إلى', 'To', 'Nereye', 'À', 'Куда', '到'],
    c_month: ['الشهر', 'Month', 'Ay', 'Mois', 'Месяц', '月份'],
    c_note: ['تنبيه: الأرقام تقديرات محلية وليست أسعاراً حية أو مؤكدة. تحقق من السعر النهائي لدى مزود الحجز.', 'Note: figures are local estimates, not live or confirmed fares. Check the final price with the booking provider.', 'Not: Rakamlar yerel tahminlerdir; canlı veya kesin fiyat değildir. Nihai fiyatı rezervasyon sağlayıcısında kontrol edin.', 'Note : ces chiffres sont des estimations locales, pas des tarifs en direct. Vérifiez le prix final auprès du fournisseur.', 'Внимание: цифры — локальные оценки, а не актуальные цены. Проверяйте итоговую цену у поставщика.', '提示:显示的数字为本地估算,并非实时或确认价格,请以预订平台最终价格为准。'],
    c_empty: ['أدخل رمزي المطارين والشهر.', 'Enter both airport codes and a month.', 'İki havalimanı kodunu ve ayı girin.', 'Saisissez les deux codes et un mois.', 'Введите оба кода и месяц.', '请输入两个机场代码和月份。'],
    cmp_h: ['مقارنة الرحلات وشركات الطيران', 'Compare flights and airlines', 'Uçuşları ve havayollarını karşılaştır', 'Comparer vols et compagnies', 'Сравнение рейсов и авиакомпаний', '比较航班与航空公司'],
    cmp_p: ['افتح نتائج المسار نفسه في أكثر من محرك للمقارنة.', 'Open the same route in several search engines.', 'Aynı rotayı birden fazla arama motorunda açın.', 'Ouvrez le même trajet dans plusieurs moteurs.', 'Откройте один маршрут в нескольких поисковиках.', '在多个搜索引擎中打开同一路线。'],
    cmp_n: ['المقارنة تتم عبر مواقع المزودين؛ لا نعرض أسعاراً مباشرة داخل VAYORA.', 'Comparison happens on provider sites; VAYORA does not show live fares.', 'Karşılaştırma sağlayıcı sitelerinde yapılır; VAYORA canlı fiyat göstermez.', 'La comparaison se fait sur les sites des fournisseurs ; VAYORA n’affiche pas de tarifs en direct.', 'Сравнение проходит на сайтах поставщиков; VAYORA не показывает цены в реальном времени.', '比较在供应商网站进行;VAYORA 不显示实时票价。'],
    own_h: ['لوحة الإحصائيات', 'Statistics', 'İstatistikler', 'Statistiques', 'Статистика', '统计'],
    own_p: ['مؤشرات محلية للنشاط المسجل على هذا الجهاز والمتصفح.', 'Local activity recorded on this device and browser.', 'Bu cihaz ve tarayıcıda kaydedilen yerel etkinlik.', 'Activité locale enregistrée sur cet appareil.', 'Локальная активность на этом устройстве и в браузере.', '此设备和浏览器上记录的本地活动。'],
    own_s: ['عمليات بحث', 'Searches', 'Aramalar', 'Recherches', 'Поиски', '搜索次数'],
    own_c: ['نقرات الشركاء', 'Partner clicks', 'Ortak tıklamaları', 'Clics partenaires', 'Клики по партнёрам', '合作伙伴点击'],
    own_t: ['رحلات محفوظة', 'Saved trips', 'Kayıtlı geziler', 'Voyages enregistrés', 'Сохранённые поездки', '已保存行程'],
    own_b: ['تحديث الإحصائيات', 'Refresh', 'Yenile', 'Actualiser', 'Обновить', '刷新'],
    own_n: ['هذه ليست تحليلات لجميع الزوار؛ الإحصائيات المشتركة تحتاج قاعدة بيانات وخادماً.', 'Not site-wide analytics; shared stats need a database and a server.', 'Tüm ziyaretçilerin analitiği değildir; ortak istatistik için veritabanı ve sunucu gerekir.', 'Ce ne sont pas des statistiques globales ; il faut une base de données et un serveur.', 'Это не общая аналитика сайта; для неё нужны база данных и сервер.', '这不是全站分析;共享统计需要数据库和服务器。'],
    abd_h: ['لوحة المطارات والرحلات', 'Airport boards', 'Havalimanı panoları', 'Tableaux des aéroports', 'Табло аэропортов', '机场航班板'],
    abd_p: ['ابحث عن مطار وافتح لوحة الحركة الخارجية.', 'Look up an airport and open its external flight board.', 'Bir havalimanı arayın ve harici uçuş panosunu açın.', 'Cherchez un aéroport et ouvrez son tableau externe.', 'Найдите аэропорт и откройте внешнее табло.', '查找机场并打开外部航班板。'],
    abd_l: ['رمز المطار (IATA)', 'Airport code (IATA)', 'Havalimanı kodu (IATA)', 'Code aéroport (IATA)', 'Код аэропорта (IATA)', '机场代码(IATA)'],
    abd_b: ['عرض اللوحة', 'Open board', 'Panoyu aç', 'Ouvrir', 'Открыть', '打开'],
    abd_n: ['الرابط يفتح لوحة خارجية؛ لا ندّعي توفر بيانات حية داخل الموقع.', 'The link opens an external board; we do not claim live data inside the site.', 'Bağlantı harici bir pano açar; sitede canlı veri sunduğumuzu iddia etmiyoruz.', 'Le lien ouvre un tableau externe ; nous ne prétendons pas fournir des données en direct.', 'Ссылка открывает внешнее табло; мы не заявляем о данных в реальном времени.', '链接将打开外部页面;本站不提供实时数据。'],
    acc_h: ['حسابي ورحلاتي المحفوظة', 'My account and saved trips', 'Hesabım ve kayıtlı gezilerim', 'Mon compte et mes voyages', 'Мой профиль и поездки', '我的账户与行程'],
    acc_p: ['احفظ بيانات ملفك والرحلات على هذا الجهاز.', 'Save your profile and trips on this device.', 'Profilinizi ve gezilerinizi bu cihazda saklayın.', 'Enregistrez profil et voyages sur cet appareil.', 'Сохраняйте профиль и поездки на этом устройстве.', '在此设备上保存资料与行程。'],
    acc_name: ['الاسم', 'Name', 'Ad', 'Nom', 'Имя', '姓名'],
    acc_name_ph: ['اسمك أو لقبك', 'Your name or nickname', 'Adınız veya takma adınız', 'Votre nom ou pseudo', 'Ваше имя или ник', '您的姓名或昵称'],
    acc_email: ['البريد الإلكتروني (اختياري)', 'Email (optional)', 'E-posta (isteğe bağlı)', 'E-mail (facultatif)', 'Эл. почта (необязательно)', '电子邮箱(可选)'],
    acc_save: ['حفظ الملف الشخصي', 'Save profile', 'Profili kaydet', 'Enregistrer le profil', 'Сохранить профиль', '保存资料'],
    acc_trip: ['حفظ مسار البحث الحالي', 'Save current route', 'Mevcut rotayı kaydet', 'Enregistrer ce trajet', 'Сохранить маршрут', '保存当前路线'],
    acc_n: ['البيانات محفوظة محلياً ولا توجد مزامنة بين الأجهزة، ويمكن حذفها من المتصفح.', 'Data is stored locally, with no sync between devices; clear it from your browser.', 'Veriler yerel olarak saklanır, cihazlar arası senkronizasyon yoktur; tarayıcıdan silinebilir.', 'Données stockées localement, sans synchronisation ; effaçables depuis le navigateur.', 'Данные хранятся локально, без синхронизации между устройствами; их можно удалить в браузере.', '数据仅保存在本地,不跨设备同步,可在浏览器中清除。'],
    acc_ok: ['تم الحفظ على هذا الجهاز ✓', 'Saved on this device ✓', 'Bu cihaza kaydedildi ✓', 'Enregistré sur cet appareil ✓', 'Сохранено на устройстве ✓', '已保存在此设备 ✓'],
    al_h: ['تنبيهات متابعة الأسعار', 'Price watch reminders', 'Fiyat takip hatırlatmaları', 'Rappels de suivi des prix', 'Напоминания о ценах', '价格关注提醒'],
    al_p: ['احفظ مساراً لمراجعته عند عودتك إلى الموقع.', 'Save a route to review when you return.', 'Geri döndüğünüzde incelemek için bir rota kaydedin.', 'Enregistrez un trajet à revoir à votre retour.', 'Сохраните маршрут, чтобы вернуться к нему.', '保存路线,下次访问时查看。'],
    al_b: ['إنشاء تنبيه لهذا المسار', 'Create reminder for this route', 'Bu rota için hatırlatma oluştur', 'Créer un rappel pour ce trajet', 'Создать напоминание', '为此路线创建提醒'],
    al_n: ['التنبيه تذكير محلي فقط وليس مراقبة تلقائية لسعر السوق.', 'This is a local reminder only, not automatic market price monitoring.', 'Yalnızca yerel bir hatırlatmadır; piyasa fiyatını otomatik izlemez.', 'Simple rappel local, pas une surveillance automatique des prix.', 'Это лишь локальное напоминание, а не автоматический мониторинг цен.', '仅为本地提醒,不会自动监控市场价格。'],
    v_h: ['دليل التأشيرات ومتطلبات الدخول', 'Visa and entry requirements', 'Vize ve giriş şartları', 'Visas et conditions d’entrée', 'Визы и условия въезда', '签证与入境要求'],
    v_p: ['ابدأ التحقق حسب جواز السفر والوجهة.', 'Check by passport and destination.', 'Pasaport ve varış noktasına göre kontrol edin.', 'Vérifiez selon passeport et destination.', 'Проверьте по паспорту и направлению.', '按护照和目的地查询。'],
    v_nat: ['جنسية / بلد إصدار جواز السفر', 'Passport nationality / issuing country', 'Pasaport uyruğu / veren ülke', 'Nationalité / pays du passeport', 'Гражданство / страна паспорта', '护照国籍/签发国'],
    v_dst: ['وجهة السفر', 'Destination', 'Varış noktası', 'Destination', 'Направление', '目的地'],
    v_b: ['تحقق من المتطلبات', 'Check requirements', 'Gereksinimleri kontrol et', 'Vérifier les conditions', 'Проверить требования', '查询要求'],
    v_n: ['المتطلبات تتغير بحسب الجنسية ونوع الجواز والغرض. اعتمد القرار النهائي من الجهة الرسمية.', 'Requirements vary by nationality, passport and purpose. Rely on the official authority.', 'Şartlar uyruğa, pasaporta ve amaca göre değişir. Nihai karar için resmi kurumu esas alın.', 'Les règles varient selon nationalité, passeport et motif. Fiez-vous à l’autorité officielle.', 'Правила зависят от гражданства, паспорта и цели. Опирайтесь на официальные органы.', '要求因国籍、护照类型和目的而异,请以官方机构为准。'],
    v_pick_n: ['اختر الجنسية', 'Select nationality', 'Uyruk seçin', 'Choisir la nationalité', 'Выберите гражданство', '选择国籍'],
    v_pick_d: ['اختر الوجهة', 'Select destination', 'Varış seçin', 'Choisir la destination', 'Выберите направление', '选择目的地'],
    v_res: ['تحقق من متطلبات الدخول من المصادر الرسمية:', 'Check entry requirements from official sources:', 'Giriş şartlarını resmi kaynaklardan kontrol edin:', 'Vérifiez les conditions d’entrée auprès des sources officielles :', 'Проверьте условия въезда в официальных источниках:', '请通过官方来源核实入境要求:'],
    v_need: ['اختر الجنسية والوجهة أولاً.', 'Select nationality and destination first.', 'Önce uyruk ve varış seçin.', 'Choisissez d’abord nationalité et destination.', 'Сначала выберите гражданство и направление.', '请先选择国籍和目的地。'],
    tr_rt: ['ذهاب وإياب', 'Round trip', 'Gidiş-dönüş', 'Aller-retour', 'Туда и обратно', '往返'],
    tr_ow: ['ذهاب فقط', 'One way', 'Tek yön', 'Aller simple', 'В одну сторону', '单程'],
    d_dep: ['تاريخ الذهاب', 'Departure date', 'Gidiş tarihi', 'Date de départ', 'Дата вылета', '出发日期'],
    d_ret: ['تاريخ العودة', 'Return date', 'Dönüş tarihi', 'Date de retour', 'Дата возвращения', '返程日期'],
    clr: ['مسح', 'Clear', 'Temizle', 'Effacer', 'Очистить', '清除'],
    p_go: ['السعر التقريبي للذهاب', 'Approx. outbound price', 'Tahmini gidiş fiyatı', 'Prix aller approx.', 'Ориентир. цена туда', '去程预估价'],
    p_back: ['للعودة', 'return', 'dönüş', 'retour', 'обратно', '返程'],
    p_tot: ['الإجمالي', 'total', 'toplam', 'total', 'итого', '合计'],
    r_gmaps: ['فتح في خرائط Google', 'Open in Google Maps', 'Google Haritalar’da aç', 'Ouvrir dans Google Maps', 'Открыть в Google Картах', '在谷歌地图中打开'],
    r_map_note: ['الخط المنقط تقريبي بين المطار ووسط المدينة وليس مساراً فعلياً.', 'The dotted line is approximate between the airport and city centre, not an actual route.', 'Noktalı çizgi havalimanı ile şehir merkezi arasında yaklaşık bir hattır, gerçek rota değildir.', 'La ligne pointillée est approximative entre l’aéroport et le centre-ville, pas un itinéraire réel.', 'Пунктир — примерная линия между аэропортом и центром, а не реальный маршрут.', '虚线仅为机场与市中心之间的大致连线,并非实际路线。'],
    vs_free: ['بدون تأشيرة', 'Visa-free', 'Vizesiz', 'Sans visa', 'Без визы', '免签'],
    vs_free0: ['بدون تأشيرة (المدة تختلف)', 'Visa-free (stay length varies)', 'Vizesiz (süre değişir)', 'Sans visa (durée variable)', 'Без визы (срок разный)', '免签(停留期限不一)'],
    vs_days: ['مدة الإقامة بدون تأشيرة: %s يوماً', 'Visa-free stay: %s days', 'Vizesiz kalış: %s gün', 'Séjour sans visa : %s jours', 'Без визы: %s дн.', '免签停留:%s 天'],
    vs_voa: ['تأشيرة عند الوصول', 'Visa on arrival', 'Varışta vize', 'Visa à l’arrivée', 'Виза по прибытии', '落地签'],
    vs_ev: ['تأشيرة إلكترونية (e-Visa)', 'e-Visa', 'e-Vize', 'e-Visa', 'Электронная виза', '电子签证'],
    vs_eta: ['تصريح سفر إلكتروني (eTA)', 'Electronic travel authorisation (eTA)', 'Elektronik seyahat izni (eTA)', 'Autorisation de voyage électronique (eTA)', 'Электронное разрешение (eTA)', '电子旅行授权(eTA)'],
    vs_req: ['تأشيرة مطلوبة مسبقاً', 'Visa required in advance', 'Önceden vize gerekli', 'Visa requis à l’avance', 'Требуется виза заранее', '需提前办理签证'],
    vs_no: ['الدخول غير مسموح حالياً', 'Admission not permitted', 'Giriş izni yok', 'Admission non autorisée', 'Въезд запрещён', '不允许入境'],
    vs_same: ['هذا بلد جنسيتك', 'This is your own country', 'Bu sizin ülkeniz', 'C’est votre pays', 'Это ваша страна', '这是您的国籍国'],
    vs_unk: ['لا تتوفر بيانات لهذه الحالة', 'No data for this case', 'Bu durum için veri yok', 'Aucune donnée pour ce cas', 'Нет данных', '暂无此组合的数据'],
    vs_load: ['جارٍ تحميل قاعدة البيانات…', 'Loading the database…', 'Veritabanı yükleniyor…', 'Chargement de la base…', 'Загрузка базы данных…', '正在加载数据库…'],
    vs_fail: ['تعذّر تحميل قاعدة البيانات. استخدم المصادر الرسمية أدناه.', 'Could not load the database. Use the official sources below.', 'Veritabanı yüklenemedi. Aşağıdaki resmi kaynakları kullanın.', 'Base indisponible. Utilisez les sources officielles ci-dessous.', 'База недоступна. Используйте официальные источники ниже.', '无法加载数据库,请使用下方官方来源。'],
    vs_note: ['بيانات مفتوحة المصدر قد لا تعكس آخر التحديثات؛ تحقق من الجهة الرسمية قبل الحجز.', 'Open data that may not reflect the latest changes; confirm with the official authority before booking.', 'Açık veridir, son değişiklikleri yansıtmayabilir; rezervasyondan önce resmi kurumdan doğrulayın.', 'Données ouvertes pouvant ne pas refléter les derniers changements ; vérifiez auprès de l’autorité officielle.', 'Открытые данные могут быть неактуальны; проверьте у официального органа перед бронированием.', '开放数据可能不是最新,预订前请向官方机构核实。'],
    vs_src: ['المصدر: Passport Index Dataset (رخصة MIT)', 'Source: Passport Index Dataset (MIT licence)', 'Kaynak: Passport Index Dataset (MIT lisansı)', 'Source : Passport Index Dataset (licence MIT)', 'Источник: Passport Index Dataset (лицензия MIT)', '来源:Passport Index Dataset(MIT 许可)'],
    vs_off: ['المصادر الرسمية', 'Official sources', 'Resmi kaynaklar', 'Sources officielles', 'Официальные источники', '官方来源'],
    n_sy: ['سوري', 'Syrian', 'Suriyeli', 'Syrien', 'Сирия', '叙利亚'], n_tr: ['تركي', 'Turkish', 'Türk', 'Turc', 'Турция', '土耳其'],
    n_jo: ['أردني', 'Jordanian', 'Ürdünlü', 'Jordanien', 'Иордания', '约旦'], n_lb: ['لبناني', 'Lebanese', 'Lübnanlı', 'Libanais', 'Ливан', '黎巴嫩'],
    n_sa: ['سعودي', 'Saudi', 'Suudi', 'Saoudien', 'Саудовская Аравия', '沙特'], n_ae: ['إماراتي', 'Emirati', 'Emirlikli', 'Émirien', 'ОАЭ', '阿联酋'],
    n_eg: ['مصري', 'Egyptian', 'Mısırlı', 'Égyptien', 'Египет', '埃及'], n_ot: ['جنسية أخرى', 'Other', 'Diğer', 'Autre', 'Другая', '其他'],
    d_ae: ['الإمارات', 'UAE', 'BAE', 'Émirats', 'ОАЭ', '阿联酋'], d_sa: ['السعودية', 'Saudi Arabia', 'Suudi Arabistan', 'Arabie saoudite', 'Саудовская Аравия', '沙特'],
    d_jo: ['الأردن', 'Jordan', 'Ürdün', 'Jordanie', 'Иордания', '约旦'], d_lb: ['لبنان', 'Lebanon', 'Lübnan', 'Liban', 'Ливан', '黎巴嫩'],
    d_eg: ['مصر', 'Egypt', 'Mısır', 'Égypte', 'Египет', '埃及'], d_tr: ['تركيا', 'Türkiye', 'Türkiye', 'Turquie', 'Турция', '土耳其'],
    d_uk: ['المملكة المتحدة', 'United Kingdom', 'Birleşik Krallık', 'Royaume-Uni', 'Великобритания', '英国'], d_sc: ['منطقة شنغن', 'Schengen Area', 'Schengen Bölgesi', 'Espace Schengen', 'Шенген', '申根区'],
    d_ot: ['وجهة أخرى', 'Other', 'Diğer', 'Autre', 'Другое', '其他'],
    r_none: ['لم أجد هذه الوجهة. جرّب اسم المدينة أو رمز المطار.', 'Destination not found. Try a city name or airport code.', 'Varış bulunamadı. Şehir adı veya havalimanı kodu deneyin.', 'Destination introuvable. Essayez une ville ou un code aéroport.', 'Направление не найдено. Введите город или код аэропорта.', '未找到目的地,请输入城市名或机场代码。'],
    r_near: ['✈️ أقرب مطارات إليك', '✈️ Airports nearest to you', '✈️ Size en yakın havalimanları', '✈️ Aéroports les plus proches', '✈️ Ближайшие аэропорты', '✈️ 离您最近的机场'],
    r_near_hint: ['اضغط «📍 موقعي» أو اكتب مدينتك لأعرض أقرب مطار.', 'Tap “📍 My location” or type your city to see the nearest airport.', 'En yakın havalimanı için «📍 Konumum» düğmesine basın veya şehrinizi yazın.', 'Touchez « 📍 Ma position » ou saisissez votre ville.', 'Нажмите «📍 Моё место» или введите город.', '点击“📍 我的位置”或输入城市。'],
    r_geo_deny: ['تعذّر تحديد موقعك. اكتب مدينتك يدوياً.', 'Could not get your location. Type your city.', 'Konum alınamadı. Şehrinizi yazın.', 'Position indisponible. Saisissez votre ville.', 'Не удалось определить место. Введите город.', '无法获取位置,请手动输入城市。'],
    r_route: ['🧭 المسار', '🧭 Route', '🧭 Rota', '🧭 Trajet', '🧭 Маршрут', '🧭 路线'],
    r_est: ['سعر تقديري يبدأ من', 'Estimated from', 'Tahmini başlangıç', 'Estimation à partir de', 'Ориентировочно от', '预估起价'],
    r_dates: ['📅 أرخص التواريخ (تقديرياً)', '📅 Cheapest dates (estimated)', '📅 En ucuz tarihler (tahmini)', '📅 Dates les moins chères (estimées)', '📅 Самые дешёвые даты (оценка)', '📅 最低价日期(估算)'],
    r_use: ['اختيار', 'Use', 'Seç', 'Choisir', 'Выбрать', '选择'],
    r_trans: ['🚆 من المطار إلى المدينة', '🚆 Airport to city', '🚆 Havalimanından şehre', '🚆 De l’aéroport à la ville', '🚆 Из аэропорта в город', '🚆 机场到市区'],
    r_trans_gen: ['مواصلات عامة وسيارات أجرة وتطبيقات نقل متوفرة غالباً. افتح الخريطة لأفضل طريق حالي.', 'Public transport, taxis and ride-hailing are usually available. Open maps for the best current route.', 'Toplu taşıma, taksi ve araç çağırma genelde mevcuttur. En iyi güncel rota için haritayı açın.', 'Transports en commun, taxis et VTC sont généralement disponibles. Ouvrez la carte pour le meilleur trajet.', 'Обычно есть общественный транспорт, такси и сервисы вызова. Откройте карту для лучшего маршрута.', '通常有公共交通、出租车和网约车,可打开地图查看最佳路线。'],
    r_maps: ['🗺️ طرق المواصلات', '🗺️ Transit directions', '🗺️ Ulaşım yolları', '🗺️ Itinéraire', '🗺️ Маршрут', '🗺️ 公共交通路线'],
    r_hotels: ['🏨 فنادق المدينة', '🏨 Hotels in the city', '🏨 Şehirdeki oteller', '🏨 Hôtels en ville', '🏨 Отели города', '🏨 城市酒店'],
    r_hotels_b: ['ابحث عن فنادق', 'Search hotels', 'Otel ara', 'Chercher des hôtels', 'Искать отели', '搜索酒店'],
    r_visa: ['🛂 التأشيرة', '🛂 Visa', '🛂 Vize', '🛂 Visa', '🛂 Виза', '🛂 签证'],
    r_visa_b: ['افحص متطلبات الدخول', 'Check entry requirements', 'Giriş şartlarını kontrol et', 'Vérifier les conditions', 'Проверить условия въезда', '查询入境要求'],
    r_flights_b: ['ابحث عن رحلات', 'Search flights', 'Uçuş ara', 'Chercher des vols', 'Искать рейсы', '搜索航班'],
    m_note: ['الأسعار تقديرية من %s لرحلة بعد 3 أسابيع تقريباً.', 'Estimated fares from %s for a trip in about 3 weeks.', '%s çıkışlı, yaklaşık 3 hafta sonrası için tahmini fiyatlar.', 'Tarifs estimés depuis %s pour un départ dans ~3 semaines.', 'Оценка цен из %s на вылет примерно через 3 недели.', '自 %s 出发、约三周后的预估票价。'],
    m_go: ['ابحث عن رحلة', 'Search flight', 'Uçuş ara', 'Chercher un vol', 'Искать рейс', '搜索航班'],
    reg_all: ['الكل', 'All', 'Tümü', 'Tout', 'Все', '全部'], reg_me: ['الشرق الأوسط', 'Middle East', 'Orta Doğu', 'Moyen-Orient', 'Ближний Восток', '中东'],
    reg_eu: ['أوروبا وتركيا', 'Europe & Türkiye', 'Avrupa ve Türkiye', 'Europe et Türkiye', 'Европа и Турция', '欧洲与土耳其'], reg_as: ['آسيا والمحيط الهادئ', 'Asia-Pacific', 'Asya-Pasifik', 'Asie-Pacifique', 'Азия и Океания', '亚太'],
    reg_af: ['أفريقيا', 'Africa', 'Afrika', 'Afrique', 'Африка', '非洲'], reg_am: ['الأمريكتان', 'Americas', 'Amerika', 'Amériques', 'Америка', '美洲']
  };
  function li() { var l = (typeof lang !== 'undefined' && lang) || document.documentElement.lang || 'ar'; var i = LANGS.indexOf(l); return i < 0 ? 0 : i; }
  function t(k) { var v = T[k]; return v ? (v[li()] || v[1]) : k; }
  function applyT() {
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t(e.getAttribute('data-t')); });
    document.querySelectorAll('[data-tp]').forEach(function (e) { e.placeholder = t(e.getAttribute('data-tp')); });
    document.querySelectorAll('[data-tl]').forEach(function (e) { e.setAttribute('aria-label', t(e.getAttribute('data-tl'))); });
    var cl = $('vzClose'); if (cl) cl.setAttribute('aria-label', '×');
  }

  /* ===== بيانات الوجهات: [code, lat, lon, region] ===== */
  var DEST = [
    ['DXB',25.25,55.36,'me'],['AUH',24.43,54.65,'me'],['DOH',25.27,51.61,'me'],['RUH',24.96,46.7,'me'],['JED',21.68,39.16,'me'],['DMM',26.47,49.8,'me'],['KWI',29.23,47.97,'me'],['BAH',26.27,50.63,'me'],['MCT',23.59,58.28,'me'],['AMM',31.72,35.99,'me'],['BEY',33.82,35.49,'me'],['DAM',33.41,36.52,'me'],['BGW',33.26,44.23,'me'],['EBL',36.24,43.96,'me'],['TLV',32.01,34.89,'me'],
    ['IST',41.28,28.75,'eu'],['AYT',36.9,30.8,'eu'],['ESB',40.13,32.99,'eu'],['ADB',38.29,27.16,'eu'],['LHR',51.47,-0.45,'eu'],['CDG',49.01,2.55,'eu'],['FRA',50.03,8.57,'eu'],['AMS',52.31,4.76,'eu'],['MAD',40.49,-3.57,'eu'],['BCN',41.3,2.08,'eu'],['FCO',41.8,12.25,'eu'],['MXP',45.63,8.72,'eu'],['MUC',48.35,11.79,'eu'],['VIE',48.11,16.57,'eu'],['ZRH',47.46,8.55,'eu'],['BRU',50.9,4.48,'eu'],['ATH',37.94,23.94,'eu'],['LIS',38.77,-9.13,'eu'],['CPH',55.62,12.65,'eu'],['ARN',59.65,17.92,'eu'],['WAW',52.17,20.97,'eu'],['PRG',50.1,14.26,'eu'],['BUD',47.44,19.26,'eu'],['SVO',55.97,37.41,'eu'],['BER',52.36,13.5,'eu'],['DUB',53.43,-6.25,'eu'],['BAK',40.47,50.05,'eu'],['TBS',41.67,44.95,'eu'],
    ['BKK',13.69,100.75,'as'],['SIN',1.36,103.99,'as'],['KUL',2.74,101.7,'as'],['HKG',22.31,113.91,'as'],['NRT',35.77,140.39,'as'],['ICN',37.46,126.44,'as'],['PEK',40.08,116.58,'as'],['PVG',31.14,121.81,'as'],['DEL',28.56,77.1,'as'],['BOM',19.09,72.87,'as'],['LHE',31.52,74.4,'as'],['ISB',33.55,72.83,'as'],['KHI',24.91,67.16,'as'],['DAC',23.84,90.4,'as'],['CMB',7.18,79.88,'as'],['MLE',4.19,73.53,'as'],['CGK',-6.13,106.66,'as'],['DPS',-8.75,115.17,'as'],['MNL',14.51,121.02,'as'],['SGN',10.82,106.66,'as'],['TAS',41.26,69.28,'as'],['SYD',-33.95,151.18,'as'],
    ['CAI',30.12,31.41,'af'],['HRG',27.18,33.8,'af'],['SSH',27.98,34.39,'af'],['CMN',33.37,-7.59,'af'],['TUN',36.85,10.23,'af'],['ALG',36.69,3.22,'af'],['ADD',8.98,38.8,'af'],['NBO',-1.32,36.93,'af'],['JNB',-26.14,28.25,'af'],['CPT',-33.97,18.6,'af'],['LOS',6.58,3.32,'af'],['ACC',5.61,-0.17,'af'],['ZNZ',-6.22,39.22,'af'],
    ['JFK',40.64,-73.78,'am'],['LAX',33.94,-118.41,'am'],['YYZ',43.68,-79.63,'am'],['MIA',25.79,-80.29,'am'],['ORD',41.98,-87.9,'am'],['YUL',45.47,-73.74,'am'],['MEX',19.44,-99.07,'am'],['BOG',4.7,-74.14,'am'],['GRU',-23.43,-46.47,'am'],['EZE',-34.82,-58.54,'am']
  ];
  var DEST_MAP = {}; DEST.forEach(function (d) { DEST_MAP[d[0]] = d; });
  var TRANSPORT = { IST: 'M11 Metro · Havaist', DXB: 'Dubai Metro (Red Line)', LHR: 'Elizabeth line · Heathrow Express · Piccadilly line', CDG: 'RER B · Roissybus', FRA: 'S-Bahn S8/S9 · ICE', AMS: 'NS Train (Schiphol)', MAD: 'Metro Line 8 · Cercanías', BCN: 'Aerobús · Metro L9 Sud', FCO: 'Leonardo Express', JFK: 'AirTrain · LIRR · Subway', BKK: 'Airport Rail Link', SIN: 'MRT (Changi)', HKG: 'Airport Express', NRT: 'Narita Express · Skyliner', ICN: 'AREX', DOH: 'Doha Metro (Red Line)', MUC: 'S-Bahn S1/S8', ZRH: 'SBB train', ARN: 'Arlanda Express', ATH: 'Metro Line 3', LIS: 'Metro (Red Line)', DEL: 'Airport Metro Express', KUL: 'KLIA Ekspres', PEK: 'Airport Express', PVG: 'Maglev · Metro Line 2', SYD: 'Airport Link train' };

  /* ===== أدوات مساعدة ===== */
  function db() { return (typeof ALL_AIRPORTS !== 'undefined' && ALL_AIRPORTS) || []; }
  function apOf(code) { var l = db(); for (var i = 0; i < l.length; i++) if (l[i].code === code) return l[i]; return null; }
  function coord(code) { var a = apOf(code); if (a && a.lat != null && a.lon != null) return [a.lat, a.lon]; var d = DEST_MAP[code]; return d ? [d[1], d[2]] : null; }
  function cityOf(code) {
    var a = apOf(code), k = 'city' + ['Ar', 'En', 'Tr', 'Fr', 'Ru', 'Zh'][li()];
    return (a && (a[k] || a.cityEn)) || code;
  }
  function nameOf(code) { return cityOf(code) + ' (' + code + ')'; }
  function iataFrom(text) {
    if (typeof findLocation === 'function' && text) { try { var ap = findLocation(text, true); if (ap && ap.code) return ap.code.toUpperCase(); } catch (e) {} }
    var m = /\(([A-Za-z]{3})\)\s*$/.exec(text || ''); return m ? m[1].toUpperCase() : '';
  }
  function fire(el, type) { el.dispatchEvent(new Event(type, { bubbles: true })); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function fmtDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return iso || '';
    try { return new Intl.DateTimeFormat(LOC[LANGS[li()]], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso + 'T12:00:00')); } catch (e) { return iso; }
  }
  function money(usd) {
    var cur = ($('currency') && $('currency').value) || 'USD';
    var fx = (typeof FX !== 'undefined' && FX[cur]) || { sym: '$', r: 1 };
    return fx.sym + Math.round(usd * fx.r).toLocaleString('en-US');
  }
  function km(a, b) {
    var R = 6371, p = Math.PI / 180, dLat = (b[0] - a[0]) * p, dLon = (b[1] - a[1]) * p;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * p) * Math.cos(b[0] * p) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function estPrice(from, to, iso) {
    var a = coord(from), b = coord(to), base;
    base = (a && b) ? 45 + Math.min(km(a, b), 15000) * 0.055 : 90 + (hash(from + to) % 260);
    var dow = new Date(iso + 'T12:00:00').getDay();
    var wk = (dow === 5 || dow === 0) ? 1.12 : (dow === 2 || dow === 3 ? 0.92 : 1);
    return base * wk * (0.85 + (hash(from + to + iso) % 35) / 100);
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function currentRoute() {
    var o = iataFrom($('origin') && $('origin').value) || ($('calendarFrom').value || '').trim().toUpperCase();
    var d = iataFrom($('destination') && $('destination').value) || ($('calendarTo').value || '').trim().toUpperCase();
    return { from: o, to: d, depart: $('depart') ? $('depart').value : '', ret: $('return') ? $('return').value : '' };
  }
  function nearest(lat, lon, n) {
    var cur = {}; DEST.forEach(function (d) { cur[d[0]] = 1; });
    return db().filter(function (a) { return a.lat != null && a.lon != null && (a.base || cur[a.code]); })
      .map(function (a) { return { a: a, d: km([lat, lon], [a.lat, a.lon]) }; })
      .sort(function (x, y) { return x.d - y.d; }).slice(0, n);
  }
  function link(text, href, cls) { var a = el('a', cls || 'tool-button', text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  /* ----- المسافر: نوع الرحلة والتواريخ والسعر التقريبي تحت التاريخ ----- */
  function tripType() { var b = document.querySelector('#vzSeg .on'); return b ? b.dataset.trip : 'round'; }
  function priceRoute() {
    var f = iataFrom($('vzAsstFrom').value) || currentRoute().from || $('calendarFrom').value.trim().toUpperCase();
    var d = iataFrom($('vzAsstDest').value) || $('calendarTo').value.trim().toUpperCase();
    return { from: f, to: d };
  }
  function updatePrice() {
    var box = $('vzPrice'), dep = $('vzDep').value, ret = $('vzRet').value, r = priceRoute();
    $('vzRetWrap').style.display = tripType() === 'oneway' ? 'none' : '';
    box.textContent = '';
    if (!dep || r.from.length !== 3 || r.to.length !== 3 || r.from === r.to) return;
    var p1 = estPrice(r.from, r.to, dep), txt = t('p_go') + ': ' + money(p1);
    if (tripType() === 'round' && ret && ret >= dep) {
      var p2 = estPrice(r.to, r.from, ret);
      txt += ' · ' + t('p_back') + ': ' + money(p2) + ' · ' + t('p_tot') + ': ' + money(p1 + p2);
    }
    box.textContent = txt;
  }
  function chooseDate(iso) { $('vzDep').value = iso; if ($('vzRet').value && $('vzRet').value < iso) $('vzRet').value = ''; updatePrice(); switchTab('assistant'); $('vzDep').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function applyToForm() {
    var dep = $('vzDep').value, ret = $('vzRet').value, one = tripType() === 'oneway';
    var radio = document.querySelector('input[name="trip"][value="' + (one ? 'oneway' : 'round') + '"]');
    if (radio) { radio.checked = true; fire(radio, 'change'); }
    if (dep && $('depart')) { $('depart').value = dep; fire($('depart'), 'input'); fire($('depart'), 'change'); }
    if (!one && ret && $('return')) { $('return').value = ret; fire($('return'), 'input'); fire($('return'), 'change'); }
    if (typeof renderAllPricing === 'function') try { renderAllPricing(); } catch (e) {}
  }
  document.querySelectorAll('#vzSeg button').forEach(function (b) { b.addEventListener('click', function () {
    document.querySelectorAll('#vzSeg button').forEach(function (x) { x.classList.toggle('on', x === b); }); updatePrice(); }); });
  ['vzDep', 'vzRet'].forEach(function (id) { $(id).addEventListener('input', updatePrice); $(id).addEventListener('change', updatePrice); });
  ['vzAsstDest', 'vzAsstFrom'].forEach(function (id) { var i = $(id), w = i.parentNode;
    function sync() { w.classList.toggle('has', i.value.length > 0); updatePrice(); }
    i.addEventListener('input', sync);
    w.querySelector('.vz-clr').addEventListener('click', function () { i.value = ''; sync(); i.focus(); }); });
  function goSearchDate(iso) {
    if ($('depart')) { $('depart').value = iso; fire($('depart'), 'input'); fire($('depart'), 'change'); }
    if (typeof renderAllPricing === 'function') try { renderAllPricing(); } catch (e) {}
    closeSheet(); var f = $('form_flight'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function setDestination(code) {
    var dest = $('destination'); if (!dest) return;
    var ap = (typeof findLocation === 'function') ? findLocation(code, true) : null;
    dest.value = (ap && typeof formatAirportFull === 'function') ? formatAirportFull(ap) : nameOf(code);
    fire(dest, 'input'); fire(dest, 'change');
    if (typeof renderAllPricing === 'function') try { renderAllPricing(); } catch (e) {}
  }

  /* ===== نافذة المواصلات العائمة ===== */
  var wmap = null, wlayer = null;
  function closeWin() { $('vzWin').hidden = true; }
  function openTransport(dcode) {
    $('vzWin').hidden = false; $('vzWinTitle').textContent = t('r_trans') + ' · ' + nameOf(dcode);
    var opts = $('vzWinOpts'); opts.textContent = '';
    (TRANSPORT[dcode] ? TRANSPORT[dcode].split(' · ') : []).forEach(function (x) { opts.appendChild(el('div', 'vz-opt', x)); });
    opts.appendChild(el('p', 'vz-hint', t('r_trans_gen')));
    opts.appendChild(link(t('r_gmaps'), 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(dcode + ' airport') + '&destination=' + encodeURIComponent(cityOf(dcode) + ' city center') + '&travelmode=transit', 'vz-link'));
    var c = coord(dcode); if (!window.L || !c) return;
    if (!wmap) {
      wmap = L.map('vzWinMap', { scrollWheelZoom: true });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap' }).addTo(wmap);
      wlayer = L.layerGroup().addTo(wmap);
    }
    wlayer.clearLayers(); wmap.setView(c, 11);
    L.marker(c).addTo(wlayer).bindPopup('✈ ' + nameOf(dcode));
    setTimeout(function () { wmap.invalidateSize(); wmap.setView(c, 11); }, 200);
    try {
      fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(cityOf(dcode)), { headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); }).then(function (a) {
          if (!a || !a[0] || $('vzWin').hidden) return;
          var pt = [+a[0].lat, +a[0].lon];
          L.marker(pt).addTo(wlayer).bindPopup(cityOf(dcode));
          L.polyline([c, pt], { dashArray: '6 8', color: '#10b981' }).addTo(wlayer);
          wmap.fitBounds([c, pt], { padding: [40, 40] });
          if (!$('vzWinNote')) opts.appendChild(el('p', 'vz-hint', t('r_map_note'))).id = 'vzWinNote';
        }).catch(function () {});
    } catch (e) {}
  }
  $('vzWinClose').addEventListener('click', closeWin);
  $('vzWin').addEventListener('click', function (e) { if (e.target === $('vzWin')) closeWin(); });

  /* ===== اللوحة (Sheet) ===== */
  var map, mapReady = false, markers = [], activeRegion = 'all', lastFocus = null;
  function openSheet(tab) {
    lastFocus = document.activeElement;
    $('vzBackdrop').hidden = false; $('vzSheet').hidden = false;
    document.body.style.overflow = 'hidden';
    switchTab(tab || 'assistant'); $('vzClose').focus();
  }
  function closeSheet() {
    $('vzBackdrop').hidden = true; $('vzSheet').hidden = true; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function switchTab(name) {
    document.querySelectorAll('.vz-tab').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === name); });
    ['assistant', 'calendar', 'map'].forEach(function (n) { $('vzPane_' + n).hidden = (n !== name); });
    if (name === 'calendar') renderCalendar();
    if (name === 'map') { initMap(); setTimeout(function () { if (map) { map.invalidateSize(); drawMarkers(); } }, 120); }
  }
  document.querySelectorAll('[data-vz-open]').forEach(function (b) { b.addEventListener('click', function () { openSheet('assistant'); }); });
  $('vzClose').addEventListener('click', closeSheet);
  $('vzBackdrop').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!$('vzWin').hidden) closeWin(); else if (!$('vzSheet').hidden) closeSheet(); } });
  document.querySelectorAll('.vz-tab').forEach(function (b) { b.addEventListener('click', function () { switchTab(b.dataset.tab); }); });

  /* ===== المساعد ===== */
  function card(title) { var c = el('div', 'vz-card'); c.appendChild(el('h4', null, title)); return c; }
  function nearestCard(lat, lon) {
    var c = card(t('r_near')), list = nearest(lat, lon, 3);
    list.forEach(function (n) {
      var row = el('div', 'vz-row');
      row.appendChild(el('span', null, cityOf(n.a.code) + ' (' + n.a.code + ')'));
      row.appendChild(el('small', null, Math.round(n.d) + ' ' + (li() === 4 ? 'км' : li() === 5 ? '公里' : 'km')));
      c.appendChild(row);
    });
    return c;
  }
  function plan() {
    var out = $('vzResult'); out.textContent = '';
    var dap = (typeof findLocation === 'function') ? findLocation($('vzAsstDest').value, true) : null;
    if (!dap || !dap.code) { out.appendChild(el('p', 'vz-hint', t('r_none'))); return; }
    var dcode = dap.code.toUpperCase();
    var fap = ($('vzAsstFrom').value.trim() && typeof findLocation === 'function') ? findLocation($('vzAsstFrom').value, true) : null;
    var fcode = fap ? fap.code.toUpperCase() : (currentRoute().from || '');

    var c1 = null;
    if (fap && fap.lat != null) c1 = nearestCard(fap.lat, fap.lon);
    else { c1 = card(t('r_near')); c1.appendChild(el('p', 'vz-hint', t('r_near_hint'))); }
    out.appendChild(c1);

    var c2 = card(t('r_route'));
    c2.appendChild(el('div', 'vz-big', (fcode ? nameOf(fcode) + ' → ' : '') + nameOf(dcode)));
    if (fcode && fcode !== dcode) {
      var today = new Date(), best = [];
      for (var i = 7; i < 67; i++) { var d = new Date(today.getTime() + i * 864e5), iso = isoOf(d); best.push({ iso: iso, p: estPrice(fcode, dcode, iso) }); }
      best.sort(function (a, b) { return a.p - b.p; }); best = best.slice(0, 3);
      c2.appendChild(el('p', 'vz-hint', t('r_est') + ' ' + money(best[0].p)));
      c2.appendChild(el('h5', null, t('r_dates')));
      best.forEach(function (b) {
        var row = el('div', 'vz-row'); row.appendChild(el('span', null, fmtDate(b.iso)));
        var pr = el('small', null, money(b.p)); pr.dir = 'ltr'; row.appendChild(pr);
        var u = el('button', 'vz-mini', t('r_use')); u.type = 'button'; u.addEventListener('click', function () { chooseDate(b.iso); });
        row.appendChild(u); c2.appendChild(row);
      });
    }
    var fb = el('button', 'tool-button primary', t('r_flights_b')); fb.type = 'button';
    fb.addEventListener('click', function () { setDestination(dcode); applyToForm(); closeSheet(); var f = $('form_flight'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    c2.appendChild(fb); out.appendChild(c2);

    var c3 = card(t('r_trans'));
    c3.appendChild(el('p', 'vz-hint', TRANSPORT[dcode] ? TRANSPORT[dcode] : t('r_trans_gen')));
    var mb = el('button', 'tool-button primary', t('r_maps')); mb.type = 'button'; mb.addEventListener('click', function () { openTransport(dcode); }); c3.appendChild(mb);
    out.appendChild(c3);

    var c4 = card(t('r_hotels')), hb = el('button', 'tool-button primary', t('r_hotels_b')); hb.type = 'button';
    hb.addEventListener('click', function () {
      var hc = $('hotelCity'); if (hc) { hc.value = cityOf(dcode); fire(hc, 'input'); }
      if (typeof window.switchTab === 'function') { try { window.switchTab('hotel'); } catch (e) {} }
      closeSheet(); var f = $('form_hotel'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    c4.appendChild(hb); out.appendChild(c4);

    var c5 = card(t('r_visa')); c5.appendChild(link(t('r_visa_b'), 'https://www.iatatravelcentre.com/')); out.appendChild(c5);
  }
  $('vzPlan').addEventListener('click', plan);
  $('vzLocate').addEventListener('click', function () {
    var out = $('vzResult'); out.textContent = '';
    if (!navigator.geolocation) { out.appendChild(el('p', 'vz-hint', t('r_geo_deny'))); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      var n = nearest(pos.coords.latitude, pos.coords.longitude, 3);
      if (n[0]) $('vzAsstFrom').value = nameOf(n[0].a.code);
      out.textContent = ''; out.appendChild(nearestCard(pos.coords.latitude, pos.coords.longitude));
    }, function () { out.textContent = ''; out.appendChild(el('p', 'vz-hint', t('r_geo_deny'))); }, { timeout: 8000, maximumAge: 300000 });
  });

  /* ===== تقويم الأسعار ===== */
  function buildMonths() {
    var sel = $('calendarMonth'), prev = sel.value, now = new Date();
    sel.textContent = '';
    for (var i = 0; i < 12; i++) {
      var d = new Date(now.getFullYear(), now.getMonth() + i, 1), o = document.createElement('option');
      o.value = d.getFullYear() + '-' + pad(d.getMonth() + 1);
      o.textContent = new Intl.DateTimeFormat(LOC[LANGS[li()]], { month: 'long', year: 'numeric' }).format(d);
      sel.appendChild(o);
    }
    if (prev) sel.value = prev;
    if (!sel.value) sel.selectedIndex = 0;
  }
  function renderCalendar() {
    var box = $('fareCalendar'); box.textContent = '';
    var from = $('calendarFrom').value.trim().toUpperCase(), to = $('calendarTo').value.trim().toUpperCase(), mv = $('calendarMonth').value;
    if (from.length !== 3 || to.length !== 3 || !mv) { box.appendChild(el('p', 'vz-hint', t('c_empty'))); return; }
    var y = +mv.split('-')[0], m = +mv.split('-')[1], days = new Date(y, m, 0).getDate(), first = new Date(y, m - 1, 1).getDay();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var items = [], min = Infinity;
    for (var d = 1; d <= days; d++) {
      var dt = new Date(y, m - 1, d), iso = isoOf(dt), p = estPrice(from, to, iso), past = dt < today;
      items.push({ d: d, iso: iso, p: p, past: past }); if (!past && p < min) min = p;
    }
    for (var w = 0; w < 7; w++) {
      var wd = new Intl.DateTimeFormat(LOC[LANGS[li()]], { weekday: 'short' }).format(new Date(2023, 0, 1 + w));
      box.appendChild(el('div', 'fare-head', wd));
    }
    for (var e = 0; e < first; e++) box.appendChild(el('div', 'fare-empty'));
    items.forEach(function (it) {
      var b = el('button', 'fare-cell' + (it.p === min ? ' cheap' : '') + (it.past ? ' past' : '')); b.type = 'button'; b.disabled = it.past;
      b.appendChild(el('span', 'fd', it.d));
      var pr = el('small', 'fp', money(it.p)); pr.dir = 'ltr'; b.appendChild(pr);
      b.addEventListener('click', function () { if (!$('vzAsstDest').value) { $('vzAsstDest').value = nameOf(to); $('vzAsstDest').parentNode.classList.add('has'); } chooseDate(it.iso); });
      box.appendChild(b);
    });
  }
  ['calendarFrom', 'calendarTo', 'calendarMonth'].forEach(function (id) { $(id).addEventListener('input', renderCalendar); $(id).addEventListener('change', renderCalendar); });

  /* ===== الخريطة ===== */
  function initMap() {
    if (mapReady) return; var box = $('vayoraPriceMap');
    if (!window.L) { box.textContent = '—'; return; }
    mapReady = true;
    map = L.map(box, { scrollWheelZoom: false, worldCopyJump: true }).setView([30, 30], 2);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap' }).addTo(map);
    drawChips();
  }
  var REG_BOUNDS = { all: [[-35, -120], [60, 150]], me: [[12, 33], [40, 62]], eu: [[34, -12], [60, 45]], as: [[-10, 65], [45, 150]], af: [[-30, -10], [38, 50]], am: [[-30, -125], [50, -45]] };
  function drawChips() {
    var c = $('vzChips'); c.textContent = '';
    ['all', 'me', 'eu', 'as', 'af', 'am'].forEach(function (r) {
      var b = el('button', 'vz-chip' + (r === activeRegion ? ' active' : ''), t('reg_' + r)); b.type = 'button';
      b.addEventListener('click', function () { activeRegion = r; drawChips(); if (map) map.fitBounds(REG_BOUNDS[r]); });
      c.appendChild(b);
    });
  }
  function drawMarkers() {
    if (!map) return;
    markers.forEach(function (m) { map.removeLayer(m); }); markers = [];
    var origin = currentRoute().from || 'IST', iso = isoOf(new Date(Date.now() + 21 * 864e5));
    var list = DEST.filter(function (d) { return d[0] !== origin; }).map(function (d) { return { d: d, p: estPrice(origin, d[0], iso) }; });
    var sorted = list.map(function (x) { return x.p; }).sort(function (a, b) { return a - b; });
    var q1 = sorted[Math.floor(sorted.length / 3)], q2 = sorted[Math.floor(sorted.length * 2 / 3)];
    list.forEach(function (x) {
      var tier = x.p <= q1 ? 'low' : (x.p <= q2 ? 'mid' : 'high');
      var icon = L.divIcon({ className: 'vz-pin ' + tier, html: '<span>' + money(x.p) + '</span>', iconSize: null });
      var mk = L.marker([x.d[1], x.d[2]], { icon: icon }).addTo(map);
      var box = el('div', 'vz-pop'); box.appendChild(el('b', null, nameOf(x.d[0])));
      box.appendChild(el('div', null, money(x.p)));
      var go = el('button', 'vz-mini', t('m_go')); go.type = 'button';
      go.addEventListener('click', function () { setDestination(x.d[0]); closeSheet(); var b = $('booking'); if (b) b.scrollIntoView({ behavior: 'smooth' }); });
      box.appendChild(go); mk.bindPopup(box); markers.push(mk);
    });
    $('vzMapNote').textContent = t('m_note').replace('%s', nameOf(origin));
  }

  /* ===== مقارنة المحركات ===== */
  function aviasalesParams() {
    var q = [];
    if (typeof AFFILIATE_MARKER !== 'undefined') q.push('marker=' + encodeURIComponent(AFFILIATE_MARKER));
    var c = $('currency'); if (c && c.value) q.push('currency=' + encodeURIComponent(c.value));
    return q.length ? '?' + q.join('&') : '';
  }
  function renderCompare() {
    var r = currentRoute(); if (!r.from || !r.to) return;
    $('compareRouteSummary').textContent = nameOf(r.from) + ' → ' + nameOf(r.to) + (r.depart ? ' · ' + fmtDate(r.depart) : '');
    var a = $('compareAviasales'), g = $('compareGoogle'), s = $('compareSkyscanner'), dep = r.depart;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dep)) {
      var dd = dep.slice(8, 10), mm = dep.slice(5, 7), yy = dep.slice(2, 4);
      a.href = 'https://www.aviasales.com/search/' + r.from + dd + mm + r.to + '1' + aviasalesParams();
      s.href = 'https://www.skyscanner.net/transport/flights/' + r.from.toLowerCase() + '/' + r.to.toLowerCase() + '/' + yy + mm + dd + '/';
      g.href = 'https://www.google.com/travel/flights?q=' + encodeURIComponent('Flights from ' + r.from + ' to ' + r.to + ' on ' + dep);
    } else {
      a.href = 'https://www.aviasales.com/' + aviasalesParams();
      s.href = 'https://www.skyscanner.net/transport/flights/' + r.from.toLowerCase() + '/' + r.to.toLowerCase() + '/';
      g.href = 'https://www.google.com/travel/flights?q=' + encodeURIComponent('Flights from ' + r.from + ' to ' + r.to);
    }
    $('alertRouteSummary').textContent = r.from + ' → ' + r.to + (dep ? ' · ' + fmtDate(dep) : '');
  }

  /* ===== الحساب والتنبيهات ===== */
  function listItem(text, onDelete) {
    var row = el('div', 'vz-row'); row.appendChild(el('span', null, text));
    var x = el('button', 'vz-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Delete'); x.addEventListener('click', onDelete);
    row.appendChild(x); return row;
  }
  function renderLists() {
    var trips = store.get('vayora_trips', []), box = $('savedTripsList'); box.textContent = '';
    trips.forEach(function (tr, i) { box.appendChild(listItem(tr.from + ' → ' + tr.to + (tr.depart ? ' · ' + fmtDate(tr.depart) : ''), function () { trips.splice(i, 1); store.set('vayora_trips', trips); renderLists(); })); });
    var al = store.get('vayora_alerts', []), ab = $('priceAlertsList'); ab.textContent = '';
    al.forEach(function (x, i) { ab.appendChild(listItem('🔔 ' + x.from + ' → ' + x.to + (x.depart ? ' · ' + fmtDate(x.depart) : ''), function () { al.splice(i, 1); store.set('vayora_alerts', al); renderLists(); })); });
  }
  var prof = store.get('vayora_profile', {});
  if (prof.name) $('profileName').value = prof.name; if (prof.email) $('profileEmail').value = prof.email;
  $('saveProfile').addEventListener('click', function () {
    store.set('vayora_profile', { name: $('profileName').value.trim(), email: $('profileEmail').value.trim() });
    $('profileStatus').textContent = t('acc_ok'); setTimeout(function () { $('profileStatus').textContent = ''; }, 2500);
  });
  $('saveCurrentTrip').addEventListener('click', function () {
    var r = currentRoute(); if (!r.from || !r.to) return; var tr = store.get('vayora_trips', []);
    tr.unshift({ from: r.from, to: r.to, depart: r.depart }); store.set('vayora_trips', tr.slice(0, 20)); renderLists();
  });
  $('createPriceAlert').addEventListener('click', function () {
    var r = currentRoute(); if (!r.from || !r.to) return; var al = store.get('vayora_alerts', []);
    al.unshift({ from: r.from, to: r.to, depart: r.depart }); store.set('vayora_alerts', al.slice(0, 20)); renderLists();
  });

  /* ===== لوحة المطارات ===== */
  function openBoard(code) {
    code = (code || '').trim().toLowerCase(); if (!/^[a-z]{3}$/.test(code)) return;
    window.open('https://www.flightradar24.com/data/airports/' + code, '_blank', 'noopener');
  }
  $('openAirportBoard').addEventListener('click', function () { openBoard($('airportCodeInput').value); });
  document.querySelectorAll('.airport-shortcuts [data-airport]').forEach(function (b) { b.addEventListener('click', function () { $('airportCodeInput').value = b.dataset.airport; openBoard(b.dataset.airport); }); });

  /* ===== دليل التأشيرات — قاعدة بيانات مفتوحة (Passport Index Dataset, MIT) ===== */
  var VSRC = ['passport-index-tidy-iso2.csv',
    'https://cdn.jsdelivr.net/gh/ilyankou/passport-index-dataset@master/passport-index-tidy-iso2.csv',
    'https://raw.githubusercontent.com/ilyankou/passport-index-dataset/master/passport-index-tidy-iso2.csv'];
  var OFFICIAL = { AE: ['u.ae', 'https://u.ae/en/information-and-services/visa-and-emirates-id'], TR: ['evisa.gov.tr', 'https://www.evisa.gov.tr/en/'],
    SA: ['visitsaudi.com', 'https://visa.visitsaudi.com/'], EG: ['visa2egypt.gov.eg', 'https://visa2egypt.gov.eg/'], GB: ['gov.uk — Check UK visa', 'https://www.gov.uk/check-uk-visa'] };
  var visaMap = null, visaLoading = null;
  function parseVisa(txt) {
    var m = {}, n = 0, lines = txt.split(/\r?\n/);
    for (var i = 1; i < lines.length; i++) { var c = lines[i].split(','); if (c.length >= 3) { m[c[0].trim().toUpperCase() + c[1].trim().toUpperCase()] = c.slice(2).join(',').trim().toLowerCase(); n++; } }
    return n > 5000 ? m : null;
  }
  function loadVisa() {
    if (visaMap) return Promise.resolve(visaMap);
    if (visaLoading) return visaLoading;
    var cached = store.get('vayora_visa', null);
    if (cached && cached.t && Date.now() - cached.t < 7 * 864e5 && cached.d) { var m = parseVisa(cached.d); if (m) { visaMap = m; return Promise.resolve(m); } }
    visaLoading = VSRC.reduce(function (p, url) {
      return p.then(function (m) {
        if (m) return m;
        return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
          .then(function (txt) { var mm = parseVisa(txt); if (mm) { store.set('vayora_visa', { t: Date.now(), d: txt }); } return mm; }).catch(function () { return null; });
      });
    }, Promise.resolve(null)).then(function (m) { visaMap = m; visaLoading = null; if (m) buildVisaSelects(); return m; });
    return visaLoading;
  }
  function visaStatus(v) {
    if (v == null) return ['unk', t('vs_unk')];
    if (/^\d+$/.test(v) && v !== '0') return ['free', t('vs_free'), t('vs_days').replace('%s', v)];
    if (v === '-1') return ['same', t('vs_same')];
    if (/visa free/.test(v)) return ['free', t('vs_free0')];
    if (/arrival/.test(v)) return ['voa', t('vs_voa')];
    if (/e-?visa/.test(v)) return ['ev', t('vs_ev')];
    if (v === 'eta') return ['ev', t('vs_eta')];
    if (/required/.test(v)) return ['req', t('vs_req')];
    if (/no admission|ban/.test(v)) return ['no', t('vs_no')];
    return ['unk', t('vs_unk')];
  }
  var NOT_COUNTRY = { EU: 1, UN: 1, EZ: 1, QO: 1, ZZ: 1, XA: 1, XB: 1, AC: 1, CP: 1, DG: 1, EA: 1, IC: 1, TA: 1 };
  function buildVisaSelects() {
    var dn = null; try { dn = new Intl.DisplayNames([LOC[LANGS[li()]]], { type: 'region' }); } catch (e) {}
    var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', list = [], have = {};
    if (visaMap) Object.keys(visaMap).forEach(function (k) { have[k.slice(0, 2)] = 1; have[k.slice(2, 4)] = 1; });
    if (dn) for (var i = 0; i < 26; i++) for (var j = 0; j < 26; j++) {
      var c = A[i] + A[j]; if (NOT_COUNTRY[c]) continue; if (visaMap && !have[c]) continue;
      var nm; try { nm = dn.of(c); } catch (e) { continue; } if (nm && nm !== c) list.push([c, nm]);
    }
    list.sort(function (a, b) { return a[1].localeCompare(b[1], LOC[LANGS[li()]]); });
    [['visaNationality', 'v_pick_n'], ['visaDestination', 'v_pick_d']].forEach(function (x) {
      var sel = $(x[0]), prev = sel.value; sel.textContent = '';
      var o0 = document.createElement('option'); o0.value = ''; o0.textContent = t(x[1]); sel.appendChild(o0);
      list.forEach(function (r) { var o = document.createElement('option'); o.value = r[0]; o.textContent = r[1]; sel.appendChild(o); });
      if (prev) sel.value = prev;
    });
  }
  $('checkVisaGuide').addEventListener('click', function () {
    var n = $('visaNationality').value, d = $('visaDestination').value, out = $('visaGuidanceResult'); out.textContent = '';
    if (!n || !d) { out.textContent = t('v_need'); return; }
    out.appendChild(el('div', null, t('vs_load')));
    loadVisa().then(function (m) {
      out.textContent = '';
      var h = el('div', 'vv-card');
      h.appendChild(el('h4', null, $('visaNationality').selectedOptions[0].text + ' → ' + $('visaDestination').selectedOptions[0].text));
      if (m) {
        var st = visaStatus(n === d ? '-1' : m[n + d]);
        h.appendChild(el('span', 'vv-badge vv-' + st[0], st[1]));
        if (st[2]) h.appendChild(el('p', 'vz-hint', st[2]));
        h.appendChild(el('p', 'vz-hint', t('vs_note')));
        h.appendChild(el('p', 'vz-hint', t('vs_src')));
      } else h.appendChild(el('p', 'vz-hint', t('vs_fail')));
      var offs = el('div', 'vv-links'); offs.appendChild(el('b', null, t('vs_off')));
      var links = [['IATA Travel Centre', 'https://www.iatatravelcentre.com/']]; if (OFFICIAL[d]) links.unshift(OFFICIAL[d]);
      links.forEach(function (l) { offs.appendChild(link('↗ ' + l[0], l[1], 'vz-link')); });
      h.appendChild(offs); out.appendChild(h);
    });
  });

  /* ===== اللغة والتشغيل ===== */
  function refreshAll() {
    applyT(); buildMonths(); renderCalendar(); renderCompare(); renderLists(); drawChips(); buildVisaSelects(); updatePrice();
    $('vzResult').textContent = ''; $('visaGuidanceResult').textContent = ''; if (map) drawMarkers();
  }
  if (typeof window.applyLanguage === 'function') {
    var orig = window.applyLanguage;
    window.applyLanguage = function () { var r = orig.apply(this, arguments); try { refreshAll(); } catch (e) {} return r; };
  }
  var last = '';
  setInterval(function () {
    var r = currentRoute(), key = [r.from, r.to, r.depart, ($('currency') || {}).value].join('|');
    if (key === last) return; last = key;
    if (r.from.length === 3) $('calendarFrom').value = r.from;
    if (r.to.length === 3) $('calendarTo').value = r.to;
    renderCompare(); if (!$('vzSheet').hidden) { renderCalendar(); if (map) drawMarkers(); }
  }, 1000);
  refreshAll();
  setTimeout(function () { loadVisa(); }, 2500);
})();
