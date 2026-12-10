(function () {
      var script = document.createElement("script");
      script.async = 1;
      script.setAttribute("data-cmp-ab","2");
      script.src = 'https://emrldco.com/NjExOTgx.js?t=611981';
      document.head.appendChild(script);
  })();

/* ---- Next original inline script ---- */

const AFFILIATE_MARKER = "611981";
const KLOOK_AFFILIATE_URL = "https://klook.tpk.ro/rcsF8Ubp";
const AIRHELP_AFFILIATE_URL = "https://airhelp.tpk.ro/gZY8mZiq";
const GLOBAL_AIRPORTS_JSON_URL = "https://raw.githubusercontent.com/mwgg/Airports/master/airports.json";
const GLOBAL_CACHE_KEY = "vayora_global_airports_v2";
const GLOBAL_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const WEATHER_CACHE_TTL = 15 * 60 * 1000;

const I18N = {
  ar:{
    dir:"rtl", logoSub:"ڤايورا اختر رحلتك بذكاء", themeSys:"🌓 تلقائي", themeDark:"🌙 داكن", themeLight:"☀️ فاتح",
    eyebrow:"ڤايورا اختر رحلتك بذكاء", heroH1:"العالم أقرب مما تتخيّل",
    heroP:"طيران، فنادق وأنشطة Klook، وتعويضات تأخر الرحلات AirHelp في مكان واحد.",
    heroCta:"✦ مساعد Vayora الذكي",
    cardFrom:"من", cardTo:"إلى", cardTagLbl:"شعارنا", cardTagVal:"ڤايورا اختر رحلتك بذكاء",
    popOpen:"الوجهات الشائعة ▾", popClose:"إخفاء الوجهات ▴", popTitle:"المدن والمطارات الأكثر طلباً:",
    targetTo:"إلى: الوجهة ⇄", targetFrom:"من: الانطلاق ⇄",
    tabFlight:"✈ الطيران", klookQuick:"🎟️ الأنشطة وعروض Klook", tabHotel:"⌂ الفنادق (Klook)",
    extraSvcLbl:"خدمات السفر المكملة المعتمدة:",
    svcKlook:"🎟️ فنادق وأنشطة Klook", svcAirhelp:"⚖️ تعويض تأخر الرحلات AirHelp",
    round:"ذهاب وإياب", oneway:"ذهاب فقط",
    geoPrompt:"اضغط لتمكين الموقع واكتشاف أقرب مطار",
    geoHotelPrompt:"مكّن الموقع لعرض أقرب الفنادق إلى مكانك الحالي تلقائياً",
    geoDetecting:"جاري طلب إذن الموقع وتحديد أقرب نقطة...",
    geoFound:(ap,dist)=>`تم تفعيل الموقع ✓ الأقرب (${dist} كم): ${ap}`,
    geoHotelFound:(city,dist)=>`تم تفعيل الموقع ✓ أقرب وجهة فنادق (${dist} كم): ${city}`,
    geoDenied:"تم رفض إذن الموقع من المتصفح — يرجى السماح بالموقع من إعدادات المتصفح أو البحث يدوياً.",
    geoFallback:(ap)=>`تعذر تحديد GPS بدقة — الافتراضي: ${ap}`,
    geoBtn:"📍 تفعيل الموقع (أقرب مطار)",
    geoHotelBtn:"📍 تفعيل الموقع (أقرب الفنادق)",
    fromLbl:"المغادرة من (أقرب مطار أو ابحث في أي دولة)",
    toLbl:"الوجهة إلى (اختر دولة لعرض مطاراتها أو ابحث)",
    airportsOfCountry:(cn)=>`مطارات ${cn}:`, allWorldHeader:"دول ومطارات العالم (+185 مطاراً مدمجاً):",
    stripTitle:"أسعار تقريبية للأيام المجاورة للتاريخ المختار",
    departLbl:"تاريخ الذهاب", returnLbl:"تاريخ العودة", paxLbl:"المسافرون والدرجة",
    paxOpts:[
      ["1-Y","1 مسافر · سياحية"],["2-Y","2 مسافرين · سياحية"],["3-Y","3 مسافرين · سياحية"],
      ["4-Y","4 مسافرين · سياحية"],["5-Y","5 مسافرين · سياحية"],["custom-Y","أكثر من 5 · سياحية"],
      ["1-C","1 مسافر · أعمال"],["2-C","2 مسافرين · أعمال"]
    ],
    fSparkTitle:"مخطط أعمدة أسعار الطيران", fSpan14:"14 يوم", fSpan30:"30 يوم",
    bestFlightDayBtn:(lbl,price)=>`★ أرخص يوم: ${lbl} · ${price}`,
    hSparkTitle:"مخطط أعمدة أسعار الفنادق", hSpan14:"14 ليلة", hSpan30:"30 ليلة",
    bestHotelNightBtn:(lbl,price)=>`★ أرخص ليلة: ${lbl} · ${price}`,
    legSelected:"المختار", legCheapest:"الأرخص",
    searchFlights:"ابحث عن الرحلات",
    upsellTitle:(city)=>`استكشف عروض الإقامة والأنشطة في ${city}`,
    upsellDesc:(ci,co)=>`افتح Klook لتصفح الخيارات والأنشطة المتاحة (${ci} ← ${co}) بضغطة واحدة.`,
    upsellBtn:(city)=>`تصفح Klook لوجهة ${city} ←`, upsellFill:"تعديل في تبويب الفنادق",
    hotelCityLbl:"المدينة أو الوجهة الفندقية", checkinLbl:"تاريخ الوصول (تسجيل الدخول)", checkoutLbl:"تاريخ المغادرة (تسجيل الخروج)",
    roomsLbl:"عدد الغرف", roomLabel:(n)=>n===1?"1 غرفة":`${n} غرف`,
    guestsLbl:"عدد البالغين", guestLabel:(n)=>n===1?"1 بالغ":`${n} بالغين`,
    kidsQ:"هل يوجد أطفال؟", yesBtn:"نعم", noBtn:"لا", kidsCountLbl:"عدد الأطفال:",
    hotelTransferNote:"يتم إرسال المدينة وتواريخ الوصول والمغادرة والغرف والبالغين والأطفال مباشرة إلى Klook ونسخ الملخص للحافظة.",
    hotelTransferred:(txt)=>`تم نقل التفاصيل إلى Klook: ${txt} (تم النسخ للحافظة أيضاً ✓)`,
    searchHotels:"ابحث عن الفنادق في Klook (مع نقل التفاصيل)",
    popSecH2:"وجهات ومسارات شائعة", popSecP:"اختر مساراً لتعبئة البحث فوراً", selectRoute:"اختيار المسار ←",
    footer:"ڤايورا اختر رحلتك بذكاء",
    statsTitle:"إحصائيات الزوار (خاص بك)", statsTotal:"إجمالي الزيارات", statsToday:"زيارات اليوم", statsNow:"نشط الآن",
    daysShort:["أحد","إثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"],
    monthsShort:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
    errEnterCity:"يرجى إدخال الدولة أو المدينة أو رمز المطار.",
    errUnknownCity:"يرجى اختيار مطار/مدينة من القائمة أو رمز مطار من 3 أحرف.",
    errSameCity:"يرجى اختيار مطارين مختلفين.",
    errReturnDate:"تاريخ العودة يجب أن يكون بعد تاريخ الذهاب.",
    errCheckoutDate:"تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول.",
    wLive:"مباشر", wEst:"تقديري", wLoading:"جاري التحديث...",
    wDesc:(code)=>({
      0:"صحو ومشمس",1:"غالبًا صافٍ",2:"غائم جزئيًا",3:"غائم كليًا",
      45:"ضباب",48:"ضباب متجمد",51:"رذاذ خفيف",53:"رذاذ معتدل",55:"رذاذ كثيف",
      61:"أمطار خفيفة",63:"أمطار معتدلة",65:"أمطار غزيرة",71:"ثلوج خفيفة",73:"ثلوج معتدلة",75:"ثلوج كثيفة",
      80:"زخات مطرية",81:"زخات متوسطة",82:"زخات غزيرة",95:"عاصفة رعدية"
    }[code] || "معتدل"),
    wIcon:(code)=>code===0?"☀️":code<=2?"⛅":code===3?"☁️":(code===45||code===48)?"🌫️":(code>=71&&code<=75)?"❄️":code>=95?"⛈️":"🌧️"
  },
  en:{
    dir:"ltr", logoSub:"Vayora · Choose Smartly", themeSys:"🌓 System", themeDark:"🌙 Dark", themeLight:"☀️ Light",
    eyebrow:"VAYORA · CHOOSE YOUR TRIP SMARTLY", heroH1:"The world is closer than you think",
    heroP:"Flights, Klook stays & activities, and AirHelp flight delay claims in one place.",
    heroCta:"✦ Vayora Smart Assistant",
    cardFrom:"FROM", cardTo:"TO", cardTagLbl:"OUR TAGLINE", cardTagVal:"Vayora · Choose Smartly",
    popOpen:"Popular hubs ▾", popClose:"Hide hubs ▴", popTitle:"Most searched cities & airports:",
    targetTo:"To: Destination ⇄", targetFrom:"From: Origin ⇄",
    tabFlight:"✈ Flights", klookQuick:"🎟️ Klook Deals & Tours", tabHotel:"⌂ Hotels (Klook)",
    extraSvcLbl:"Verified travel partner services:",
    svcKlook:"🎟️ Klook Stays & Activities", svcAirhelp:"⚖️ AirHelp Flight Claims",
    round:"Round trip", oneway:"One way",
    geoPrompt:"Enable location to find your nearest airport",
    geoHotelPrompt:"Enable location to automatically select nearest hotels",
    geoDetecting:"Requesting location permission & finding nearest point...",
    geoFound:(ap,dist)=>`Location enabled ✓ Nearest (${dist} km): ${ap}`,
    geoHotelFound:(city,dist)=>`Location enabled ✓ Nearest hotel city (${dist} km): ${city}`,
    geoDenied:"Location permission denied by browser — enable it in site settings or search manually.",
    geoFallback:(ap)=>`GPS unavailable — default: ${ap}`,
    geoBtn:"📍 Enable Location (Nearest Airport)",
    geoHotelBtn:"📍 Enable Location (Nearest Hotels)",
    fromLbl:"From (nearest airport or search any country)",
    toLbl:"To (pick a country to see its airports or search)",
    airportsOfCountry:(cn)=>`Airports in ${cn}:`, allWorldHeader:"World countries & airports (185+ built-in):",
    stripTitle:"Estimated fares around selected date", departLbl:"Departure", returnLbl:"Return", paxLbl:"Travelers & class",
    paxOpts:[
      ["1-Y","1 Traveler · Economy"],["2-Y","2 Travelers · Economy"],["3-Y","3 Travelers · Economy"],
      ["4-Y","4 Travelers · Economy"],["5-Y","5 Travelers · Economy"],["custom-Y","5+ (Custom) · Economy"],
      ["1-C","1 Traveler · Business"],["2-C","2 Travelers · Business"]
    ],
    fSparkTitle:"Flight Sparkline Bar Chart", fSpan14:"14 Days", fSpan30:"30 Days",
    bestFlightDayBtn:(lbl,price)=>`★ Cheapest day: ${lbl} · ${price}`,
    hSparkTitle:"Hotel Sparkline Bar Chart", hSpan14:"14 Nights", hSpan30:"30 Nights",
    bestHotelNightBtn:(lbl,price)=>`★ Cheapest night: ${lbl} · ${price}`,
    legSelected:"Selected", legCheapest:"Cheapest",
    searchFlights:"Search flights",
    upsellTitle:(city)=>`Explore stays & activities in ${city}`,
    upsellDesc:(ci,co)=>`Open Klook for ${ci} → ${co} travel options in one click.`,
    upsellBtn:(city)=>`Open Klook for ${city} →`, upsellFill:"Edit in Hotels tab",
    hotelCityLbl:"Hotel city or destination", checkinLbl:"Check-in date", checkoutLbl:"Check-out date",
    roomsLbl:"Rooms", roomLabel:(n)=>n===1?"1 Room":`${n} Rooms`,
    guestsLbl:"Adults", guestLabel:(n)=>n===1?"1 Adult":`${n} Adults`,
    kidsQ:"Any children?", yesBtn:"Yes", noBtn:"No", kidsCountLbl:"Children:",
    hotelTransferNote:"City, check-in/out dates, rooms, adults & children are passed directly to Klook and copied to clipboard.",
    hotelTransferred:(txt)=>`Details passed to Klook: ${txt} (Copied to clipboard ✓)`,
    searchHotels:"Search hotels on Klook (with details)",
    popSecH2:"Popular routes", popSecP:"Select a route to fill the search", selectRoute:"Select route →",
    footer:"Vayora · Choose your trip smartly",
    statsTitle:"Visitor Stats (Private)", statsTotal:"Total Visits", statsToday:"Today", statsNow:"Active Now",
    daysShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
    monthsShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    errEnterCity:"Please enter a country, city, or IATA code.",
    errUnknownCity:"Please choose from suggestions or enter a 3-letter IATA code.",
    errSameCity:"Please select two different airports.",
    errReturnDate:"Return date must be after departure date.",
    errCheckoutDate:"Check-out date must be after check-in date.",
    wLive:"LIVE", wEst:"EST", wLoading:"Updating...",
    wDesc:(code)=>({
      0:"Clear & sunny",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",
      45:"Foggy",48:"Rime fog",51:"Light drizzle",53:"Moderate drizzle",55:"Dense drizzle",
      61:"Light rain",63:"Moderate rain",65:"Heavy rain",71:"Light snow",73:"Moderate snow",75:"Heavy snow",
      80:"Rain showers",81:"Moderate showers",82:"Heavy showers",95:"Thunderstorm"
    }[code] || "Mild"),
    wIcon:(code)=>code===0?"☀️":code<=2?"⛅":code===3?"☁️":(code===45||code===48)?"🌫️":(code>=71&&code<=75)?"❄️":code>=95?"⛈️":"🌧️"
  },
  tr:{
    dir:"ltr", logoSub:"Vayora · Akıllı Seçim", themeSys:"🌓 Sistem", themeDark:"🌙 Koyu", themeLight:"☀️ Açık",
    eyebrow:"VAYORA · YOLCULUĞUNU AKILLICA SEÇ", heroH1:"Dünya düşündüğünden daha yakın",
    heroP:"Uçuşlar, Klook otel ve aktiviteleri ile AirHelp uçuş tazminatı tek yerde.",
    heroCta:"✦ Vayora Akıllı Asistan",
    cardFrom:"NEREDEN", cardTo:"NEREYE", cardTagLbl:"SLOGANIMIZ", cardTagVal:"Vayora · Akıllı Seçim",
    popOpen:"Popüler noktalar ▾", popClose:"Gizle ▴", popTitle:"En çok aranan şehirler ve havalimanları:",
    targetTo:"Nereye: Varış ⇄", targetFrom:"Nereden: Kalkış ⇄",
    tabFlight:"✈ Uçak", klookQuick:"🎟️ Klook Aktivite & Fırsat", tabHotel:"⌂ Oteller (Klook)",
    extraSvcLbl:"Onaylı seyahat partner hizmetleri:",
    svcKlook:"🎟️ Klook Konaklama & Aktivite", svcAirhelp:"⚖️ AirHelp Uçuş Tazminatı",
    round:"Gidiş-Dönüş", oneway:"Tek Yön",
    geoPrompt:"En yakın havalimanını bulmak için konumu etkinleştirin",
    geoHotelPrompt:"En yakın otelleri otomatik görmek için konumu etkinleştirin",
    geoDetecting:"Konum izni isteniyor ve en yakın nokta bulunuyor...",
    geoFound:(ap,dist)=>`Konum etkin ✓ En yakın (${dist} km): ${ap}`,
    geoHotelFound:(city,dist)=>`Konum etkin ✓ En yakın otel şehri (${dist} km): ${city}`,
    geoDenied:"Tarayıcı konum izni reddedildi — tarayıcı ayarlarından izin verin veya manuel arayın.",
    geoFallback:(ap)=>`GPS alınamadı — varsayılan: ${ap}`,
    geoBtn:"📍 Konumu Etkinleştir (En Yakın Havalimanı)",
    geoHotelBtn:"📍 Konumu Etkinleştir (En Yakın Oteller)",
    fromLbl:"Nereden (en yakın havalimanı veya ülke arayın)",
    toLbl:"Nereye (ülke seçin veya havalimanı arayın)",
    airportsOfCountry:(cn)=>`${cn} Havalimanları:`, allWorldHeader:"Dünya ülkeleri ve havalimanları (185+ kayıtlı):",
    stripTitle:"Seçilen tarih çevresindeki tahmini fiyatlar", departLbl:"Gidiş Tarihi", returnLbl:"Dönüş Tarihi", paxLbl:"Yolcular ve Sınıf",
    paxOpts:[
      ["1-Y","1 Yolcu · Ekonomi"],["2-Y","2 Yolcu · Ekonomi"],["3-Y","3 Yolcu · Ekonomi"],
      ["4-Y","4 Yolcu · Ekonomi"],["5-Y","5 Yolcu · Ekonomi"],["custom-Y","5+ (Özel) · Ekonomi"],
      ["1-C","1 Yolcu · Business"],["2-C","2 Yolcu · Business"]
    ],
    fSparkTitle:"Uçuş Sütun Fiyat Grafiği", fSpan14:"14 Gün", fSpan30:"30 Gün",
    bestFlightDayBtn:(lbl,price)=>`★ En ucuz gün: ${lbl} · ${price}`,
    hSparkTitle:"Otel Sütun Fiyat Grafiği", hSpan14:"14 Gece", hSpan30:"30 Gece",
    bestHotelNightBtn:(lbl,price)=>`★ En ucuz gece: ${lbl} · ${price}`,
    legSelected:"Seçili", legCheapest:"En Ucuz",
    searchFlights:"Uçuşları ara",
    upsellTitle:(city)=>`${city} konaklama ve Klook fırsatlarını keşfet`,
    upsellDesc:(ci,co)=>`${ci} → ${co} tarihleri için Klook seçeneklerini tek tıkla açın.`,
    upsellBtn:(city)=>`${city} için Klook'u Aç →`, upsellFill:"Oteller sekmesinde düzenle",
    hotelCityLbl:"Otel şehri veya destinasyon", checkinLbl:"Giriş tarihi", checkoutLbl:"Çıkış tarihi",
    roomsLbl:"Oda sayısı", roomLabel:(n)=>n===1?"1 Oda":`${n} Oda`,
    guestsLbl:"Yetişkin sayısı", guestLabel:(n)=>n===1?"1 Yetişkin":`${n} Yetişkin`,
    kidsQ:"Çocuk var mı?", yesBtn:"Evet", noBtn:"Hayır", kidsCountLbl:"Çocuk sayısı:",
    hotelTransferNote:"Şehir, giriş/çıkış tarihleri, oda, yetişkin ve çocuk bilgileri doğrudan Klook'a aktarılır ve panoya kopyalanır.",
    hotelTransferred:(txt)=>`Detaylar Klook'a aktarıldı: ${txt} (Panoya kopyalandı ✓)`,
    searchHotels:"Klook'ta Otel Ara (detaylarla)",
    popSecH2:"Popüler rotalar", popSecP:"Aramayı doldurmak için bir rota seçin", selectRoute:"Rotayı seç →",
    footer:"Vayora · Akıllıca seç",
    statsTitle:"Ziyaretçi İstatistikleri (Özel)", statsTotal:"Toplam Ziyaret", statsToday:"Bugün", statsNow:"Şu An Aktif",
    daysShort:["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"],
    monthsShort:["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"],
    errEnterCity:"Lütfen bir ülke, şehir veya havalimanı kodu girin.",
    errUnknownCity:"Lütfen listeden seçin veya 3 harfli IATA kodu girin.",
    errSameCity:"Lütfen iki farklı havalimanı seçin.",
    errReturnDate:"Dönüş tarihi gidiş tarihinden sonra olmalıdır.",
    errCheckoutDate:"Çıkış tarihi giriş tarihinden sonra olmalıdır.",
    wLive:"CANLI", wEst:"TAHMİNİ", wLoading:"Güncelleniyor...",
    wDesc:(code)=>({
      0:"Açık ve güneşli",1:"Çoğunlukla açık",2:"Parçalı bulutlu",3:"Çok bulutlu",
      45:"Sisli",48:"Kırağı sisi",51:"Hafif çiseleme",53:"Orta çiseleme",55:"Yoğun çiseleme",
      61:"Hafif yağmur",63:"Orta yağmur",65:"Şiddetli yağmur",71:"Hafif kar",73:"Orta kar",75:"Yoğun kar",
      80:"Sağanak yağış",81:"Orta sağanak",82:"Şiddetli sağanak",95:"Gök gürültülü fırtına"
    }[code] || "Ilıman"),
    wIcon:(code)=>code===0?"☀️":code<=2?"⛅":code===3?"☁️":(code===45||code===48)?"🌫️":(code>=71&&code<=75)?"❄️":code>=95?"⛈️":"🌧️"
  },
  fr:{
    dir:"ltr", logoSub:"Vayora · Choisissez Malin", themeSys:"🌓 Système", themeDark:"🌙 Sombre", themeLight:"☀️ Clair",
    eyebrow:"VAYORA · VOYAGEZ PLUS INTELLIGEMMENT", heroH1:"Le monde est plus proche que vous pensez",
    heroP:"Vols, séjours & activités Klook et indemnisations AirHelp en un seul endroit.",
    heroCta:"✦ Assistant intelligent Vayora",
    cardFrom:"DE", cardTo:"VERS", cardTagLbl:"NOTRE SLOGAN", cardTagVal:"Vayora · Choisissez Malin",
    popOpen:"Hubs populaires ▾", popClose:"Masquer ▴", popTitle:"Villes et aéroports les plus recherchés :",
    targetTo:"Vers : Destination ⇄", targetFrom:"De : Départ ⇄",
    tabFlight:"✈ Vols", klookQuick:"🎟️ Offres & Activités Klook", tabHotel:"⌂ Hôtels (Klook)",
    extraSvcLbl:"Services partenaires vérifiés :",
    svcKlook:"🎟️ Séjours & Activités Klook", svcAirhelp:"⚖️ Indemnisation AirHelp",
    round:"Aller-retour", oneway:"Aller simple",
    geoPrompt:"Activez la localisation pour trouver l'aéroport le plus proche",
    geoHotelPrompt:"Activez la localisation pour afficher les hôtels les plus proches",
    geoDetecting:"Demande d'autorisation GPS et recherche du point le plus proche...",
    geoFound:(ap,dist)=>`Position activée ✓ Le plus proche (${dist} km) : ${ap}`,
    geoHotelFound:(city,dist)=>`Position activée ✓ Ville hôtelière proche (${dist} km) : ${city}`,
    geoDenied:"Autorisation GPS refusée — activez-la dans les paramètres du navigateur ou cherchez manuellement.",
    geoFallback:(ap)=>`GPS indisponible — par défaut : ${ap}`,
    geoBtn:"📍 Activer la position (Aéroport proche)",
    geoHotelBtn:"📍 Activer la position (Hôtels proches)",
    fromLbl:"Départ de (aéroport proche ou recherche par pays)",
    toLbl:"Destination vers (choisissez un pays ou recherchez)",
    airportsOfCountry:(cn)=>`Aéroports en ${cn} :`, allWorldHeader:"Pays et aéroports du monde (185+ intégrés) :",
    stripTitle:"Tarifs estimés autour de la date choisie", departLbl:"Départ", returnLbl:"Retour", paxLbl:"Voyageurs et classe",
    paxOpts:[
      ["1-Y","1 Voyageur · Économique"],["2-Y","2 Voyageurs · Économique"],["3-Y","3 Voyageurs · Économique"],
      ["4-Y","4 Voyageurs · Économique"],["5-Y","5 Voyageurs · Économique"],["custom-Y","5+ (Autre) · Économique"],
      ["1-C","1 Voyageur · Affaires"],["2-C","2 Voyageurs · Affaires"]
    ],
    fSparkTitle:"Graphique en barres des vols", fSpan14:"14 Jours", fSpan30:"30 Jours",
    bestFlightDayBtn:(lbl,price)=>`★ Jour le moins cher : ${lbl} · ${price}`,
    hSparkTitle:"Graphique en barres des hôtels", hSpan14:"14 Nuits", hSpan30:"30 Nuits",
    bestHotelNightBtn:(lbl,price)=>`★ Nuit la moins chère : ${lbl} · ${price}`,
    legSelected:"Sélectionné", legCheapest:"Moins cher",
    searchFlights:"Rechercher des vols",
    upsellTitle:(city)=>`Découvrez les hébergements et activités à ${city}`,
    upsellDesc:(ci,co)=>`Ouvrez Klook pour voir les offres (${ci} → ${co}) en un clic.`,
    upsellBtn:(city)=>`Ouvrir Klook pour ${city} →`, upsellFill:"Modifier dans Hôtels",
    hotelCityLbl:"Ville ou destination hôtelière", checkinLbl:"Date d'arrivée", checkoutLbl:"Date de départ",
    roomsLbl:"Chambres", roomLabel:(n)=>n===1?"1 Chambre":`${n} Chambres`,
    guestsLbl:"Adultes", guestLabel:(n)=>n===1?"1 Adulte":`${n} Adultes`,
    kidsQ:"Y a-t-il des enfants ?", yesBtn:"Oui", noBtn:"Non", kidsCountLbl:"Enfants :",
    hotelTransferNote:"Ville, dates, chambres, adultes et enfants sont transmis directement à Klook et copiés.",
    hotelTransferred:(txt)=>`Détails transmis à Klook : ${txt} (Copié dans le presse-papiers ✓)`,
    searchHotels:"Rechercher sur Klook (avec détails)",
    popSecH2:"Itinéraires populaires", popSecP:"Sélectionnez un trajet pour remplir la recherche", selectRoute:"Choisir →",
    footer:"Vayora · Choisissez malin",
    statsTitle:"Statistiques Visiteurs (Privé)", statsTotal:"Visites totales", statsToday:"Aujourd'hui", statsNow:"En ligne",
    daysShort:["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"],
    monthsShort:["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Août","Sep","Oct","Nov","Déc"],
    errEnterCity:"Veuillez saisir un pays, une ville ou un code IATA.",
    errUnknownCity:"Veuillez choisir dans la liste ou saisir un code IATA à 3 lettres.",
    errSameCity:"Veuillez choisir deux aéroports différents.",
    errReturnDate:"La date de retour doit être après la date de départ.",
    errCheckoutDate:"La date de départ doit être après la date d'arrivée.",
    wLive:"DIRECT", wEst:"EST.", wLoading:"Mise à jour...",
    wDesc:(code)=>({
      0:"Ciel dégagé",1:"Plutôt dégagé",2:"Partiellement nuageux",3:"Couvert",
      45:"Brouillard",48:"Brouillard givrant",51:"Bruine légère",53:"Bruine modérée",55:"Bruine dense",
      61:"Pluie légère",63:"Pluie modérée",65:"Forte pluie",71:"Neige légère",73:"Neige modérée",75:"Forte neige",
      80:"Averses",81:"Averses modérées",82:"Fortes averses",95:"Orage"
    }[code] || "Doux"),
    wIcon:(code)=>code===0?"☀️":code<=2?"⛅":code===3?"☁️":(code===45||code===48)?"🌫️":(code>=71&&code<=75)?"❄️":code>=95?"⛈️":"🌧️"
  },
  ru:{
    dir:"ltr", logoSub:"Vayora · Умный выбор", themeSys:"🌓 Система", themeDark:"🌙 Тёмная", themeLight:"☀️ Светлая",
    eyebrow:"VAYORA · ПУТЕШЕСТВУЙТЕ С УМОМ", heroH1:"Мир ближе, чем кажется",
    heroP:"Авиабилеты, отели и активности Klook, а также компенсации AirHelp в одном месте.",
    heroCta:"✦ Умный помощник Vayora",
    cardFrom:"ОТКУДА", cardTo:"КУДА", cardTagLbl:"НАШ ДЕВИЗ", cardTagVal:"Vayora · Умный выбор",
    popOpen:"Популярные направления ▾", popClose:"Скрыть ▴", popTitle:"Самые популярные города и аэропорты:",
    targetTo:"Куда: Назначение ⇄", targetFrom:"Откуда: Вылет ⇄",
    tabFlight:"✈ Авиабилеты", klookQuick:"🎟️ Акции и туры Klook", tabHotel:"⌂ Отели (Klook)",
    extraSvcLbl:"Проверенные сервисы партнёров:",
    svcKlook:"🎟️ Отели и туры Klook", svcAirhelp:"⚖️ Компенсации AirHelp",
    round:"Туда и обратно", oneway:"В одну сторону",
    geoPrompt:"Включите геолокацию, чтобы найти ближайший аэропорт",
    geoHotelPrompt:"Включите геолокацию для автопоиска ближайших отелей",
    geoDetecting:"Запрос геолокации и поиск ближайшей точки...",
    geoFound:(ap,dist)=>`Геолокация включена ✓ Ближайший (${dist} км): ${ap}`,
    geoHotelFound:(city,dist)=>`Геолокация включена ✓ Ближайший город (${dist} км): ${city}`,
    geoDenied:"Доступ к геолокации запрещён браузером — разрешите в настройках или введите вручную.",
    geoFallback:(ap)=>`GPS недоступен — по умолчанию: ${ap}`,
    geoBtn:"📍 Включить геолокацию (Аэропорт)",
    geoHotelBtn:"📍 Включить геолокацию (Отели)",
    fromLbl:"Откуда (ближайший аэропорт или поиск по стране)",
    toLbl:"Куда (выберите страну или введите аэропорт)",
    airportsOfCountry:(cn)=>`Аэропорты (${cn}):`, allWorldHeader:"Страны и аэропорты мира (185+ встроенных):",
    stripTitle:"Ориентировочные цены на соседние даты", departLbl:"Вылет", returnLbl:"Обратно", paxLbl:"Пассажиры и класс",
    paxOpts:[
      ["1-Y","1 Пассажир · Эконом"],["2-Y","2 Пассажира · Эконом"],["3-Y","3 Пассажира · Эконом"],
      ["4-Y","4 Пассажира · Эконом"],["5-Y","5 Пассажиров · Эконом"],["custom-Y","5+ (Своё) · Эконом"],
      ["1-C","1 Пассажир · Бизнес"],["2-C","2 Пассажира · Бизнес"]
    ],
    fSparkTitle:"Столбчатый график цен на рейсы", fSpan14:"14 Дней", fSpan30:"30 Дней",
    bestFlightDayBtn:(lbl,price)=>`★ Дешевле всего: ${lbl} · ${price}`,
    hSparkTitle:"Столбчатый график цен на отели", hSpan14:"14 Ночей", hSpan30:"30 Ночей",
    bestHotelNightBtn:(lbl,price)=>`★ Дешевле всего: ${lbl} · ${price}`,
    legSelected:"Выбрано", legCheapest:"Дешевле",
    searchFlights:"Найти рейсы",
    upsellTitle:(city)=>`Отели и экскурсии Klook в городе ${city}`,
    upsellDesc:(ci,co)=>`Откройте Klook для просмотра вариантов (${ci} → ${co}) в один клик.`,
    upsellBtn:(city)=>`Открыть Klook для ${city} →`, upsellFill:"Изменить во вкладке Отели",
    hotelCityLbl:"Город или направление отеля", checkinLbl:"Дата заезда", checkoutLbl:"Дата выезда",
    roomsLbl:"Номера", roomLabel:(n)=>n===1?"1 Номер":`${n} Номера`,
    guestsLbl:"Взрослые", guestLabel:(n)=>n===1?"1 Взрослый":`${n} Взрослых`,
    kidsQ:"Есть ли дети?", yesBtn:"Да", noBtn:"Нет", kidsCountLbl:"Детей:",
    hotelTransferNote:"Город, даты, номера, взрослые и дети передаются напрямую в Klook и копируются в буфер.",
    hotelTransferred:(txt)=>`Данные переданы в Klook: ${txt} (Скопировано в буфер ✓)`,
    searchHotels:"Найти отели на Klook (с деталями)",
    popSecH2:"Популярные маршруты", popSecP:"Выберите маршрут для быстрого заполнения", selectRoute:"Выбрать →",
    footer:"Vayora · Выбирайте с умом",
    statsTitle:"Статистика посетителей (Лично)", statsTotal:"Всего визитов", statsToday:"Сегодня", statsNow:"Сейчас онлайн",
    daysShort:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"],
    monthsShort:["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"],
    errEnterCity:"Введите страну, город или код IATA.",
    errUnknownCity:"Выберите из списка или введите 3-буквенный код IATA.",
    errSameCity:"Выберите два разных аэропорта.",
    errReturnDate:"Дата возвращения должна быть позже даты вылета.",
    errCheckoutDate:"Дата выезда должна быть позже даты заезда.",
    wLive:"ОНЛАЙН", wEst:"ОЦЕНКА", wLoading:"Обновление...",
    wDesc:(code)=>({
      0:"Ясно и солнечно",1:"Преимущественно ясно",2:"Переменная облачность",3:"Пасмурно",
      45:"Туман",48:"Изморозь",51:"Лёгкая морось",53:"Умеренная морось",55:"Сильная морось",
      61:"Небольшой дождь",63:"Умеренный дождь",65:"Сильный дождь",71:"Небольшой снег",73:"Умеренный снег",75:"Сильный снег",
      80:"Ливень",81:"Умеренный ливень",82:"Сильный ливень",95:"Гроза"
    }[code] || "Умеренно"),
    wIcon:(code)=>code===0?"☀️":code<=2?"⛅":code===3?"☁️":(code===45||code===48)?"🌫️":(code>=71&&code<=75)?"❄️":code>=95?"⛈️":"🌧️"
  },
  zh:{
    dir:"ltr", logoSub:"Vayora · 智选旅程", themeSys:"🌓 跟随系统", themeDark:"🌙 深色", themeLight:"☀️ 浅色",
    eyebrow:"VAYORA · 智选您的每一程", heroH1:"世界比你想象的更近一步",
    heroP:"一站式查询机票、Klook 住宿与活动，以及 AirHelp 航班延误理赔。",
    heroCta:"✦ Vayora 智能助手",
    cardFrom:"出发地", cardTo:"目的地", cardTagLbl:"品牌理念", cardTagVal:"Vayora · 智选旅程",
    popOpen:"热门枢纽 ▾", popClose:"收起枢纽 ▴", popTitle:"热门搜索城市与机场：",
    targetTo:"设为：目的地 ⇄", targetFrom:"设为：出发地 ⇄",
    tabFlight:"✈ 机票", klookQuick:"🎟️ Klook 活动与优惠", tabHotel:"⌂ 酒店（Klook）",
    extraSvcLbl:"已接入旅行合作伙伴服务：",
    svcKlook:"🎟️ Klook 住宿与活动", svcAirhelp:"⚖️ AirHelp 航班理赔",
    round:"往返", oneway:"单程",
    geoPrompt:"开启定位以自动查找最近机场",
    geoHotelPrompt:"开启定位以自动匹配附近酒店城市",
    geoDetecting:"正在请求定位权限并查找最近地点...",
    geoFound:(ap,dist)=>`定位已开启 ✓ 最近机场 (${dist} km)：${ap}`,
    geoHotelFound:(city,dist)=>`定位已开启 ✓ 最近酒店城市 (${dist} km)：${city}`,
    geoDenied:"浏览器已拒绝定位权限 — 请在浏览器设置中允许定位或手动输入。",
    geoFallback:(ap)=>`无法获取 GPS — 默认：${ap}`,
    geoBtn:"📍 开启定位（最近机场）",
    geoHotelBtn:"📍 开启定位（附近酒店）",
    fromLbl:"出发地（最近机场或搜索任意国家）",
    toLbl:"目的地（选择国家查看机场或直接搜索）",
    airportsOfCountry:(cn)=>`${cn} 机场列表：`, allWorldHeader:"全球国家与机场（内置 185+ 机场）：",
    stripTitle:"所选日期前后预估票价", departLbl:"出发日期", returnLbl:"返程日期", paxLbl:"乘客与舱位",
    paxOpts:[
      ["1-Y","1位乘客 · 经济舱"],["2-Y","2位乘客 · 经济舱"],["3-Y","3位乘客 · 经济舱"],
      ["4-Y","4位乘客 · 经济舱"],["5-Y","5位乘客 · 经济舱"],["custom-Y","5位以上 · 经济舱"],
      ["1-C","1位乘客 · 商务舱"],["2-C","2位乘客 · 商务舱"]
    ],
    fSparkTitle:"航班价格柱状图", fSpan14:"14天", fSpan30:"30天",
    bestFlightDayBtn:(lbl,price)=>`★ 最便宜出发日：${lbl} · ${price}`,
    hSparkTitle:"酒店价格柱状图", hSpan14:"14晚", hSpan30:"30晚",
    bestHotelNightBtn:(lbl,price)=>`★ 最便宜入住晚：${lbl} · ${price}`,
    legSelected:"已选", legCheapest:"最便宜",
    searchFlights:"搜索航班",
    upsellTitle:(city)=>`探索 ${city} 的住宿与 Klook 活动优惠`,
    upsellDesc:(ci,co)=>`一键打开 Klook 查看（${ci} → ${co}）旅行精选。`,
    upsellBtn:(city)=>`打开 ${city} Klook 优惠 →`, upsellFill:"在酒店标签页修改",
    hotelCityLbl:"酒店城市或目的地", checkinLbl:"入住日期", checkoutLbl:"退房日期",
    roomsLbl:"房间数量", roomLabel:(n)=>`${n} 间房`,
    guestsLbl:"成人数量", guestLabel:(n)=>`${n} 位成人`,
    kidsQ:"是否有儿童？", yesBtn:"是", noBtn:"否", kidsCountLbl:"儿童人数：",
    hotelTransferNote:"城市、入住/退房日期、房间、成人与儿童人数将直接传递至 Klook 并复制到剪贴板。",
    hotelTransferred:(txt)=>`已将详情传递至 Klook：${txt}（已复制到剪贴板 ✓）`,
    searchHotels:"在 Klook 搜索酒店（自动传递详情）",
    popSecH2:"热门航线", popSecP:"点击航线立即填入搜索框", selectRoute:"选择航线 →",
    footer:"Vayora · 智选您的每一程",
    statsTitle:"访客统计（仅限站长）", statsTotal:"总访问量", statsToday:"今日访问", statsNow:"当前在线",
    daysShort:["周日","周一","周二","周三","周四","周五","周六"],
    monthsShort:["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"],
    errEnterCity:"请输入国家、城市或机场三字码。",
    errUnknownCity:"请从下拉列表中选择或输入3位机场代码。",
    errSameCity:"请选择两个不同的机场。",
    errReturnDate:"返程日期必须晚于出发日期。",
    errCheckoutDate:"退房日期必须晚于入住日期。",
    wLive:"实时", wEst:"预估", wLoading:"更新中...",
    wDesc:(code)=>({
      0:"晴朗",1:"大部晴朗",2:"多云",3:"阴天",
      45:"有雾",48:"冻雾",51:"小毛毛雨",53:"中毛毛雨",55:"浓毛毛雨",
      61:"小雨",63:"中雨",65:"大雨",71:"小雪",73:"中雪",75:"大雪",
      80:"阵雨",81:"中阵雨",82:"大阵雨",95:"雷暴"
    }[code] || "温和"),
    wIcon:(code)=>code===0?"☀️":code<=2?"⛅":code===3?"☁️":(code===45||code===48)?"🌫️":(code>=71&&code<=75)?"❄️":code>=95?"⛈️":"🌧️"
  }
};

