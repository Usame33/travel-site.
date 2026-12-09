/* VAYORA Smart Travel — additive client-side features. No existing search code is replaced. */
(function(){
 'use strict';
 const $ = id => document.getElementById(id);
 const STORE = {profile:'vayora_profile_v1',trips:'vayora_saved_trips_v1',alerts:'vayora_price_alerts_v1',events:'vayora_local_events_v1'};
 const read = (key, fallback) => { try{return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch(_){return fallback;} };
 const write = (key,val) => { try{localStorage.setItem(key,JSON.stringify(val));return true;}catch(_){return false;} };
 const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const todayISO = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
 const record = type => {const e=read(STORE.events,[]);e.push({type,at:new Date().toISOString()});write(STORE.events,e.slice(-1500));};
 const getRoute = () => ({from:$('origin')?.value||'IST',to:$('destination')?.value||'DXB',depart:$('depart')?.value||'',ret:$('return')?.value||'',trip:document.querySelector('input[name="trip"]:checked')?.value||'round'});
 const airportCode = val => {const m=String(val||'').match(/\(([A-Z]{3})\)/);return m?m[1]:(String(val||'').trim().match(/^[A-Za-z]{3}$/)?.[0]||'IST').toUpperCase();};
 const getCodes = () => ({from:airportCode($('origin')?.value),to:airportCode($('destination')?.value)});
 const currencyText = n => {const c=$('currency')?.value||'USD';const syms={USD:'$',TRY:'₺',EUR:'€',SAR:'ر.س',AED:'د.إ'};return `${syms[c]||c} ${Math.round(n).toLocaleString()}`;};
 const estimate = (date,from,to) => {
   // Reuse the site's existing estimate functions, and explicitly label them as estimates.
   try{const seed=(from+to).split('').reduce((a,c)=>a+c.charCodeAt(0),0);const base=typeof getRouteBaseUsd==='function'?getRouteBaseUsd():180;const usd=typeof estimateDayPriceUsd==='function'?estimateDayPriceUsd(new Date(date+'T12:00:00'),seed,base):base;const fx=window.FX?.[$('currency')?.value||'USD']?.r||1;return Math.round(usd*fx);}catch(_){return null;}
 };
 function aviasalesUrl(from,to,date){
   const d=(date||$('depart')?.value||'').replaceAll('-','').slice(2);
   const code=`${from}${d}${to}`;
   const marker='611981';
   return `https://www.aviasales.com/search/${encodeURIComponent(code)}${marker?'?marker='+encodeURIComponent(marker):''}`;
 }

 // 1) Cheapest-date calendar — same local estimates used by the existing fare chart.
 function renderCalendar(){
   const wrap=$('fareCalendar');if(!wrap)return;
   const codes={from:( $('calendarFrom').value||'IST').toUpperCase().slice(0,3),to:($('calendarTo').value||'DXB').toUpperCase().slice(0,3)};
   const monthVal=$('calendarMonth').value||todayISO().slice(0,7);$('calendarMonth').value=monthVal;
   const [y,m]=monthVal.split('-').map(Number);const days=new Date(y,m,0).getDate();const first=new Date(y,m-1,1).getDay();
   const values=[];for(let d=1;d<=days;d++){const dt=new Date(y,m-1,d);const iso=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;if(iso<todayISO())continue;const p=estimate(iso,codes.from,codes.to);if(p!==null)values.push({d,iso,p});}
   const min=values.length?Math.min(...values.map(x=>x.p)):null;wrap.innerHTML='';
   ['ح','ن','ث','ر','خ','ج','س'].forEach(x=>{const h=document.createElement('div');h.className='fare-day';h.innerHTML=`<small>${x}</small><b>—</b>`;h.style.opacity='.55';wrap.appendChild(h);});
   for(let i=0;i<first;i++){const blank=document.createElement('div');blank.className='fare-day';blank.style.visibility='hidden';wrap.appendChild(blank);}
   values.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='fare-day'+(v.p===min?' best':'')+(v.iso===$('depart').value?' selected':'');b.innerHTML=`<small>${v.d}</small><b>${currencyText(v.p)}</b>`;b.title=`${v.iso} · تقديري`;b.addEventListener('click',()=>{if($('depart'))$('depart').value=v.iso;if($('return')&&$('return').value<=v.iso)$('return').value=new Date(new Date(v.iso+'T12:00:00').getTime()+5*86400000).toISOString().slice(0,10);if(typeof renderAllPricing==='function')renderAllPricing();renderCalendar();});wrap.appendChild(b);});
   if(!values.length)wrap.textContent='لا توجد تواريخ متاحة للعرض في هذا الشهر.';
 }
 ['calendarFrom','calendarTo','calendarMonth'].forEach(id=>$(id)?.addEventListener('change',renderCalendar));

 // 2) Multi-provider comparison links; providers calculate their own live results.
 function updateCompare(){const c=getCodes(),r=getRoute();$('compareRouteSummary').textContent=`${c.from} → ${c.to}${r.depart?' · '+r.depart:''}`;$('compareAviasales').href=aviasalesUrl(c.from,c.to,r.depart);$('compareGoogle').href=`https://www.google.com/travel/flights?q=${encodeURIComponent('Flights from '+c.from+' to '+c.to+(r.depart?' on '+r.depart:''))}`;$('compareSkyscanner').href=`https://www.skyscanner.net/transport/flights/${c.from.toLowerCase()}/${c.to.toLowerCase()}/${r.depart.replaceAll('-','').slice(2)}/`;
 }
 ['origin','destination','depart','currency'].forEach(id=>$(id)?.addEventListener('change',()=>{updateCompare();updateAlertSummary();}));

 // 3) Owner metrics — intentionally local-device analytics only.
 function refreshOwner(){const events=read(STORE.events,[]);$('ownerSearchCount').textContent=events.filter(e=>e.type==='flight_search').length;$('ownerPartnerClicks').textContent=events.filter(e=>e.type==='partner_click').length;$('ownerSavedTrips').textContent=read(STORE.trips,[]).length;}
 $('refreshOwnerStats')?.addEventListener('click',refreshOwner);
 document.addEventListener('submit',e=>{if(e.target?.id==='form_flight')record('flight_search');if(e.target?.id==='form_hotel')record('hotel_search');},true);
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&(/tpk\.ro|klook|airhelp/i.test(a.href)))record('partner_click');},true);

 // 4) Free local travel assistant (rule-based, no external AI service).
 $('askVayora')?.addEventListener('click',()=>{const q=$('assistantPrompt').value.trim();if(!q){$('assistantAnswer').textContent='اكتب الوجهة والمدة والميزانية حتى أرتب لك خطة أولية.';return;}const lower=q.toLowerCase();const tips=[];if(/اقتصاد|رخيص|ميزاني|cheap|budget/.test(lower))tips.push('ابدأ بمقارنة تواريخ مرنة، ثم قارن السعر النهائي بعد الأمتعة والضرائب.');if(/عائلة|أطفال|family|kids/.test(lower))tips.push('اختر رحلة مباشرة إن أمكن، وتحقق من سياسة أمتعة الأطفال وموقع الفندق.');if(/سوريا|حلب|دمشق|syria|aleppo|damascus/.test(lower))tips.push('تحقق من تشغيل المسار ومتطلبات الدخول من الناقل والجهات الرسمية قبل الدفع.');if(/تأشيرة|فيزا|visa/.test(lower))tips.push('استخدم دليل التأشيرات أدناه وتأكد من موقع السفارة أو الهجرة الرسمي.');if(!tips.length)tips.push('قارن أكثر من تاريخ ومطار، ثم راجع مدة التوقف والأمتعة وسياسة التغيير قبل الحجز.');tips.push('خطة مقترحة: 1) حدد تواريخ مرنة. 2) قارن شركات الطيران. 3) اختر إقامة قريبة من تنقلاتك. 4) احتفظ بنسخ الحجوزات والوثائق.');$('assistantAnswer').textContent=`اقتراح VAYORA لطلبك:\n${tips.join('\n')}`;});

 // 5) Airport movement links; no fake live status is shown.
 function openAirport(){const code=($('airportCodeInput').value||'IST').trim().toUpperCase();if(!/^[A-Z]{3}$/.test(code)){alert('أدخل رمز مطار صحيحاً من ثلاثة أحرف.');return;}window.open(`https://www.flightradar24.com/data/airports/${code.toLowerCase()}`,'_blank','noopener,noreferrer');}
 $('openAirportBoard')?.addEventListener('click',openAirport);document.querySelectorAll('[data-airport]').forEach(b=>b.addEventListener('click',()=>{$('airportCodeInput').value=b.dataset.airport;openAirport();}));

 // 6) Device-local profile and saved trips.
 function renderTrips(){const trips=read(STORE.trips,[]);$('savedTripsList').innerHTML=trips.length?trips.map((t,i)=>`<div class="saved-trip-item"><span>${esc(t.from)} → ${esc(t.to)} ${t.depart?'· '+esc(t.depart):''}</span><button type="button" data-delete-trip="${i}" aria-label="حذف الرحلة">حذف</button></div>`).join(''):'<span class="tool-note">لا توجد رحلات محفوظة بعد.</span>';}
 const profile=read(STORE.profile,{});if($('profileName'))$('profileName').value=profile.name||'';if($('profileEmail'))$('profileEmail').value=profile.email||'';
 $('saveProfile')?.addEventListener('click',()=>{const ok=write(STORE.profile,{name:$('profileName').value.trim(),email:$('profileEmail').value.trim()});$('profileStatus').textContent=ok?'تم حفظ الملف على هذا الجهاز.':'تعذر الحفظ في المتصفح.';});
 $('saveCurrentTrip')?.addEventListener('click',()=>{const c=getCodes(),r=getRoute(),trips=read(STORE.trips,[]);trips.unshift({...c,depart:r.depart,ret:r.ret,createdAt:new Date().toISOString()});write(STORE.trips,trips.slice(0,30));$('profileStatus').textContent='تم حفظ مسار الرحلة على هذا الجهاز.';renderTrips();refreshOwner();});
 $('savedTripsList')?.addEventListener('click',e=>{const b=e.target.closest('[data-delete-trip]');if(!b)return;const trips=read(STORE.trips,[]);trips.splice(Number(b.dataset.deleteTrip),1);write(STORE.trips,trips);renderTrips();refreshOwner();});

 // 7) Local price reminders; no automatic price feed or background polling.
 function updateAlertSummary(){const c=getCodes();$('alertRouteSummary').textContent=`${c.from} → ${c.to} · ${$('depart')?.value||'اختر تاريخاً'}`;}
 function renderAlerts(){const list=read(STORE.alerts,[]);$('priceAlertsList').innerHTML=list.length?list.map((a,i)=>`<div class="saved-trip-item"><span>${esc(a.from)} → ${esc(a.to)} · ${esc(a.date)}</span><button type="button" data-delete-alert="${i}">حذف</button></div>`).join(''):'<span class="tool-note">لا توجد تنبيهات محفوظة.</span>';}
 $('createPriceAlert')?.addEventListener('click',()=>{const c=getCodes(),date=$('depart')?.value||'';if(!date){alert('اختر تاريخ الذهاب أولاً.');return;}const list=read(STORE.alerts,[]);list.unshift({from:c.from,to:c.to,date,createdAt:new Date().toISOString()});write(STORE.alerts,list.slice(0,30));renderAlerts();alert('تم حفظ تذكير متابعة المسار على هذا الجهاز.');});
 $('priceAlertsList')?.addEventListener('click',e=>{const b=e.target.closest('[data-delete-alert]');if(!b)return;const a=read(STORE.alerts,[]);a.splice(Number(b.dataset.deleteAlert),1);write(STORE.alerts,a);renderAlerts();});

 // 8) Interactive destination map using free Leaflet + OpenStreetMap.
 const destinations=[
  {code:'DXB',name:'دبي',lat:25.2532,lng:55.3657},{code:'DOH',name:'الدوحة',lat:25.2731,lng:51.6081},{code:'RUH',name:'الرياض',lat:24.9576,lng:46.6988},{code:'JED',name:'جدة',lat:21.6796,lng:39.1565},{code:'CAI',name:'القاهرة',lat:30.1219,lng:31.4056},{code:'BEY',name:'بيروت',lat:33.8209,lng:35.4884},{code:'AMM',name:'عمّان',lat:31.7226,lng:35.9932},{code:'KWI',name:'الكويت',lat:29.2266,lng:47.9689},{code:'DAM',name:'دمشق',lat:33.4115,lng:36.5156},{code:'TBS',name:'تبليسي',lat:41.6692,lng:44.9547},{code:'ATH',name:'أثينا',lat:37.9364,lng:23.9445},{code:'LHR',name:'لندن',lat:51.4700,lng:-0.4543}
 ];
 window.vayoraChooseDestination=function(code){const d=destinations.find(x=>x.code===code);if(!d)return;if($('destination'))$('destination').value=`${d.name} (${d.code})`;if(typeof renderAllPricing==='function')renderAllPricing();updateCompare();$('booking')?.scrollIntoView({behavior:'smooth'});};
 function initMap(){const el=$('vayoraPriceMap');if(!el||!window.L)return;const map=L.map(el,{scrollWheelZoom:false}).setView([32,39],3);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap'}).addTo(map);const origin=[41.2753,28.7519];L.marker(origin).addTo(map).bindPopup('<b>إسطنبول · IST</b><br>نقطة انطلاق توضيحية');destinations.forEach(d=>{const p=estimate(todayISO(), 'IST',d.code);const price=p===null?'—':currencyText(p);L.marker([d.lat,d.lng]).addTo(map).bindPopup(`<b>${esc(d.name)} · ${d.code}</b><br>مؤشر تقديري: ${esc(price)}<br><small>ليس عرضاً حياً</small><br><button type="button" onclick="vayoraChooseDestination('${d.code}')">اختيار الوجهة</button>`);});}

 // 9) Visa guide points users to authoritative starting points, not a fabricated verdict.
 $('checkVisaGuide')?.addEventListener('click',()=>{const n=$('visaNationality').value,d=$('visaDestination').value;if(!n||!d){$('visaGuidanceResult').textContent='يرجى اختيار جنسية جواز السفر ووجهة السفر.';return;}const q=encodeURIComponent(`${n} passport visa requirements for ${d} official government`);$('visaGuidanceResult').innerHTML=`<p>للتحقق من متطلبات حامل جواز <b>${esc(n)}</b> إلى <b>${esc(d)}</b>:</p><ul><li><a href="https://www.iatatravelcentre.com/" target="_blank" rel="noopener noreferrer">IATA Travel Centre — متطلبات وثائق السفر</a></li><li><a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener noreferrer">ابحث عن موقع السفارة أو الهجرة الرسمي</a></li></ul><p>تحقق أيضاً من شروط الترانزيت وصلاحية الجواز والإقامة وتصاريح العودة.</p>`;});

 // Initial state and keep companion panels synced with the existing form.
 const month=$('calendarMonth');if(month)month.value=todayISO().slice(0,7);
 $('origin')?.addEventListener('input',()=>{const c=getCodes();$('calendarFrom').value=c.from;renderCalendar();updateCompare();});
 $('destination')?.addEventListener('input',()=>{const c=getCodes();$('calendarTo').value=c.to;renderCalendar();updateCompare();});
 $('depart')?.addEventListener('change',()=>{renderCalendar();updateCompare();updateAlertSummary();});
 renderCalendar();updateCompare();refreshOwner();renderTrips();renderAlerts();updateAlertSummary();
 if(window.L)initMap();else window.addEventListener('load',()=>{if(window.L)initMap();});
})();