const WORLD_COUNTRIES = [
  { cc:"TR", ar:"تركيا", en:"Turkey", tr:"Türkiye", fr:"Turquie", ru:"Турция", zh:"土耳其", airports:[
    {code:"IST", lat:41.2753, lon:28.7519, ar:"مطار إسطنبول", en:"Istanbul Airport", tr:"İstanbul Havalimanı", fr:"Aéroport d'Istanbul", ru:"Аэропорт Стамбул", zh:"伊斯坦布尔机场", cityAr:"إسطنبول", cityEn:"Istanbul", cityTr:"İstanbul", cityFr:"Istanbul", cityRu:"Стамбул", cityZh:"伊斯坦布尔", temp:12, icon:"⛅", w:{ar:"غائم جزئياً",en:"Partly Cloudy"}, base:115, hotelBase:92},
    {code:"SAW", lat:40.8986, lon:29.3092, ar:"مطار صبيحة كوكجن", en:"Sabiha Gökçen", tr:"Sabiha Gökçen Havalimanı", fr:"Istanbul Sabiha Gökçen", ru:"Стамбул Сабиха Гёкчен", zh:"萨比哈·格克琴机场", cityAr:"إسطنبول", cityEn:"Istanbul", cityTr:"İstanbul", cityFr:"Istanbul", cityRu:"Стамбул", cityZh:"伊斯坦布尔", temp:12, icon:"⛅", w:{ar:"غائم جزئياً",en:"Partly Cloudy"}, base:105, hotelBase:85},
    {code:"ESB", lat:40.1281, lon:32.9951, ar:"مطار إيسنبوغا (أنقرة)", en:"Ankara Esenboğa", tr:"Ankara Esenboğa", fr:"Ankara Esenboğa", ru:"Анкара Эсенбога", zh:"安卡拉埃森博阿机场", cityAr:"أنقرة", cityEn:"Ankara", cityTr:"Ankara", cityFr:"Ankara", cityRu:"Анкара", cityZh:"安卡拉", temp:7, icon:"⛅", w:{ar:"بارد صحو",en:"Cool & Clear"}, base:85, hotelBase:72},
    {code:"AYT", lat:36.8987, lon:30.8005, ar:"مطار أنطاليا", en:"Antalya Airport", tr:"Antalya Havalimanı", fr:"Aéroport d'Antalya", ru:"Аэропорт Анталья", zh:"安塔利亚机场", cityAr:"أنطاليا", cityEn:"Antalya", cityTr:"Antalya", cityFr:"Antalya", cityRu:"Анталья", cityZh:"安塔利亚", temp:17, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:92, hotelBase:88},
    {code:"ADB", lat:38.2924, lon:27.1570, ar:"مطار عدنان مندريس (إزمير)", en:"Izmir Adnan Menderes", tr:"İzmir Adnan Menderes", fr:"Izmir Adnan Menderes", ru:"Измир Аднан Мендерес", zh:"伊兹密尔机场", cityAr:"إزمير", cityEn:"Izmir", cityTr:"İzmir", cityFr:"Izmir", cityRu:"Измир", cityZh:"伊兹密尔", temp:15, icon:"🌤️", w:{ar:"معتدل",en:"Mild"}, base:88, hotelBase:78},
    {code:"TZX", lat:40.9951, lon:39.7897, ar:"مطار طرابزون", en:"Trabzon Airport", tr:"Trabzon Havalimanı", fr:"Aéroport de Trabzon", ru:"Аэропорт Трабзон", zh:"特拉布宗机场", cityAr:"طرابزون", cityEn:"Trabzon", cityTr:"Trabzon", cityFr:"Trabzon", cityRu:"Трабзон", cityZh:"特拉布宗", temp:11, icon:"🌧️", w:{ar:"غائم",en:"Cloudy"}, base:95, hotelBase:76}
  ]},
  { cc:"AE", ar:"الإمارات", en:"United Arab Emirates", tr:"Birleşik Arap Emirlikleri", fr:"Émirats arabes unis", ru:"ОАЭ", zh:"阿联酋", airports:[
    {code:"DXB", lat:25.2532, lon:55.3657, ar:"مطار دبي الدولي", en:"Dubai International", tr:"Dubai Uluslararası", fr:"Dubaï International", ru:"Дубай Международный", zh:"迪拜国际机场", cityAr:"دبي", cityEn:"Dubai", cityTr:"Dubai", cityFr:"Dubaï", cityRu:"Дубай", cityZh:"迪拜", temp:27, icon:"☀️", w:{ar:"مشمس دافئ",en:"Sunny & Warm"}, base:145, hotelBase:135},
    {code:"AUH", lat:24.4330, lon:54.6511, ar:"مطار أبوظبي الدولي", en:"Abu Dhabi International", tr:"Abu Dabi Uluslararası", fr:"Abou Dabi International", ru:"Абу-Даби Международный", zh:"阿布扎比国际机场", cityAr:"أبوظبي", cityEn:"Abu Dhabi", cityTr:"Abu Dabi", cityFr:"Abou Dabi", cityRu:"Абу-Даби", cityZh:"阿布扎比", temp:26, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:140, hotelBase:125},
    {code:"SHJ", lat:25.3286, lon:55.5172, ar:"مطار الشارقة الدولي", en:"Sharjah International", tr:"Şarika Uluslararası", fr:"Charjah International", ru:"Шарджа Международный", zh:"沙迦国际机场", cityAr:"الشارقة", cityEn:"Sharjah", cityTr:"Şarika", cityFr:"Charjah", cityRu:"Шарджа", cityZh:"沙迦", temp:27, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:125, hotelBase:88}
  ]},
  { cc:"SA", ar:"السعودية", en:"Saudi Arabia", tr:"Suudi Arabistan", fr:"Arabie saoudite", ru:"Саудовская Аравия", zh:"沙特阿拉伯", airports:[
    {code:"RUH", lat:24.9576, lon:46.6988, ar:"مطار الملك خالد (الرياض)", en:"Riyadh King Khalid", tr:"Riyad Kral Halid", fr:"Riyad Roi Khaled", ru:"Эр-Рияд Король Халид", zh:"利雅得哈立德国王机场", cityAr:"الرياض", cityEn:"Riyadh", cityTr:"Riyad", cityFr:"Riyad", cityRu:"Эр-Рияд", cityZh:"利雅得", temp:22, icon:"☀️", w:{ar:"صحو",en:"Clear"}, base:135, hotelBase:128},
    {code:"JED", lat:21.6796, lon:39.1565, ar:"مطار الملك عبدالعزيز (جدة)", en:"Jeddah King Abdulaziz", tr:"Cidde Kral Abdülaziz", fr:"Djeddah Roi Abdelaziz", ru:"Джидда Король Абдул-Азиз", zh:"吉达阿卜杜勒-阿齐兹国王机场", cityAr:"جدة", cityEn:"Jeddah", cityTr:"Cidde", cityFr:"Djeddah", cityRu:"Джидда", cityZh:"吉达", temp:28, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:130, hotelBase:112},
    {code:"MED", lat:24.5534, lon:39.7051, ar:"مطار المدينة المنورة", en:"Madinah Airport", tr:"Medine Havalimanı", fr:"Aéroport de Médine", ru:"Аэропорт Медина", zh:"麦地那机场", cityAr:"المدينة", cityEn:"Madinah", cityTr:"Medine", cityFr:"Médine", cityRu:"Медина", cityZh:"麦地那", temp:24, icon:"🌤️", w:{ar:"معتدل",en:"Mild"}, base:132, hotelBase:118}
  ]},
  { cc:"PK", ar:"باكستان", en:"Pakistan", tr:"Pakistan", fr:"Pakistan", ru:"Пакистан", zh:"巴基斯坦", airports:[
    {code:"LHE", lat:31.5216, lon:74.4036, ar:"مطار علامة إقبال الدولي (لاهور)", en:"Lahore Allama Iqbal", tr:"Lahor Allama İkbal", fr:"Lahore Allama Iqbal", ru:"Лахор Аллама Икбал", zh:"拉合尔国际机场", cityAr:"لاهور", cityEn:"Lahore", cityTr:"Lahor", cityFr:"Lahore", cityRu:"Лахор", cityZh:"拉合尔", temp:21, icon:"☀️", w:{ar:"صحو",en:"Clear"}, base:165, hotelBase:68},
    {code:"KHI", lat:24.9065, lon:67.1609, ar:"مطار جناح الدولي (كراتشي)", en:"Karachi Jinnah", tr:"Karaçi Cinnah", fr:"Karachi Jinnah", ru:"Карачи Джинна", zh:"卡拉奇真纳国际机场", cityAr:"كراتشي", cityEn:"Karachi", cityTr:"Karaçi", cityFr:"Karachi", cityRu:"Карачи", cityZh:"卡拉奇", temp:26, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:165, hotelBase:72},
    {code:"ISB", lat:33.5607, lon:72.8526, ar:"مطار إسلام آباد الدولي", en:"Islamabad International", tr:"İslamabad Uluslararası", fr:"Islamabad International", ru:"Исламабад Международный", zh:"伊斯兰堡国际机场", cityAr:"إسلام آباد", cityEn:"Islamabad", cityTr:"İslamabad", cityFr:"Islamabad", cityRu:"Исламабад", cityZh:"伊斯兰堡", temp:18, icon:"🌤️", w:{ar:"معتدل",en:"Mild"}, base:160, hotelBase:76}
  ]},
  { cc:"EG", ar:"مصر", en:"Egypt", tr:"Mısır", fr:"Égypte", ru:"Египет", zh:"埃及", airports:[
    {code:"CAI", lat:30.1219, lon:31.4056, ar:"مطار القاهرة الدولي", en:"Cairo International", tr:"Kahire Uluslararası", fr:"Le Caire International", ru:"Каир Международный", zh:"开罗国际机场", cityAr:"القاهرة", cityEn:"Cairo", cityTr:"Kahire", cityFr:"Le Caire", cityRu:"Каир", cityZh:"开罗", temp:21, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:125, hotelBase:78},
    {code:"HRG", lat:27.1783, lon:33.7994, ar:"مطار الغردقة الدولي", en:"Hurghada International", tr:"Hurgada Uluslararası", fr:"Hurghada International", ru:"Хургада Международный", zh:"赫尔格达机场", cityAr:"الغردقة", cityEn:"Hurghada", cityTr:"Hurgada", cityFr:"Hurghada", cityRu:"Хургада", cityZh:"赫尔格达", temp:24, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:135, hotelBase:95},
    {code:"SSH", lat:27.9773, lon:34.3950, ar:"مطار شرم الشيخ الدولي", en:"Sharm El Sheikh", tr:"Şarm El Şeyh", fr:"Charm el-Cheikh", ru:"Шарм-эш-Шейх", zh:"沙姆沙伊赫机场", cityAr:"شرم الشيخ", cityEn:"Sharm El Sheikh", cityTr:"Şarm El Şeyh", cityFr:"Charm el-Cheikh", cityRu:"Шарм-эш-Шейх", cityZh:"沙姆沙伊赫", temp:25, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:140, hotelBase:104}
  ]},
  { cc:"GB", ar:"المملكة المتحدة", en:"United Kingdom", tr:"Birleşik Krallık", fr:"Royaume-Uni", ru:"Великобритания", zh:"英国", airports:[
    {code:"LHR", lat:51.4700, lon:-0.4543, ar:"مطار هيثرو (لندن)", en:"London Heathrow", tr:"Londra Heathrow", fr:"Londres Heathrow", ru:"Лондон Хитроу", zh:"伦敦希思罗机场", cityAr:"لندن", cityEn:"London", cityTr:"Londra", cityFr:"Londres", cityRu:"Лондон", cityZh:"伦敦", temp:9, icon:"⛅", w:{ar:"غائم",en:"Cloudy"}, base:160, hotelBase:178},
    {code:"MAN", lat:53.3537, lon:-2.2750, ar:"مطار مانشستر", en:"Manchester Airport", tr:"Manchester Havalimanı", fr:"Aéroport de Manchester", ru:"Аэропорт Манчестер", zh:"曼彻斯特机场", cityAr:"مانشستر", cityEn:"Manchester", cityTr:"Manchester", cityFr:"Manchester", cityRu:"Манчестер", cityZh:"曼彻斯特", temp:8, icon:"🌧️", w:{ar:"ممطر",en:"Rainy"}, base:150, hotelBase:128}
  ]},
  { cc:"FR", ar:"فرنسا", en:"France", tr:"Fransa", fr:"France", ru:"Франция", zh:"法国", airports:[
    {code:"CDG", lat:49.0097, lon:2.5479, ar:"مطار شارل ديغول (باريس)", en:"Paris Charles de Gaulle", tr:"Paris Charles de Gaulle", fr:"Paris Charles-de-Gaulle", ru:"Париж Шарль-де-Голль", zh:"巴黎戴高乐机场", cityAr:"باريس", cityEn:"Paris", cityTr:"Paris", cityFr:"Paris", cityRu:"Париж", cityZh:"巴黎", temp:10, icon:"⛅", w:{ar:"غائم جزئياً",en:"Partly Cloudy"}, base:152, hotelBase:168},
    {code:"NCE", lat:43.6584, lon:7.2159, ar:"مطار نيس كوت دازور", en:"Nice Côte d'Azur", tr:"Nice Côte d'Azur", fr:"Nice-Côte d'Azur", ru:"Ницца Лазурный Берег", zh:"尼斯蔚蓝海岸机场", cityAr:"نيس", cityEn:"Nice", cityTr:"Nice", cityFr:"Nice", cityRu:"Ницца", cityZh:"尼斯", temp:13, icon:"☀️", w:{ar:"صحو",en:"Clear"}, base:145, hotelBase:142}
  ]},
  { cc:"DE", ar:"ألمانيا", en:"Germany", tr:"Almanya", fr:"Allemagne", ru:"Германия", zh:"德国", airports:[
    {code:"FRA", lat:50.0379, lon:8.5622, ar:"مطار فرانكفورت", en:"Frankfurt Airport", tr:"Frankfurt Havalimanı", fr:"Aéroport de Francfort", ru:"Аэропорт Франкфурт", zh:"法兰克福机场", cityAr:"فرانكفورت", cityEn:"Frankfurt", cityTr:"Frankfurt", cityFr:"Francfort", cityRu:"Франкфурт", cityZh:"法兰克福", temp:7, icon:"⛅", w:{ar:"غائم",en:"Cloudy"}, base:148, hotelBase:132},
    {code:"MUC", lat:48.3538, lon:11.7861, ar:"مطار ميونخ الدولي", en:"Munich Airport", tr:"Münih Havalimanı", fr:"Aéroport de Munich", ru:"Аэропорт Мюнхен", zh:"慕尼黑机场", cityAr:"ميونخ", cityEn:"Munich", cityTr:"Münih", cityFr:"Munich", cityRu:"Мюнхен", cityZh:"慕尼黑", temp:5, icon:"⛅", w:{ar:"بارد",en:"Cold"}, base:150, hotelBase:142}
  ]},
  { cc:"US", ar:"الولايات المتحدة", en:"United States", tr:"Amerika Birleşik Devletleri", fr:"États-Unis", ru:"США", zh:"美国", airports:[
    {code:"JFK", lat:40.6413, lon:-73.7781, ar:"مطار جون كينيدي (نيويورك)", en:"New York JFK", tr:"New York JFK", fr:"New York JFK", ru:"Нью-Йорк JFK", zh:"纽约肯尼迪机场", cityAr:"نيويورك", cityEn:"New York", cityTr:"New York", cityFr:"New York", cityRu:"Нью-Йорк", cityZh:"纽约", temp:6, icon:"⛅", w:{ar:"بارد صحو",en:"Cool & Clear"}, base:360, hotelBase:195},
    {code:"LAX", lat:33.9416, lon:-118.4085, ar:"مطار لوس أنجلوس", en:"Los Angeles LAX", tr:"Los Angeles LAX", fr:"Los Angeles LAX", ru:"Лос-Анджелес LAX", zh:"洛杉矶国际机场", cityAr:"لوس أنجلوس", cityEn:"Los Angeles", cityTr:"Los Angeles", cityFr:"Los Angeles", cityRu:"Лос-Анджелес", cityZh:"洛杉矶", temp:19, icon:"☀️", w:{ar:"مشمس",en:"Sunny"}, base:410, hotelBase:175}
  ]}
];

const EXTRA_AIRPORTS_LIST = [
  ["AT","النمسا","Austria","VIE","مطار فيينا الدولي","Vienna International","فيينا","Vienna",48.1103,16.5697,138,124],
  ["AZ","أذربيجان","Azerbaijan","GYD","مطار حيدر علييف (باكو)","Baku Heydar Aliyev","باكو","Baku",40.4675,50.0467,135,86],
  ["BH","البحرين","Bahrain","BAH","مطار البحرين الدولي","Bahrain International","المنامة","Manama",26.2708,50.6336,142,114],
  ["CA","كندا","Canada","YYZ","مطار تورونتو بيرسون","Toronto Pearson","تورونتو","Toronto",43.6777,-79.6248,365,148],
  ["CN","الصين","China","PEK","مطار بكين العاصمة الدولي","Beijing Capital","بكين","Beijing",40.0799,116.6031,320,98],
  ["CN","الصين","China","HKG","مطار هونغ كونغ الدولي","Hong Kong International","هونغ كونغ","Hong Kong",22.3080,113.9185,305,136],
  ["EG","مصر","Egypt","ALY","مطار برج العرب (الإسكندرية)","Alexandria Borg El Arab","الإسكندرية","Alexandria",31.1840,29.9477,120,74],
  ["GE","جورجيا","Georgia","TBS","مطار تبليسي الدولي","Tbilisi International","تبليسي","Tbilisi",41.6692,44.9547,118,74],
  ["GR","اليونان","Greece","ATH","مطار أثينا الدولي","Athens International","أثينا","Athens",37.9364,23.9445,112,108],
  ["ID","إندونيسيا","Indonesia","DPS","مطار نغوراه راي (بالي)","Bali Ngurah Rai","بالي","Bali",-8.7482,115.1672,295,96],
  ["IQ","العراق","Iraq","BGW","مطار بغداد الدولي","Baghdad International","بغداد","Baghdad",33.2625,44.2346,125,84],
  ["IQ","العراق","Iraq","EBL","مطار أربيل الدولي","Erbil International","أربيل","Erbil",36.2376,43.9632,115,82],
  ["IT","إيطاليا","Italy","FCO","مطار روما فيوميتشينو","Rome Fiumicino","روما","Rome",41.8003,12.2389,135,134],
  ["IT","إيطاليا","Italy","MXP","مطار ميلانو مالبينسا","Milan Malpensa","ميلانو","Milan",45.6306,8.7281,132,138],
  ["JP","اليابان","Japan","HND","مطار طوكيو هانيدا","Tokyo Haneda","طوكيو","Tokyo",35.5494,139.7798,340,148],
  ["JO","الأردن","Jordan","AMM","مطار الملكة علياء (عمّان)","Amman Queen Alia","عمّان","Amman",31.7226,35.9932,122,98],
  ["KW","الكويت","Kuwait","KWI","مطار الكويت الدولي","Kuwait International","الكويت","Kuwait City",29.2266,47.9689,138,118],
  ["LB","لبنان","Lebanon","BEY","مطار رفيق الحريري (بيروت)","Beirut Rafic Hariri","بيروت","Beirut",33.8209,35.4884,124,96],
  ["MY","ماليزيا","Malaysia","KUL","مطار كوالالمبور الدولي","Kuala Lumpur KLIA","كوالالمبور","Kuala Lumpur",2.7456,101.7099,255,72],
  ["MV","المالديف","Maldives","MLE","مطار فيلانا الدولي (ماليه)","Malé Velana International","ماليه","Malé",4.1918,73.5291,275,210],
  ["MA","المغرب","Morocco","CMN","مطار محمد الخامس (الدار البيضاء)","Casablanca Mohammed V","الدار البيضاء","Casablanca",33.3675,-7.5898,158,86],
  ["NL","هولندا","Netherlands","AMS","مطار سخيبول (أمستردام)","Amsterdam Schiphol","أمستردام","Amsterdam",52.3105,4.7683,146,152],
  ["OM","عُمان","Oman","MCT","مطار مسقط الدولي","Muscat International","مسقط","Muscat",23.5933,58.2844,148,108],
  ["QA","قطر","Qatar","DOH","مطار حمد الدولي (الدوحة)","Doha Hamad International","الدوحة","Doha",25.2731,51.6081,142,126],
  ["RU","روسيا","Russia","SVO","مطار شيريميتييفو (موسكو)","Moscow Sheremetyevo","موسكو","Moscow",55.9726,37.4146,165,94],
  ["SG","سنغافورة","Singapore","SIN","مطار شانغي سنغافورة","Singapore Changi","新加坡","Singapore",1.3644,103.9915,270,155],
  ["ES","إسبانيا","Spain","MAD","مطار مدريد باراخاس","Madrid Barajas","مدريد","Madrid",40.4983,-3.5676,144,116],
  ["ES","إسبانيا","Spain","BCN","مطار برشلونة إل برات","Barcelona El Prat","برشلونة","Barcelona",41.2974,2.0833,138,124],
  ["CH","سويسرا","Switzerland","ZRH","مطار زيورخ الدولي","Zurich Airport","زيورخ","Zurich",47.4582,8.5555,154,185],
  ["SY","سوريا","Syria","DAM","مطار دمشق الدولي","Damascus International","دمشق","Damascus",33.4115,36.5156,120,75],
  ["TH","تايلاند","Thailand","BKK","مطار سوفارنابومي (بانكوك)","Bangkok Suvarnabhumi","بانكوك","Bangkok",13.6900,100.7501,250,72],
  ["TH","تايلاند","Thailand","HKT","مطار بوكيت الدولي","Phuket International","بوكيت","Phuket",8.1132,98.3169,265,94],
  ["TN","تونس","Tunisia","TUN","مطار تونس قرطاج الدولي","Tunis-Carthage International","تونس","Tunis",36.8510,10.2272,135,78]
];

(function mergeExtraAirports(){
  const mapByCc = new Map(WORLD_COUNTRIES.map(c => [c.cc, c]));
  EXTRA_AIRPORTS_LIST.forEach(([cc,ar,en,code,apAr,apEn,cityAr,cityEn,lat,lon,base,hotelBase]) => {
    let countryObj = mapByCc.get(cc);
    if(!countryObj){
      countryObj = { cc, ar, en, tr:en, fr:en, ru:en, zh:en, airports: [] };
      WORLD_COUNTRIES.push(countryObj);
      mapByCc.set(cc, countryObj);
    }
    countryObj.airports.push({
      code, lat, lon,
      ar: apAr, en: apEn, tr: apEn, fr: apEn, ru: apEn, zh: apEn,
      cityAr, cityEn, cityTr: cityEn, cityFr: cityEn, cityRu: cityEn, cityZh: cityEn,
      temp: null, icon: "⛅", w: {ar:"جاري التحديث...", en:"Updating..."}, base: base || 165, hotelBase: hotelBase || 95
    });
  });
})();

let ALL_AIRPORTS = WORLD_COUNTRIES.flatMap(c => c.airports.map(ap => ({...ap, cc: c.cc, country: c})));
const POPULAR_CODES = ["DXB","LHE","LHR","CDG","BKK","RUH","CAI","JFK","IST"];
const FX = {USD:{sym:"$",r:1},TRY:{sym:"₺",r:35},EUR:{sym:"€",r:.92},SAR:{sym:"SAR ",r:3.75},AED:{sym:"AED ",r:3.67}};

const $ = id => document.getElementById(id);
let lang = localStorage.getItem("vayora_lang") || "ar";
let flightSparkSpan = 14;
let hotelSparkSpan = 14;
let bestFlightIso = null;
let bestHotelIso = null;
let popularTarget = "destination";
let lastHotelSuggestion = null;
let hasKidsAnswer = false;
let kidsCountValue = 1;
let activeTabName = "flight";
let lastWeatherLoc = null;
let userGeoState = null;
const weatherCache = new Map();

function locName(ap, l = lang){ return ap[l] || ap.en || ap.ar; }
function cityLabel(ap, l = lang){
  const key = "city" + l.charAt(0).toUpperCase() + l.slice(1);
  return ap[key] || (l === "ar" ? ap.cityAr : ap.cityEn) || ap.cityEn || ap.cityAr || locName(ap, l);
}
function countryLabel(c, l = lang){ return typeof c === "string" ? c : (c[l] || c.en || c.ar); }
function formatAirportFull(ap){
  const cName = ap.country ? countryLabel(ap.country) : "";
  return cName ? `${locName(ap)} · ${cName} (${ap.code})` : `${locName(ap)} (${ap.code})`;
}
function weatherText(ap, l = lang){ return (ap.w && (ap.w[l] || ap.w.en || ap.w.ar)) || ""; }
function norm(s){
  return (s||"").trim().toLowerCase()
    .replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
    .replace(/\s+/g," ");
}

function clearField(inputId, menuId){
  const inp = $(inputId);
  const menu = $(menuId);
  if(inp){
    inp.value = "";
    inp.focus();
  }
  if(menu) menu.classList.add("hidden-box");
  renderAllPricing();
  if(inputId === "hotelCity") renderHotelSparkline();
}

function syncTripButtons(){
  const val = document.querySelector('input[name="trip"]:checked').value;
  $("pill_round").classList.toggle("active", val === "round");
  $("pill_oneway").classList.toggle("active", val === "oneway");
}

function mergeGlobalAirportsMap(rawMap){
  if(!rawMap || typeof rawMap !== "object") return;
  const existingCodes = new Set(ALL_AIRPORTS.map(a => a.code.toUpperCase()));
  const additions = [];
  Object.values(rawMap).forEach(item => {
    if(!item || !item.iata || item.iata.length !== 3) return;
    const code = String(item.iata).toUpperCase();
    if(existingCodes.has(code)) return;
    existingCodes.add(code);
    const nameEn = item.name || code;
    const cityEn = item.city || nameEn;
    const countryEn = item.country || "";
    additions.push({
      code,
      lat: typeof item.lat === "number" ? item.lat : undefined,
      lon: typeof item.lon === "number" ? item.lon : undefined,
      ar: nameEn, en: nameEn, tr: nameEn, fr: nameEn, ru: nameEn, zh: nameEn,
      cityAr: cityEn, cityEn: cityEn, cityTr: cityEn, cityFr: cityEn, cityRu: cityEn, cityZh: cityEn,
      country: countryEn, cc: item.country || "",
      temp: null, icon: "⛅", w: {ar:"جاري التحديث...", en:"Updating..."}, base: 165, hotelBase: 95
    });
  });
  if(additions.length){
    ALL_AIRPORTS = ALL_AIRPORTS.concat(additions);
  }
}

async function loadGlobalAirportsDatabase(){
  try{
    const cachedRaw = localStorage.getItem(GLOBAL_CACHE_KEY);
    if(cachedRaw){
      const cached = JSON.parse(cachedRaw);
      if(cached && cached.data && (Date.now() - cached.ts < GLOBAL_CACHE_TTL)){
        mergeGlobalAirportsMap(cached.data);
        return;
      }
    }
  }catch(_){}

  try{
    const res = await fetch(GLOBAL_AIRPORTS_JSON_URL, {cache: "force-cache"});
    if(!res.ok) return;
    const data = await res.json();
    mergeGlobalAirportsMap(data);
    try{
      localStorage.setItem(GLOBAL_CACHE_KEY, JSON.stringify({ts: Date.now(), data}));
    }catch(_){}
  }catch(_){}
}

async function geocodeCityFallback(cityName){
  try{
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const res = await fetch(url);
    if(!res.ok) return null;
    const data = await res.json();
    const first = data && data.results && data.results[0];
    if(first && typeof first.latitude === "number" && typeof first.longitude === "number"){
      return {lat: first.latitude, lon: first.longitude};
    }
  }catch(_){}
  return null;
}

async function fetchLiveWeatherForLoc(loc, bypassCache = false){
  const t = I18N[lang];
  lastWeatherLoc = loc;
  const label = cityLabel(loc);
  $("weatherCityLabel").textContent = label;
  $("weatherDesc").textContent = t.wLoading;

  let lat = typeof loc.lat === "number" ? loc.lat : null;
  let lon = typeof loc.lon === "number" ? loc.lon : null;

  if((lat === null || lon === null) && label){
    const geo = await geocodeCityFallback(loc.cityEn || label);
    if(geo){
      lat = geo.lat;
      lon = geo.lon;
      loc.lat = lat;
      loc.lon = lon;
    }
  }

  if(lat === null || lon === null){
    $("weatherIcon").textContent = "⛅";
    $("weatherTemp").textContent = "--°C";
    $("weatherDesc").textContent = t.wDesc(1);
    $("weatherLiveBadge").textContent = t.wEst;
    return;
  }

  const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  const cached = weatherCache.get(cacheKey);
  if(!bypassCache && cached && (Date.now() - cached.ts < WEATHER_CACHE_TTL)){
    applyWeatherReading(loc, cached.temp, cached.code, true);
    return;
  }

  try{
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,weather_code&timezone=auto`;
    const res = await fetch(url);
    if(!res.ok) throw new Error("weather");
    const json = await res.json();
    const cur = json && json.current;
    if(cur && typeof cur.temperature_2m === "number"){
      const tempC = Math.round(cur.temperature_2m);
      const code = typeof cur.weather_code === "number" ? cur.weather_code : 1;
      weatherCache.set(cacheKey, {temp: tempC, code, ts: Date.now()});
      applyWeatherReading(loc, tempC, code, true);
      return;
    }
    throw new Error("empty");
  }catch(_){
    $("weatherIcon").textContent = "⛅";
    $("weatherTemp").textContent = typeof loc.temp === "number" ? `${loc.temp}°C` : "--°C";
    $("weatherDesc").textContent = t.wDesc(1);
    $("weatherLiveBadge").textContent = t.wEst;
  }
}

function forceRefreshWeather(){
  const target = lastWeatherLoc || findLocation($("destination").value, true) || ALL_AIRPORTS[1];
  fetchLiveWeatherForLoc(target, true);
}

function applyWeatherReading(loc, tempC, code, isLive){
  const t = I18N[lang];
  loc.temp = tempC;
  loc.icon = t.wIcon(code);
  loc.w = {};
  Object.keys(I18N).forEach(lk => { loc.w[lk] = I18N[lk].wDesc(code); });
  $("weatherIcon").textContent = loc.icon;
  $("weatherTemp").textContent = `${tempC}°C`;
  $("weatherDesc").textContent = t.wDesc(code);
  $("weatherLiveBadge").textContent = isLive ? t.wLive : t.wEst;
  renderDestinationsCards();
}

function findMatchingCountry(raw){
  const q = norm(raw);
  if(!q || q.length < 2) return null;
  const fields = ["ar","en","tr","fr","ru","zh","cc"];
  return WORLD_COUNTRIES.find(c => fields.some(f => norm(c[f]) === q || norm(c[f]).startsWith(q)));
}

function findLocation(val, silent=false){
  const t = I18N[lang];
  const q = norm(val);
  if(!q){ if(!silent) alert(t.errEnterCity); return null; }
  const codeMatch = q.match(/\(([a-z]{3})\)/) || (/^[a-z]{3}$/.test(q) ? [null,q] : null);
  if(codeMatch){
    const hit = ALL_AIRPORTS.find(a=>a.code.toLowerCase()===codeMatch[1]);
    if(hit) return hit;
  }
  const fields = ["ar","en","tr","fr","ru","zh","cityAr","cityEn","cityTr","cityFr","cityRu","cityZh"];
  const exact = ALL_AIRPORTS.find(a=>fields.some(f=>norm(a[f])===q) || a.code.toLowerCase()===q);
  if(exact) return exact;
  const prefix = ALL_AIRPORTS.find(a=>fields.some(f=>norm(a[f]).startsWith(q)) || a.code.toLowerCase().startsWith(q));
  if(prefix) return prefix;
  const cHit = findMatchingCountry(q);
  if(cHit && cHit.airports && cHit.airports[0]) return {...cHit.airports[0], cc: cHit.cc, country: cHit};
  const includes = ALL_AIRPORTS.find(a=>fields.some(f=>norm(a[f]).includes(q)));
  if(includes) return includes;
  if(/^[a-z]{3}$/i.test(val.trim())){
    const up = val.trim().toUpperCase();
    return {code:up,ar:up,en:up,tr:up,fr:up,ru:up,zh:up,cityAr:up,cityEn:up,temp:null,icon:"⛅",w:{ar:"معتدل",en:"Mild"},base:145,hotelBase:95};
  }
  if(!silent) alert(t.errUnknownCity);
  return null;
}

function buildSmartDropdownHtml(raw, inputId){
  const t = I18N[lang];
  const q = norm(raw);
  const matchedCountry = findMatchingCountry(q);
  let html = "";

  if(matchedCountry && matchedCountry.airports.length){
    html += `<div class="menu-section-lbl">${t.airportsOfCountry(countryLabel(matchedCountry))}</div>`;
    matchedCountry.airports.forEach(ap => {
      const fullAp = {...ap, cc: matchedCountry.cc, country: matchedCountry};
      const valStr = inputId === "origin" || inputId === "destination" ? formatAirportFull(fullAp) : cityLabel(fullAp);
      html += `<div class="menu-option" data-val="${valStr.replace(/"/g,'&quot;')}">
        <div><div class="opt-title">${locName(fullAp)}</div><div class="opt-sub">${countryLabel(matchedCountry)}</div></div>
        <span class="opt-iata">${fullAp.code}</span>
      </div>`;
    });
  }

  const fields = ["ar","en","tr","fr","ru","zh","cityAr","cityEn","cityTr","cityFr","cityRu","cityZh"];
  const matchingAirports = !q
    ? ALL_AIRPORTS.slice(0, 12)
    : ALL_AIRPORTS.filter(a =>
        fields.some(f => norm(a[f]).includes(q)) ||
        a.code.toLowerCase().includes(q) ||
        (a.country && (typeof a.country === "string" ? norm(a.country).includes(q) : ["ar","en","tr","fr","ru","zh"].some(cf => norm(a.country[cf]).includes(q))))
      ).slice(0, 18);

  if(matchingAirports.length){
    html += `<div class="menu-section-lbl">${t.allWorldHeader}</div>`;
    matchingAirports.forEach(a => {
      const valStr = inputId === "origin" || inputId === "destination" ? formatAirportFull(a) : cityLabel(a);
      const subStr = a.country ? countryLabel(a.country) : "";
      html += `<div class="menu-option" data-val="${valStr.replace(/"/g,'&quot;')}">
        <div><div class="opt-title">${locName(a)}</div><div class="opt-sub">${subStr}</div></div>
        <span class="opt-iata">${a.code}</span>
      </div>`;
    });
  }

  return html;
}

function bindSmartDropdown(inputId, listId){
  const inp = $(inputId), box = $(listId);
  if(!inp || !box) return;
  const render = () => {
    const html = buildSmartDropdownHtml(inp.value, inputId);
    if(!html){ box.classList.add("hidden-box"); return; }
    box.innerHTML = html;
    box.querySelectorAll(".menu-option").forEach(item => {
      item.onmousedown = e => {
        e.preventDefault();
        inp.value = item.getAttribute("data-val") || "";
        box.classList.add("hidden-box");
        renderAllPricing();
        if(inputId === "hotelCity") renderHotelSparkline();
      };
    });
    box.classList.remove("hidden-box");
  };
  inp.addEventListener("focus", render);
  inp.addEventListener("input", () => {
    render();
    renderAllPricing();
    if(inputId === "hotelCity") renderHotelSparkline();
  });
  inp.addEventListener("blur", () => setTimeout(()=>box.classList.add("hidden-box"), 160));
}

function haversineKm(lat1, lon1, lat2, lon2){
  const toRad = x => x * Math.PI / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function setNearestAirportByCoords(lat, lon){
  let best = ALL_AIRPORTS[0], bestDist = Infinity;
  ALL_AIRPORTS.forEach(ap => {
    if(typeof ap.lat === "number" && typeof ap.lon === "number"){
      const d = haversineKm(lat, lon, ap.lat, ap.lon);
      if(d < bestDist){ bestDist = d; best = ap; }
    }
  });
  const distRounded = Math.max(1, Math.round(bestDist));
  userGeoState = { airport: best, distKm: distRounded };
  $("origin").value = formatAirportFull(best);
  $("hotelCity").value = cityLabel(best);
  updateGeoStatusLabels();
  renderAllPricing();
  renderHotelSparkline();
}

function updateGeoStatusLabels(){
  const t = I18N[lang];
  if(userGeoState && userGeoState.airport){
    $("geoStatusText").textContent = t.geoFound(formatAirportFull(userGeoState.airport), userGeoState.distKm);
    $("hotelGeoStatusText").textContent = t.geoHotelFound(cityLabel(userGeoState.airport), userGeoState.distKm);
  } else {
    $("geoStatusText").textContent = t.geoPrompt;
    $("hotelGeoStatusText").textContent = t.geoHotelPrompt;
  }
}

function requestUserLocation(userInitiated = false){
  const t = I18N[lang];
  const fBtn = $("detectGeoBtn");
  const hBtn = $("detectHotelGeoBtn");
  if(userInitiated){
    $("geoStatusText").textContent = t.geoDetecting;
    $("hotelGeoStatusText").textContent = t.geoDetecting;
    if(fBtn) fBtn.disabled = true;
    if(hBtn) hBtn.disabled = true;
  }
  const done = () => {
    if(fBtn) fBtn.disabled = false;
    if(hBtn) hBtn.disabled = false;
  };
  const fallbackIp = (wasDenied) => {
    fetch("https://ipapi.co/json/").then(r => r.ok ? r.json() : null).then(d => {
      if(d && typeof d.latitude === "number" && typeof d.longitude === "number"){
        setNearestAirportByCoords(d.latitude, d.longitude);
      } else {
        $("geoStatusText").textContent = wasDenied ? t.geoDenied : t.geoFallback(formatAirportFull(ALL_AIRPORTS[0]));
        $("hotelGeoStatusText").textContent = wasDenied ? t.geoDenied : t.geoHotelPrompt;
      }
      done();
    }).catch(() => {
      $("geoStatusText").textContent = wasDenied ? t.geoDenied : t.geoFallback(formatAirportFull(ALL_AIRPORTS[0]));
      $("hotelGeoStatusText").textContent = wasDenied ? t.geoDenied : t.geoHotelPrompt;
      done();
    });
  };

  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(
      pos => { setNearestAirportByCoords(pos.coords.latitude, pos.coords.longitude); done(); },
      err => {
        const denied = err && err.code === 1;
        if(denied && userInitiated){
          $("geoStatusText").textContent = t.geoDenied;
          $("hotelGeoStatusText").textContent = t.geoDenied;
          done();
        } else {
          fallbackIp(denied);
        }
      },
      {enableHighAccuracy: true, timeout: 8000, maximumAge: 300000}
    );
  } else {
    fallbackIp(false);
  }
}

function renderKidsSlot(){
  const t = I18N[lang];
  const slot = $("kidsActionSlot");
  if(!hasKidsAnswer){
    slot.innerHTML = `
      <button type="button" class="kids-choice-btn" id="btnKidsYes" onclick="setHasKids(true)">${t.yesBtn}</button>
      <button type="button" class="kids-choice-btn selected-no" id="btnKidsNo" onclick="setHasKids(false)">${t.noBtn}</button>
    `;
  } else {
    slot.innerHTML = `
      <button type="button" class="kids-choice-btn selected-no" id="btnKidsYes" onclick="setHasKids(true)">${t.yesBtn}</button>
      <div class="kids-count-box" id="kidsCountWrapper">
        <span>${t.kidsCountLbl}</span>
        <input type="number" id="kidsCountInput" min="1" max="10" value="${kidsCountValue}" oninput="kidsCountValue=Math.max(1,Math.min(10,parseInt(this.value,10)||1))">
      </div>
      <button type="button" class="kids-reset-mini" onclick="setHasKids(false)">${t.noBtn}</button>
    `;
  }
}

function setHasKids(yes){
  hasKidsAnswer = Boolean(yes);
  if(!hasKidsAnswer) kidsCountValue = 0;
  else if(!kidsCountValue || kidsCountValue < 1) kidsCountValue = 1;
  renderKidsSlot();
}

function applyLanguage(newLang, translateInputs = true){
  const prevLang = lang;
  lang = I18N[newLang] ? newLang : "ar";
  localStorage.setItem("vayora_lang", lang);
  const t = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  $("langSelect").value = lang;

  $("i18n_logo_sub").textContent = t.logoSub;
  $("i18n_theme_sys").textContent = t.themeSys;
  $("i18n_theme_dark").textContent = t.themeDark;
  $("i18n_theme_light").textContent = t.themeLight;
  $("i18n_eyebrow").textContent = t.eyebrow;
  $("i18n_hero_h1").textContent = t.heroH1;
  $("i18n_hero_p").textContent = t.heroP;
  $("i18n_hero_cta").textContent = t.heroCta;
  if($("i18n_card_from")) $("i18n_card_from").textContent = t.cardFrom;
  if($("i18n_card_to")) $("i18n_card_to").textContent = t.cardTo;
  if($("i18n_card_tag_lbl")) $("i18n_card_tag_lbl").textContent = t.cardTagLbl;
  if($("i18n_card_tag_val")) $("i18n_card_tag_val").textContent = t.cardTagVal;

  const boxHidden = !$("popularCitiesBox") || $("popularCitiesBox").classList.contains("hidden-box");
  if($("glassToggleBadge")) $("glassToggleBadge").textContent = boxHidden ? t.popOpen : t.popClose;
  if($("i18n_pop_title")) $("i18n_pop_title").textContent = t.popTitle;
  if($("targetFieldBtn")) $("targetFieldBtn").textContent = popularTarget==="destination" ? t.targetTo : t.targetFrom;

  $("tab_flight").textContent = t.tabFlight;
  $("klookQuickBtn").textContent = t.klookQuick;
  $("tab_hotel").textContent = t.tabHotel;
  $("i18n_extra_svc_lbl").textContent = t.extraSvcLbl;
  $("svcKlook").textContent = t.svcKlook;
  $("svcAirhelp").textContent = t.svcAirhelp;

  $("i18n_round").textContent = t.round;
  $("i18n_oneway").textContent = t.oneway;
  $("detectGeoBtn").textContent = t.geoBtn;
  $("detectHotelGeoBtn").textContent = t.geoHotelBtn;
  updateGeoStatusLabels();

  $("i18n_from_lbl").textContent = t.fromLbl;
  $("i18n_to_lbl").textContent = t.toLbl;

  $("i18n_strip_title").textContent = t.stripTitle;
  $("i18n_depart_lbl").textContent = t.departLbl;
  $("i18n_return_lbl").textContent = t.returnLbl;
  $("i18n_pax_lbl").textContent = t.paxLbl;

  const curPax = $("pax").value || "1-Y";
  $("pax").innerHTML = t.paxOpts.map(([v,lbl])=>`<option value="${v}">${lbl}</option>`).join("");
  $("pax").value = curPax;

  $("flightSparkTitle").textContent = t.fSparkTitle;
  $("flightSpan14").textContent = t.fSpan14;
  $("flightSpan30").textContent = t.fSpan30;
  $("lblLegSelected1").textContent = t.legSelected;
  $("lblLegCheapest1").textContent = t.legCheapest;

  $("hotelSparkTitle").textContent = t.hSparkTitle;
  $("hotelSpan14").textContent = t.hSpan14;
  $("hotelSpan30").textContent = t.hSpan30;
  $("lblLegSelected2").textContent = t.legSelected;
  $("lblLegCheapest2").textContent = t.legCheapest;

  $("i18n_search_flights").textContent = t.searchFlights;

  $("i18n_hotel_city_lbl").textContent = t.hotelCityLbl;
  $("i18n_checkin_lbl").textContent = t.checkinLbl;
  $("i18n_checkout_lbl").textContent = t.checkoutLbl;
  $("i18n_rooms_lbl").textContent = t.roomsLbl;
  const curRooms = parseInt($("hotelRooms").value, 10) || 1;
  $("hotelRooms").innerHTML = [1,2,3,4,5].map(n=>`<option value="${n}">${t.roomLabel(n)}</option>`).join("");
  $("hotelRooms").value = String(curRooms);

  $("i18n_guests_lbl").textContent = t.guestsLbl;
  const curGuests = parseInt($("guests").value, 10) || 2;
  $("guests").innerHTML = [1,2,3,4,5,6].map(n=>`<option value="${n}">${t.guestLabel(n)}</option>`).join("");
  $("guests").value = String(curGuests);

  $("i18n_kids_q").textContent = t.kidsQ;
  renderKidsSlot();

  $("hotelTransferStatus").textContent = t.hotelTransferNote;
  $("i18n_search_hotels").textContent = t.searchHotels;

  $("i18n_pop_sec_h2").textContent = t.popSecH2;
  $("i18n_pop_sec_p").textContent = t.popSecP;
  $("i18n_footer").textContent = t.footer;

  if($("i18n_stats_title")) $("i18n_stats_title").textContent = t.statsTitle;
  if($("i18n_stats_total")) $("i18n_stats_total").textContent = t.statsTotal;
  if($("i18n_stats_today")) $("i18n_stats_today").textContent = t.statsToday;
  if($("i18n_stats_now")) $("i18n_stats_now").textContent = t.statsNow;

  if(translateInputs && prevLang !== lang){
    ["origin","destination"].forEach(id=>{
      const el = $(id);
      if(el && el.value.trim()){
        const ap = findLocation(el.value, true);
        if(ap && ap.ar) el.value = formatAirportFull(ap);
      }
    });
    const hEl = $("hotelCity");
    if(hEl && hEl.value.trim()){
      const ap = findLocation(hEl.value, true);
      if(ap && (ap.cityAr || ap.cityEn)) hEl.value = cityLabel(ap);
    }
  }

  if(lastHotelSuggestion) updateSmartHotelUpsellUI();
  renderPopularCitiesGrid();
  renderDestinationsCards();
  renderAllPricing();
  renderHotelSparkline();
}

function openKlookAffiliate(){ window.open(KLOOK_AFFILIATE_URL, "_blank", "noopener,noreferrer"); }

function showSmartHotelUpsell(toLoc, ci, co, adults){
  lastHotelSuggestion = { toLoc, ci, co, adults: Math.min(6, Math.max(1, parseInt(adults, 10) || 2)) };
  updateSmartHotelUpsellUI();
  $("smartHotelUpsell").classList.remove("hidden-box");
}
function updateSmartHotelUpsellUI(){
  if(!lastHotelSuggestion) return;
  const t = I18N[lang];
  const lbl = cityLabel(lastHotelSuggestion.toLoc);
  $("upsellTitle").textContent = t.upsellTitle(lbl);
  $("upsellDesc").textContent = t.upsellDesc(lastHotelSuggestion.ci, lastHotelSuggestion.co);
  $("upsellDirectBtn").textContent = t.upsellBtn(lbl);
  $("upsellFillBtn").textContent = t.upsellFill;
}
function hideSmartHotelUpsell(){ $("smartHotelUpsell").classList.add("hidden-box"); }
function openSuggestedKlook(){
  if(!lastHotelSuggestion){ openKlookAffiliate(); return; }
  const { toLoc, ci, co, adults } = lastHotelSuggestion;
  const klookUrl = buildKlookHotelSearchUrl(cityLabel(toLoc, "en"), ci, co, 1, adults, 0);
  window.open(klookUrl, "_blank", "noopener,noreferrer");
}
function fillSuggestedHotelTab(){
  if(!lastHotelSuggestion) return;
  const { toLoc, ci, co, adults } = lastHotelSuggestion;
  $("hotelCity").value = cityLabel(toLoc);
  $("checkin").value = ci;
  $("checkout").min = addDate(ci, 1);
  $("checkout").value = co;
  $("guests").value = String(adults);
  switchTab("hotel");
}

function renderDestinationsCards(){
  const t = I18N[lang];
  const routes = [
    {from:"IST",to:"DXB"},
    {from:"IST",to:"LHE"},
    {from:"IST",to:"LHR"},
    {from:"IST",to:"CDG"}
  ];
  const grid = $("destinationsGrid");
  grid.innerHTML = "";
  routes.forEach(r=>{
    const fLoc = ALL_AIRPORTS.find(a=>a.code===r.from) || ALL_AIRPORTS[0];
    const tLoc = ALL_AIRPORTS.find(a=>a.code===r.to) || ALL_AIRPORTS[1];
    const tempStr = typeof tLoc.temp === "number" ? `${tLoc.temp}°C` : "--°C";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "route-card";
    btn.onclick = () => quickFill(formatAirportFull(fLoc), formatAirportFull(tLoc));
    btn.innerHTML = `<strong>${cityLabel(fLoc)} ⇄ ${cityLabel(tLoc)}</strong><span>${tLoc.code} · ${weatherText(tLoc)} (${tempStr})</span><em>${t.selectRoute}</em>`;
    grid.appendChild(btn);
  });
}

function togglePopularCities(e){
  if(e) e.stopPropagation();
  const box = $("popularCitiesBox");
  const isHidden = box.classList.toggle("hidden-box");
  if($("glassToggleBadge")) $("glassToggleBadge").textContent = isHidden ? I18N[lang].popOpen : I18N[lang].popClose;
  renderPopularCitiesGrid();
}

function switchPopularTarget(){
  popularTarget = popularTarget === "destination" ? "origin" : "destination";
  if($("targetFieldBtn")) $("targetFieldBtn").textContent = popularTarget==="destination" ? I18N[lang].targetTo : I18N[lang].targetFrom;
}

function renderPopularCitiesGrid(){
  const grid = $("popularCitiesGrid");
  if(!grid) return;
  grid.innerHTML = "";
  POPULAR_CODES.forEach(code => {
    const ap = ALL_AIRPORTS.find(x=>x.code===code) || {code,ar:code,en:code};
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hub-chip";
    btn.innerHTML = `<strong>${cityLabel(ap)}</strong><span>${ap.code}</span>`;
    btn.onclick = () => {
      if(popularTarget==="destination") $("destination").value = formatAirportFull(ap);
      else $("origin").value = formatAirportFull(ap);
      renderAllPricing();
      $("booking").scrollIntoView({behavior:"smooth",block:"center"});
    };
    grid.appendChild(btn);
  });
}

function updateHeroCardAndWeather(){
  const fromLoc = findLocation($("origin").value, true) || ALL_AIRPORTS[0];
  const toLoc = findLocation($("destination").value, true) || ALL_AIRPORTS[1];
  const hotelLoc = findLocation($("hotelCity").value, true) || toLoc;

  if($("cardFromCode")) $("cardFromCode").textContent = fromLoc.code;
  if($("cardFromName")) $("cardFromName").textContent = locName(fromLoc);
  if($("cardToCode")) $("cardToCode").textContent = toLoc.code;
  if($("cardToName")) $("cardToName").textContent = locName(toLoc);
  $("routeIndicator").textContent = `${fromLoc.code} → ${toLoc.code}`;

  const targetWeatherLoc = activeTabName === "hotel" ? hotelLoc : toLoc;
  fetchLiveWeatherForLoc(targetWeatherLoc);
}

function dateISO(d){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`;}
function addDays(n){const d=new Date();d.setDate(d.getDate()+n);return dateISO(d);}
function addDate(s,n){const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dateISO(d);}

function initTheme(){
 const sel=$("themeMode"), mq=window.matchMedia("(prefers-color-scheme: dark)");
 const apply=mode=>{
   if(mode==="light"){
     document.documentElement.setAttribute("data-theme","light");
     return;
   }
   document.documentElement.setAttribute("data-theme","dark");
 };
 const saved="dark";
 localStorage.setItem("vayora_theme","dark");
 sel.value=saved;
 apply(saved);
 sel.addEventListener("change",()=>{
   localStorage.setItem("vayora_theme",sel.value);
   apply(sel.value);
 });
 mq.addEventListener("change",()=>{if(sel.value==="system")apply("system");});
}

function initDates(){
 $("depart").value=addDays(7);$("depart").min=addDays(0);
 $("return").value=addDays(14);$("return").min=$("depart").value;
 $("checkin").value=addDays(7);$("checkin").min=addDays(0);
 $("checkout").value=addDays(14);$("checkout").min=$("checkin").value;

 $("depart").addEventListener("change",()=>{
   if(!$("depart").value)return;
   $("return").min=$("depart").value;
   if($("return").value<=$("depart").value)$("return").value=addDate($("depart").value,5);
   renderAllPricing();
 });
 $("checkin").addEventListener("change",()=>{
   if(!$("checkin").value)return;
   $("checkout").min=addDate($("checkin").value,1);
   if($("checkout").value<=$("checkin").value)$("checkout").value=addDate($("checkin").value,1);
   renderHotelSparkline();
 });
}

function getRouteBaseUsd(){
 const fromLoc = findLocation($("origin").value, true) || ALL_AIRPORTS[0];
 const toLoc = findLocation($("destination").value, true) || ALL_AIRPORTS[1];
 const isRound = document.querySelector('input[name="trip"]:checked').value==="round";
 const avgBase = ((fromLoc.base||130) + (toLoc.base||140)) / 2;
 return avgBase * (isRound ? 1.45 : 1);
}

function estimateDayPriceUsd(dateObj, seedNum, baseUsd){
 const dowFactor = [0.92, 0.87, 0.96, 1.08, 0.84, 1.06, 0.97][dateObj.getDay()];
 const wave = 1 + Math.sin((dateObj.getDate() + seedNum) * 0.65) * 0.11;
 return Math.max(45, Math.round(baseUsd * dowFactor * wave));
}

function estimateHotelNightUsd(dateObj, seedNum, hotelBase, roomsCount){
 const dowFactor = [0.94, 0.91, 0.96, 1.04, 1.12, 1.18, 1.02][dateObj.getDay()];
 const wave = 1 + Math.cos((dateObj.getDate() * 1.1) + seedNum) * 0.09;
 return Math.max(35, Math.round(hotelBase * roomsCount * dowFactor * wave));
}

function positionSparkTooltip(tooltipEl, barsEl, idx, total){
  if(!tooltipEl || !barsEl || total <= 0) return;
  const pct = ((idx + 0.5) / total) * 100;
  const clamped = Math.max(14, Math.min(86, pct));
  tooltipEl.style.left = `${clamped}%`;
}

function renderSparklineSeries({
  barsId, tooltipId, axisStartId, axisMidId, axisEndId, activeReadoutId, bestBtnId,
  items, selectedIso, onSelectIso, formatBestBtn
}){
  const t = I18N[lang];
  const barsEl = $(barsId);
  const tooltipEl = $(tooltipId);
  if(!barsEl || !items.length) return;

  const prices = items.map(x => x.price);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const spread = Math.max(1, maxP - minP);

  let cheapestIdx = 0;
  items.forEach((it, idx) => {
    if(it.price < items[cheapestIdx].price) cheapestIdx = idx;
  });
  const cheapestItem = items[cheapestIdx];

  const selectedIdx = Math.max(0, items.findIndex(it => it.iso === selectedIso));
  const activeItem = items[selectedIdx] || cheapestItem;

  barsEl.innerHTML = "";
  items.forEach((it, idx) => {
    const normRatio = (it.price - minP) / spread;
    const heightPct = Math.round(28 + normRatio * 72);
    const isCheapest = idx === cheapestIdx;
    const isSelected = it.iso === selectedIso;

    const col = document.createElement("button");
    col.type = "button";
    col.className = "spark-col" + (isCheapest ? " cheapest" : "") + (isSelected ? " selected" : "");
    col.title = `${it.label}: ${it.formatted}`;
    col.setAttribute("aria-label", `${it.label} ${it.formatted}`);

    if(isCheapest){
      const star = document.createElement("span");
      star.className = "spark-star";
      star.textContent = "★";
      col.appendChild(star);
    }

    const bar = document.createElement("span");
    bar.className = "spark-bar";
    bar.style.height = `${heightPct}%`;
    col.appendChild(bar);

    const showHover = () => {
      if(tooltipEl){
        tooltipEl.textContent = `${it.label} · ${it.formatted}`;
        positionSparkTooltip(tooltipEl, barsEl, idx, items.length);
      }
    };
    col.onmouseenter = showHover;
    col.onfocus = showHover;
    col.onclick = () => onSelectIso(it.iso);
    barsEl.appendChild(col);
  });

  if(tooltipEl){
    tooltipEl.textContent = `${activeItem.label} · ${activeItem.formatted}`;
    positionSparkTooltip(tooltipEl, barsEl, selectedIdx, items.length);
  }
  if($(activeReadoutId)){
    $(activeReadoutId).textContent = `${activeItem.label} · ${activeItem.formatted}`;
  }
  if($(axisStartId)) $(axisStartId).textContent = items[0].label;
  if($(axisMidId)) $(axisMidId).textContent = items[Math.floor(items.length / 2)].label;
  if($(axisEndId)) $(axisEndId).textContent = items[items.length - 1].label;

  if($(bestBtnId)){
    $(bestBtnId).textContent = formatBestBtn(t, cheapestItem.label, cheapestItem.formatted);
  }
}

function setFlightSparkSpan(daysCount){
  flightSparkSpan = daysCount;
  $("flightSpan14").classList.toggle("active", daysCount === 14);
  $("flightSpan30").classList.toggle("active", daysCount === 30);
  renderFlightSparkline();
}

function renderFlightSparkline(){
  const t = I18N[lang];
  const fromLoc = findLocation($("origin").value, true) || ALL_AIRPORTS[0];
  const toLoc = findLocation($("destination").value, true) || ALL_AIRPORTS[1];
  const cur = FX[$("currency").value] || FX.USD;
  const baseUsd = getRouteBaseUsd();
  const seed = (fromLoc.code + toLoc.code).split("").reduce((a,c)=>a+c.charCodeAt(0),0);

  const start = new Date();
  start.setDate(start.getDate() + 1);
  const items = [];
  let minVal = Infinity;
  bestFlightIso = null;

  for(let i=0; i<flightSparkSpan; i++){
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = dateISO(d);
    const p = Math.round(estimateDayPriceUsd(d, seed, baseUsd) * cur.r);
    if(p < minVal){ minVal = p; bestFlightIso = iso; }
    items.push({
      iso,
      label: `${t.monthsShort[d.getMonth()]} ${d.getDate()}`,
      price: p,
      formatted: `${cur.sym}${p}`
    });
  }

  renderSparklineSeries({
    barsId: "flightSparkBars",
    tooltipId: "flightSparkTooltip",
    axisStartId: "flightAxisStart",
    axisMidId: "flightAxisMid",
    axisEndId: "flightAxisEnd",
    activeReadoutId: "flightActiveReadout",
    bestBtnId: "flightBestDayBtn",
    items,
    selectedIso: $("depart").value,
    onSelectIso: (iso) => {
      $("depart").value = iso;
      if($("return").value <= iso) $("return").value = addDate(iso, 5);
      renderAllPricing();
    },
    formatBestBtn: (trObj, lbl, pr) => trObj.bestFlightDayBtn(lbl, pr)
  });
}

function jumpToBestFlightDay(){
  if(!bestFlightIso) return;
  $("depart").value = bestFlightIso;
  if($("return").value <= bestFlightIso) $("return").value = addDate(bestFlightIso, 5);
  renderAllPricing();
}

function setHotelSparkSpan(nightsCount){
  hotelSparkSpan = nightsCount;
  $("hotelSpan14").classList.toggle("active", nightsCount === 14);
  $("hotelSpan30").classList.toggle("active", nightsCount === 30);
  renderHotelSparkline();
}

function renderHotelSparkline(){
  const t = I18N[lang];
  const cityText = $("hotelCity").value.trim() || "Istanbul";
  const hLoc = findLocation(cityText, true) || ALL_AIRPORTS[0];
  const cur = FX[$("currency").value] || FX.USD;
  const rooms = Math.max(1, parseInt($("hotelRooms").value, 10) || 1);
  const seed = (hLoc.code || "IST").split("").reduce((a,c)=>a+c.charCodeAt(0),0);
  const nightsSpan = Math.max(1, Math.round((new Date(($("checkout").value||addDays(14))+"T12:00:00") - new Date(($("checkin").value||addDays(7))+"T12:00:00")) / 86400000));

  const start = new Date();
  start.setDate(start.getDate() + 1);
  const items = [];
  let minVal = Infinity;
  bestHotelIso = null;

  for(let i=0; i<hotelSparkSpan; i++){
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = dateISO(d);
    const p = Math.round(estimateHotelNightUsd(d, seed, hLoc.hotelBase || 95, rooms) * cur.r);
    if(p < minVal){ minVal = p; bestHotelIso = iso; }
    items.push({
      iso,
      label: `${t.monthsShort[d.getMonth()]} ${d.getDate()}`,
      price: p,
      formatted: `${cur.sym}${p}`
    });
  }

  renderSparklineSeries({
    barsId: "hotelSparkBars",
    tooltipId: "hotelSparkTooltip",
    axisStartId: "hotelAxisStart",
    axisMidId: "hotelAxisMid",
    axisEndId: "hotelAxisEnd",
    activeReadoutId: "hotelActiveReadout",
    bestBtnId: "hotelBestNightBtn",
    items,
    selectedIso: $("checkin").value,
    onSelectIso: (iso) => {
      $("checkin").value = iso;
      $("checkout").min = addDate(iso, 1);
      $("checkout").value = addDate(iso, nightsSpan);
      renderHotelSparkline();
    },
    formatBestBtn: (trObj, lbl, pr) => trObj.bestHotelNightBtn(lbl, pr)
  });
}

function jumpToBestHotelNight(){
  if(!bestHotelIso) return;
  const nightsSpan = Math.max(1, Math.round((new Date(($("checkout").value||addDays(14))+"T12:00:00") - new Date(($("checkin").value||addDays(7))+"T12:00:00")) / 86400000));
  $("checkin").value = bestHotelIso;
  $("checkout").min = addDate(bestHotelIso, 1);
  $("checkout").value = addDate(bestHotelIso, nightsSpan);
  renderHotelSparkline();
}

function renderDateStrip(){
 const strip = $("dateStrip");
 const t = I18N[lang];
 const fromLoc = findLocation($("origin").value, true) || ALL_AIRPORTS[0];
 const toLoc = findLocation($("destination").value, true) || ALL_AIRPORTS[1];
 const center = new Date(($("depart").value||addDays(7))+"T12:00:00");
 const cur = FX[$("currency").value] || FX.USD;
 const baseUsd = getRouteBaseUsd();
 const seed = (fromLoc.code + toLoc.code).split("").reduce((a,c)=>a+c.charCodeAt(0),0);

 strip.innerHTML = "";
 for(let off=-2; off<=4; off++){
  const d = new Date(center);
  d.setDate(center.getDate() + off);
  const iso = dateISO(d);
  const est = Math.round(estimateDayPriceUsd(d, seed, baseUsd) * cur.r);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "day-card" + (off===0 ? " active" : "");
  btn.innerHTML = `<span class="d-date">${t.daysShort[d.getDay()]}, ${t.monthsShort[d.getMonth()]} ${d.getDate()}</span><span class="d-cost">${cur.sym}${est}</span>`;
  btn.onclick = () => {
    $("depart").value = iso;
    if($("return").value <= iso) $("return").value = addDate(iso, 5);
    renderAllPricing();
  };
  strip.appendChild(btn);
 }
}

function renderAllPricing(){
 updateHeroCardAndWeather();
 renderDateStrip();
 renderFlightSparkline();
}

function toggleCustomPax(){
 const isCustom = $("pax").value.startsWith("custom");
 $("paxCustom").classList.toggle("hidden-box", !isCustom);
 if(isCustom) $("paxCustom").focus();
}

function switchTab(which){
 activeTabName = which;
 ["flight","hotel"].forEach(k=>{
   const active = k === which;
   $("form_" + k).classList.toggle("hidden-box", !active);
   $("tab_" + k).classList.toggle("active", active);
 });
 if(which === "hotel") renderHotelSparkline();
 updateHeroCardAndWeather();
}

function toggleReturn(){
 const one = document.querySelector('input[name="trip"]:checked').value==="oneway";
 $("returnWrap").classList.toggle("hidden-box", one);
 $("flightDetails").classList.toggle("single-trip", one);
 $("return").required = !one;
}

function swapCities(){
 const a = $("origin").value;
 $("origin").value = $("destination").value;
 $("destination").value = a;
 renderAllPricing();
}

function searchFlights(e){
 e.preventDefault();
 const t = I18N[lang];
 const fromLoc = findLocation($("origin").value), toLoc = findLocation($("destination").value);
 if(!fromLoc || !toLoc) return;
 if(fromLoc.code === toLoc.code){ alert(t.errSameCity); return; }
 const dep = $("depart").value, trip = document.querySelector('input[name="trip"]:checked').value, ret = $("return").value;
 if(!dep) return;
 if(trip==="round" && (!ret || ret<=dep)){ alert(t.errReturnDate); return; }
 const [rawPax, cls] = $("pax").value.split("-");
 const adults = rawPax==="custom" ? Math.max(1, parseInt($("paxCustom").value, 10)||6) : rawPax;
 const fmt = s => s.slice(8,10) + s.slice(5,7);
 const code = `${fromLoc.code}${fmt(dep)}${toLoc.code}${trip==="round"?fmt(ret):""}${cls==="C"?"c":""}${adults}`;
 const url = `https://www.aviasales.com/search/${code}?marker=${encodeURIComponent(AFFILIATE_MARKER)}&currency=${encodeURIComponent($("currency").value)}`;
 window.open(url, "_blank", "noopener,noreferrer");

 const hotelCheckOut = (trip==="round" && ret > dep) ? ret : addDate(dep, 3);
 showSmartHotelUpsell(toLoc, dep, hotelCheckOut, adults);
}

function buildKlookHotelSearchUrl(cityEn, ci, co, rooms, adults, children){
 const u = new URL(KLOOK_AFFILIATE_URL);
 u.searchParams.set("q", cityEn);
 u.searchParams.set("city", cityEn);
 u.searchParams.set("check_in", ci);
 u.searchParams.set("check_out", co);
 u.searchParams.set("rooms", String(rooms));
 u.searchParams.set("adults", String(adults));
 u.searchParams.set("children", String(children));
 u.searchParams.set("currency", $("currency").value || "USD");
 return u.toString();
}

function searchHotels(e){
 e.preventDefault();
 const t = I18N[lang];
 const rawCity = $("hotelCity").value.trim();
 const ci = $("checkin").value;
 const co = $("checkout").value;
 if(!rawCity || !ci || !co) return;
 if(co <= ci){ alert(t.errCheckoutDate); return; }

 const matchedLoc = findLocation(rawCity, true);
 const cityName = matchedLoc ? cityLabel(matchedLoc, "en") : rawCity;
 const cityDisplay = matchedLoc ? cityLabel(matchedLoc) : rawCity;
 const rooms = Math.max(1, parseInt($("hotelRooms").value, 10) || 1);
 const adults = Math.max(1, parseInt($("guests").value, 10) || 2);
 const children = hasKidsAnswer ? Math.max(1, parseInt(($("kidsCountInput") && $("kidsCountInput").value) || kidsCountValue, 10) || 1) : 0;
 const currCode = $("currency").value || "USD";

 const payload = {
   city: cityDisplay,
   cityEn: cityName,
   checkin: ci,
   checkout: co,
   rooms,
   adults,
   children,
   currency: currCode
 };
 try{
   sessionStorage.setItem("vayora_last_hotel_search", JSON.stringify(payload));
 }catch(_){}

 const summaryText = `${cityDisplay} | ${ci} → ${co} | ${t.roomLabel(rooms)} | ${t.guestLabel(adults)}${children ? ` | ${t.kidsCountLbl} ${children}` : ""}`;
 if(navigator.clipboard && navigator.clipboard.writeText){
   navigator.clipboard.writeText(summaryText).catch(()=>{});
 }

 const providerUrl = buildKlookHotelSearchUrl(cityName, ci, co, rooms, adults, children);
 $("hotelTransferStatus").textContent = t.hotelTransferred(summaryText);
 window.open(providerUrl, "_blank", "noopener,noreferrer");
}

function quickFill(fromVal, toVal){
 $("origin").value = fromVal;
 $("destination").value = toVal;
 switchTab("flight");
 renderAllPricing();
 $("booking").scrollIntoView({behavior:"smooth",block:"center"});
 setTimeout(()=>$("depart").focus({preventScroll:true}), 450);
}

function initOwnerVisitorStats(){
  const today = dateISO(new Date());
  const total = (parseInt(localStorage.getItem("vayora_total_visits") || "0", 10) || 0) + 1;
  localStorage.setItem("vayora_total_visits", String(total));

  const dayMap = JSON.parse(localStorage.getItem("vayora_daily_visits") || "{}");
  dayMap[today] = (dayMap[today] || 0) + 1;
  localStorage.setItem("vayora_daily_visits", JSON.stringify(dayMap));

  $("statTotalVisits").textContent = String(total);
  $("statTodayVisits").textContent = String(dayMap[today]);
  $("statActiveNow").textContent = "1";

  const params = new URLSearchParams(window.location.search);
  const isOwnerParam = params.get("admin") === "vayora" || params.get("owner") === "1";
  const isOwnerSaved = localStorage.getItem("vayora_owner_mode") === "1";
  if(isOwnerParam){
    localStorage.setItem("vayora_owner_mode", "1");
    toggleOwnerStats(true);
  } else if(isOwnerSaved){
    toggleOwnerStats(true);
  }
}

function toggleOwnerStats(show){
  $("ownerStatsBox").classList.toggle("hidden-box", !show);
}

let logoPressTimer = null;
$("brandLogoBtn").addEventListener("pointerdown", () => {
  logoPressTimer = setTimeout(() => {
    const cur = !($("ownerStatsBox").classList.contains("hidden-box"));
    toggleOwnerStats(!cur);
  }, 800);
});
$("brandLogoBtn").addEventListener("pointerup", () => clearTimeout(logoPressTimer));
$("brandLogoBtn").addEventListener("pointerleave", () => clearTimeout(logoPressTimer));

document.addEventListener("keydown", e => {
  if(e.ctrlKey && e.altKey && (e.key === "s" || e.key === "S")){
    const cur = !($("ownerStatsBox").classList.contains("hidden-box"));
    toggleOwnerStats(!cur);
  }
});

$("currency").addEventListener("change", () => {
  renderAllPricing();
  renderHotelSparkline();
});
$("langSelect").addEventListener("change", e => applyLanguage(e.target.value, true));

bindSmartDropdown("origin", "originSuggestions");
bindSmartDropdown("destination", "destSuggestions");
bindSmartDropdown("hotelCity", "hotelSuggestions");

initTheme();
initDates();
syncTripButtons();
toggleReturn();
applyLanguage(lang, false);
initOwnerVisitorStats();
requestUserLocation(false);
loadGlobalAirportsDatabase();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/service-worker.js").catch(function () {});
  });
}
