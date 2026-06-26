const siteData = {
  galleries: {
    Outdoor: [
      { src:'assets/img/17-exterior-premium.webp', title:{hr:'Prednji pogled na kućicu i terasu u zlatnom svjetlu', en:'Front view of the mobile home and terrace in golden light', de:'Vorderansicht des Mobilheims und der Terrasse im goldenen Licht'} },
      { src:'assets/img/16-exterior-front-sunny.webp', title:{hr:'Prednji pogled na kućicu i natkrivenu terasu', en:'Front view of the mobile home and covered terrace', de:'Vorderansicht des Mobilheims mit überdachter Terrasse'} },
      { src:'assets/img/18-pool-sunny-wide.webp', title:{hr:'Sunčani bazen uz more', en:'Sunny seafront pool', de:'Sonniger Pool direkt am Meer'} },
      { src:'assets/img/19-pool-sunny-sea.webp', title:{hr:'Pogled na bazen i more po sunčanom vremenu', en:'Sunny view of the pool and the sea', de:'Sonniger Blick auf Pool und Meer'} },
      { src:'assets/img/01-beach-parasols.webp', title:{hr:'Plaža u Pakoštanima Pakoštane', en:'Beach in Pakoštane', de:'Strand in Pakoštane'} },
      { src:'assets/img/02-sea-sun.webp', title:{hr:'Sunčani pogled na more', en:'Sunny sea view', de:'Sonniger Meerblick'} }
    ],
    Terrace: [
      { src:'assets/img/10-terrace-dining.webp', title:{hr:'Natkrivena terasa za blagovanje', en:'Covered terrace for outdoor dining', de:'Überdachte Terrasse zum Essen im Freien'} },
      { src:'assets/img/14-terrace-night.webp', title:{hr:'Večernja atmosfera na terasi', en:'Evening atmosphere on the terrace', de:'Abendliche Atmosphäre auf der Terrasse'} }
    ],
    Kitchen: [
      { src:'assets/img/03-entrance-kitchen.webp', title:{hr:'Ulaz u kućicu i pogled prema kuhinji', en:'Entrance to the mobile home with a view toward the kitchen', de:'Eingang ins Mobilheim mit Blick zur Küche'} },
      { src:'assets/img/04-kitchen-living.webp', title:{hr:'Kuhinja i blagovaonica', en:'Kitchen and dining area', de:'Küche und Essbereich'} },
      { src:'assets/img/05-dining-nook.webp', title:{hr:'Blagovaonica i kutna garnitura', en:'Dining nook and corner sofa', de:'Essecke und Ecksofa'} },
      { src:'assets/img/06-dining-corner.webp', title:{hr:'Kutak za objedovanje', en:'Dining corner', de:'Essbereich'} },
      { src:'assets/img/09-living-terrace.webp', title:{hr:'Dnevni dio s izlazom na terasu', en:'Living area with access to the terrace', de:'Wohnbereich mit Zugang zur Terrasse'} }
    ],
    Bedrooms: [
      { src:'assets/img/08-double-bedroom.webp', title:{hr:'Spavaća soba s bračnim krevetom', en:'Bedroom with double bed', de:'Schlafzimmer mit Doppelbett'} },
      { src:'assets/img/07-twin-bedroom.webp', title:{hr:'Spavaća soba s dva odvojena kreveta', en:'Bedroom with two single beds', de:'Schlafzimmer mit zwei Einzelbetten'} }
    ],
    Bathroom: [
      { src:'assets/img/11-bathroom-overview.webp', title:{hr:'Kupaonica 1 – tuš kabina i WC', en:'Bathroom 1 – shower and toilet', de:'Badezimmer 1 – Dusche und WC'} },
      { src:'assets/img/12-bathroom-vanity.webp', title:{hr:'Kupaonica 2 – umivaonik i ogledalo', en:'Bathroom 2 – washbasin and mirror', de:'Badezimmer 2 – Waschbecken und Spiegel'} }
    ]
  }
};

const translations = {
  hr: {
    pageTitle:'Glamour Mobile Home Pakoštane | Pakoštane',
    pageDescription:'Glamour Mobile Home Pakoštane. 2 spavaće sobe, 2 kupaonice, kuhinja, klima, Wi‑Fi, terasa i sunčani vanjski prostori uz more.',
    navHome:'Početna', navGallery:'Galerija', navLocation:'Lokacija', navAvailability:'Dostupnost', navContact:'Kontakt', reserve:'Rezervacija',
    heroEyebrow:'Pakoštane · Dalmacija',
    heroTitle:'Glamour Mobile Home',
    heroTitleAccent:'– luksuzni odmor uz more',
    heroText:'Udobna mobilna kućica s 2 spavaće sobe, 2 odvojene kupaonice, potpuno opremljenom kuhinjom i natkrivenom terasom. Idealna za opušten obiteljski odmor u Dalmaciji.',
    cta1:'Provjeri dostupnost', cta2:'Pogledaj galeriju',
    featBedrooms:'2 spavaće sobe', featBathroom:'2 kupaonice', featKitchen:'Opremljena kuhinja', featTerrace:'Prostrana terasa', featWifi:'Besplatan Wi‑Fi', featAc:'Klima uređaj',
    aboutEyebrow:'O kućici',
    aboutTitle:'Elegantna mobilna kućica za bezbrižan boravak u Pakoštanima',
    aboutText:'Glamour Mobile Home Pakoštane smještena je u Pakoštanima, u prirodnom hladu borova i mediteranskog zelenila. Kućica nudi spoj komfora apartmana i opuštene mediteranske atmosfere, uz blizinu plaže, bazena uz more i lokalnih sadržaja.',
    aboutLi1:'2 spavaće sobe: jedna s bračnim krevetom i jedna s dva odvojena kreveta',
    aboutLi2:'2 odvojene kupaonice',
    aboutLi3:'opremljena kuhinja, blagovaonski i dnevni dio',
    aboutLi4:'natkrivena terasa za objedovanje i večernje opuštanje',
    galleryEyebrow:'Istražite prostore',
    galleryTitle:'Galerija mobilne kućice',
    galleryLead:'Fotografije su raspoređene u pregledne cjeline s naglaskom na najbolje kadrove: vanjski prostor, bazen uz more, terasu, kuhinju, sobe i dvije kupaonice.',
    catOutdoor:'Vanjski prostor',
    catTerrace:'Terasa',
    catKitchen:'Kuhinja i dnevni boravak',
    catBedrooms:'Spavaće sobe',
    catBathroom:'Kupaonice',
    availEyebrow:'Dostupnost',
    availTitle:'Kalendar dostupnosti',
    availText:'Kalendar je informativan. U administratorskom načinu kliknite datum dolaska pa datum odlaska; zauzeta noćenja prikazuju se crveno, a dani dolaska i odlaska ukoso/pola-pola.',
    legendFree:'Slobodno', legendBooked:'Zauzeto', legendChange:'Dolazak / odlazak',
    ownerMode:'Uredi lokalni kalendar',
    resetPassword:'Reset šifre e-mailom',
    ownerHint:'Za uređivanje kalendara potrebna je administratorska lozinka.',
    locationEyebrow:'Lokacija',
    locationTitle:'Pakoštane',
    locationText:'Smještaj se nalazi u Pakoštanima, uz more i u prirodnom mediteranskom okruženju. Lokacija je prikladna za miran obiteljski odmor, kupanje, šetnje i izlete prema Kornatima, Vranskom jezeru i Nacionalnom parku Krka.',
    loc1:'prirodni hlad i mediteransko okruženje',
    loc2:'plaža, bazen i more u neposrednoj blizini',
    loc3:'mirno obiteljsko okruženje',
    loc4:'blizina centra Pakoštana i restorana',
    loc5:'odlična baza za izlete po sjevernoj Dalmaciji',
    openMap:'Otvori veću kartu',
    contactEyebrow:'Upit i rezervacija',
    contactTitle:'Pošaljite upit za termin',
    contactText:'Pošaljite upit e-mailom ili preko WhatsAppa. Obrazac je pripremljen za smještaj u Pakoštanima; na mobitelu se nakon slanja može otvoriti i WhatsApp poruka s istim podacima.',
    labelName:'Ime i prezime', labelEmail:'E-mail', labelPhone:'Telefon / WhatsApp', labelDates:'Željeni termin', labelMessage:'Poruka', send:'Pošalji upit',
    formSending:'Šaljem upit…', formSuccess:'Upit je uspješno poslan. Hvala!', formError:'Slanje nije uspjelo. Provjerite Formspree postavke i pokušajte ponovno.', formNoEndpoint:'Najprije postavite svoj Formspree endpoint u formi.',
    waLead:'Pozdrav, šaljem upit za Glamour Mobile Home Pakoštane.', waName:'Ime i prezime', waEmail:'E-mail', waPhone:'Telefon / WhatsApp', waDates:'Termin', waMessage:'Poruka'
  },
  en: {
    pageTitle:'Glamour Mobile Home Pakoštane | Pakoštane',
    pageDescription:'Glamour Mobile Home Pakoštane in Pakoštane. 2 bedrooms, 2 bathrooms, kitchen, air conditioning, Wi‑Fi, terrace and sunny outdoor spaces by the sea.',
    navHome:'Home', navGallery:'Gallery', navLocation:'Location', navAvailability:'Availability', navContact:'Contact', reserve:'Reservation',
    heroEyebrow:'Pakoštane · Dalmatia',
    heroTitle:'Glamour Mobile Home',
    heroTitleAccent:'– luxury holiday by the sea',
    heroText:'A comfortable mobile home with 2 bedrooms, 2 separate bathrooms, a fully equipped kitchen and a covered terrace. Ideal for a relaxing family holiday in Dalmatia.',
    cta1:'Check availability', cta2:'View gallery',
    featBedrooms:'2 bedrooms', featBathroom:'2 bathrooms', featKitchen:'Equipped kitchen', featTerrace:'Spacious terrace', featWifi:'Free Wi‑Fi', featAc:'Air conditioning',
    aboutEyebrow:'About',
    aboutTitle:'Elegant mobile home for a carefree stay in Pakoštane',
    aboutText:'Glamour Mobile Home Pakoštane is located in Pakoštane, in the natural shade of pine trees and Mediterranean greenery. The home combines apartment comfort with a relaxed Mediterranean atmosphere, close to the beach, the seafront pool and local amenities.',
    aboutLi1:'2 bedrooms: one double room and one twin room',
    aboutLi2:'2 separate bathrooms',
    aboutLi3:'equipped kitchen with dining and living area',
    aboutLi4:'covered terrace for dining and evening relaxation',
    galleryEyebrow:'Explore the spaces',
    galleryTitle:'Mobile home gallery',
    galleryLead:'The photos are arranged into clear visual sections highlighting the strongest shots: outdoor areas, seafront pool, terrace, kitchen, bedrooms and two bathrooms.',
    catOutdoor:'Outdoor area',
    catTerrace:'Terrace',
    catKitchen:'Kitchen & living room',
    catBedrooms:'Bedrooms',
    catBathroom:'Bathrooms',
    availEyebrow:'Availability',
    availTitle:'Availability calendar',
    availText:'The calendar is informative. In admin mode, click the arrival date and then the departure date; booked nights are shown in red, while arrival and departure dates are split diagonally.',
    legendFree:'Available', legendBooked:'Booked', legendChange:'Arrival / departure',
    ownerMode:'Edit local calendar',
    resetPassword:'Reset password by e-mail',
    ownerHint:'An administrator password is required to edit the calendar.',
    locationEyebrow:'Location',
    locationTitle:'Pakoštane',
    locationText:'The accommodation is located in Pakoštane, by the sea and in a natural Mediterranean setting. The location is suitable for a peaceful family holiday, swimming, walks and trips to Kornati, Lake Vrana and Krka National Park.',
    loc1:'natural shade and Mediterranean surroundings',
    loc2:'beach, pool and sea nearby',
    loc3:'peaceful family surroundings',
    loc4:'close to the centre of Pakoštane and restaurants',
    loc5:'great base for North Dalmatia trips',
    openMap:'Open larger map',
    contactEyebrow:'Inquiry & reservation',
    contactTitle:'Send an inquiry',
    contactText:'Send an inquiry by e-mail or via WhatsApp. The form is prepared for the accommodation in Pakoštane; on mobile, after submission, WhatsApp can also open with the same details prefilled.',
    labelName:'Full name', labelEmail:'E-mail', labelPhone:'Phone / WhatsApp', labelDates:'Preferred dates', labelMessage:'Message', send:'Send inquiry',
    formSending:'Sending inquiry…', formSuccess:'Your inquiry has been sent successfully. Thank you!', formError:'Sending failed. Please check your Formspree settings and try again.', formNoEndpoint:'Please set your Formspree endpoint in the form first.',
    waLead:'Hello, I am sending an inquiry for Glamour Mobile Home Pakoštane.', waName:'Full name', waEmail:'E-mail', waPhone:'Phone / WhatsApp', waDates:'Dates', waMessage:'Message'
  },
  de: {
    pageTitle:'Glamour Mobile Home Pakoštane | Pakoštane',
    pageDescription:'Glamour Mobile Home Pakoštane in Pakoštane. 2 Schlafzimmer, 2 Badezimmer, Küche, Klimaanlage, Wi‑Fi, Terrasse und sonnige Außenbereiche am Meer.',
    navHome:'Startseite', navGallery:'Galerie', navLocation:'Lage', navAvailability:'Verfügbarkeit', navContact:'Kontakt', reserve:'Reservierung',
    heroEyebrow:'Pakoštane · Dalmatien',
    heroTitle:'Glamour Mobile Home',
    heroTitleAccent:'– luxuriöser Urlaub am Meer',
    heroText:'Ein komfortables Mobilheim mit 2 Schlafzimmern, 2 separaten Badezimmern, voll ausgestatteter Küche und überdachter Terrasse. Ideal für einen entspannten Familienurlaub in Dalmatien.',
    cta1:'Verfügbarkeit prüfen', cta2:'Galerie ansehen',
    featBedrooms:'2 Schlafzimmer', featBathroom:'2 Badezimmer', featKitchen:'Ausgestattete Küche', featTerrace:'Geräumige Terrasse', featWifi:'Kostenloses Wi‑Fi', featAc:'Klimaanlage',
    aboutEyebrow:'Über das Haus',
    aboutTitle:'Elegantes Mobilheim für einen unbeschwerten Aufenthalt in Pakoštane',
    aboutText:'Das Glamour Mobile Home Pakoštane befindet sich in Pakoštane, im natürlichen Schatten von Pinien und mediterranem Grün. Das Haus verbindet den Komfort eines Apartments mit entspannter mediterraner Atmosphäre nahe Strand, Pool am Meer und lokalen Angeboten.',
    aboutLi1:'2 Schlafzimmer: ein Doppelzimmer und ein Zimmer mit zwei Einzelbetten',
    aboutLi2:'2 separate Badezimmer',
    aboutLi3:'ausgestattete Küche mit Ess- und Wohnbereich',
    aboutLi4:'überdachte Terrasse zum Essen und Entspannen am Abend',
    galleryEyebrow:'Räume entdecken',
    galleryTitle:'Galerie des Mobilheims',
    galleryLead:'Die Fotos sind in klare Bereiche gegliedert und zeigen die besten Motive: Außenbereiche, Pool am Meer, Terrasse, Küche, Schlafzimmer und zwei Badezimmer.',
    catOutdoor:'Außenbereich',
    catTerrace:'Terrasse',
    catKitchen:'Küche & Wohnbereich',
    catBedrooms:'Schlafzimmer',
    catBathroom:'Badezimmer',
    availEyebrow:'Verfügbarkeit',
    availTitle:'Verfügbarkeitskalender',
    availText:'Der Kalender ist informativ. Im Administratormodus klicken Sie zuerst das Ankunftsdatum und danach das Abreisedatum; gebuchte Nächte werden rot angezeigt, An- und Abreisetage diagonal geteilt.',
    legendFree:'Frei', legendBooked:'Belegt', legendChange:'Anreise / Abreise',
    ownerMode:'Lokalen Kalender bearbeiten',
    resetPassword:'Passwort per E-Mail zurücksetzen',
    ownerHint:'Zum Bearbeiten des Kalenders ist ein Administratorpasswort erforderlich.',
    locationEyebrow:'Lage',
    locationTitle:'Pakoštane',
    locationText:'Die Unterkunft befindet sich in Pakoštane, direkt am Meer und in einer natürlichen mediterranen Umgebung. Die Lage eignet sich für einen ruhigen Familienurlaub, Baden, Spaziergänge und Ausflüge zu den Kornaten, zum Vrana-See und zum Nationalpark Krka.',
    loc1:'natürlicher Schatten und mediterrane Umgebung',
    loc2:'Strand, Pool und Meer in unmittelbarer Nähe',
    loc3:'ruhige Familienumgebung',
    loc4:'nahe dem Zentrum von Pakoštane und Restaurants',
    loc5:'ideale Basis für Ausflüge in Norddalmatien',
    openMap:'Größere Karte öffnen',
    contactEyebrow:'Anfrage & Reservierung',
    contactTitle:'Anfrage senden',
    contactText:'Senden Sie eine Anfrage per E-Mail oder über WhatsApp. Das Formular ist für die Unterkunft in Pakoštane vorbereitet; auf Mobilgeräten kann nach dem Senden zusätzlich WhatsApp mit denselben Angaben geöffnet werden.',
    labelName:'Vor- und Nachname', labelEmail:'E-Mail', labelPhone:'Telefon / WhatsApp', labelDates:'Gewünschter Zeitraum', labelMessage:'Nachricht', send:'Anfrage senden',
    formSending:'Anfrage wird gesendet…', formSuccess:'Ihre Anfrage wurde erfolgreich gesendet. Vielen Dank!', formError:'Senden fehlgeschlagen. Bitte prüfen Sie Ihre Formspree-Einstellungen und versuchen Sie es erneut.', formNoEndpoint:'Bitte tragen Sie zuerst Ihren Formspree-Endpunkt im Formular ein.',
    waLead:'Hallo, ich sende eine Anfrage für Glamour Mobile Home Pakoštane.', waName:'Name', waEmail:'E-Mail', waPhone:'Telefon / WhatsApp', waDates:'Zeitraum', waMessage:'Nachricht'
  }
};

let currentLang = 'en';
let galleryFlat = [];
let lbIndex = 0;
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox.querySelector('img');
const lbTxt = lightbox.querySelector('p');

function tr(key){ return translations[currentLang][key] ?? ''; }
function localizedTitle(item){ if(!item) return ''; return typeof item.title === 'string' ? item.title : (item.title[currentLang] || item.title.hr || item.title.en || ''); }
function updateMeta(){ document.title = tr('pageTitle') || document.title; const meta = document.querySelector('meta[name="description"]'); if(meta) meta.setAttribute('content', tr('pageDescription')); }
function isMobile(){ return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || ''); }

function applyLang(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const key = el.dataset.i18n; if(translations[lang][key] !== undefined) el.textContent = translations[lang][key]; });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{ const key = el.dataset.i18nHtml; if(translations[lang][key] !== undefined) el.innerHTML = translations[lang][key]; });
  document.querySelectorAll('.js-whatsapp').forEach(el=>{
    const text = { hr:'Pozdrav, zanima me Glamour Mobile Home Pakoštane. Molim informaciju o dostupnosti i cijeni.', en:'Hello, I am interested in Glamour Mobile Home Pakoštane. Please send me availability and price information.', de:'Hallo, ich interessiere mich für Glamour Mobile Home Pakoštane. Bitte senden Sie mir Informationen zu Verfügbarkeit und Preis.' }[lang];
    el.href = 'https://wa.me/385989044719?text=' + encodeURIComponent(text);
  });
  updateMeta();
  renderGallery();
  renderMonths();
  if(!lightbox.hidden && galleryFlat[lbIndex]){
    const title = localizedTitle(galleryFlat[lbIndex]);
    lbImg.alt = title;
    lbTxt.textContent = title;
  }
}

const langSel = document.getElementById('lang');
if(langSel){ langSel.addEventListener('change', e => applyLang(e.target.value)); }

function galleryClass(key,i){
  if(key === 'Outdoor') return i === 0 ? 'gitem gitem--hero' : (i === 1 || i === 2 ? 'gitem gitem--wide' : 'gitem');
  if(key === 'Terrace') return 'gitem gitem--wide';
  if(key === 'Kitchen') return i === 1 ? 'gitem gitem--hero' : ((i === 0 || i === 4) ? 'gitem gitem--wide' : 'gitem');
  if(key === 'Bedrooms') return 'gitem gitem--wide';
  if(key === 'Bathroom') return 'gitem gitem--wide';
  return 'gitem';
}

function renderGallery(){
  galleryFlat = [];
  document.querySelectorAll('[data-gallery]').forEach(box => {
    const key = box.dataset.gallery;
    box.innerHTML = '';
    siteData.galleries[key].forEach((item,i) => {
      const src = item.src;
      const title = localizedTitle(item);
      const idx = galleryFlat.push(item) - 1;
      const btn = document.createElement('button');
      btn.className = galleryClass(key,i);
      btn.type = 'button';
      btn.dataset.index = idx;
      btn.innerHTML = `<img loading="lazy" src="${src.replace('.webp','-thumb.webp')}" alt="${title}"><span>${title}</span>`;
      box.appendChild(btn);
    });
  });
}

function openLb(i){ lbIndex = i; const item = galleryFlat[lbIndex]; const title = localizedTitle(item); lbImg.src = item.src; lbImg.alt = title; lbTxt.textContent = title; lightbox.hidden = false; document.body.style.overflow = 'hidden'; }
function closeLb(){ lightbox.hidden = true; document.body.style.overflow = ''; }
function stepLb(dir){ lbIndex = (lbIndex + dir + galleryFlat.length) % galleryFlat.length; openLb(lbIndex); }

document.addEventListener('click', e => {
  const card = e.target.closest('.gitem');
  if(card) openLb(Number(card.dataset.index));
  if(e.target.closest('.close')) closeLb();
  if(e.target.closest('.prev')) stepLb(-1);
  if(e.target.closest('.next')) stepLb(1);
  if(e.target === lightbox) closeLb();
});

document.addEventListener('keydown', e => {
  if(lightbox.hidden) return;
  if(e.key === 'Escape') closeLb();
  if(e.key === 'ArrowLeft') stepLb(-1);
  if(e.key === 'ArrowRight') stepLb(1);
});

const calWrap = document.getElementById('calendarWrap');
const calTitle = document.getElementById('calTitle');
let baseDate = new Date(); baseDate.setDate(1);
let editMode = false;
let rangeStart = null;
const calendarSite = 'pakostane';
let adminPassword = '';
let calendarLoaded = false;
let booked = new Set();

async function loadCalendar(){
  try{
    const res = await fetch(`/api/calendar?site=${encodeURIComponent(calendarSite)}`, { headers: { 'Accept':'application/json' } });
    const data = await res.json();
    if(!res.ok || !data.ok) throw new Error(data.error || 'Calendar load failed');
    booked = new Set(data.dates || []);
    calendarLoaded = true;
    renderMonths();
  } catch(err){
    console.error(err);
    calendarLoaded = false;
    renderMonths();
  }
}

async function saveCalendarLive(){
  if(!adminPassword){
    alert(currentLang==='en' ? 'Administrator password is required.' : currentLang==='de' ? 'Administratorpasswort ist erforderlich.' : 'Potrebna je administratorska lozinka.');
    return false;
  }
  try{
    const res = await fetch(`/api/calendar?site=${encodeURIComponent(calendarSite)}`, {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Accept':'application/json' },
      body: JSON.stringify({ password: adminPassword, dates: [...booked].sort() })
    });
    const data = await res.json();
    if(!res.ok || !data.ok) throw new Error(data.error || 'Calendar save failed');
    return true;
  } catch(err){
    console.error(err);
    alert(currentLang==='en' ? 'Calendar save failed. Check password or Cloudflare D1 binding.' : currentLang==='de' ? 'Speichern des Kalenders fehlgeschlagen. Passwort oder Cloudflare-D1-Binding prüfen.' : 'Spremanje kalendara nije uspjelo. Provjerite lozinku ili Cloudflare D1 binding.');
    await loadCalendar();
    return false;
  }
}

function ds(y,m,d){ return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
function parseDateKey(key){ const [y,m,d] = key.split('-').map(Number); return new Date(y, m-1, d); }
function dateToKey(date){ return ds(date.getFullYear(), date.getMonth(), date.getDate()); }
function addDays(date,days){ const x = new Date(date); x.setDate(x.getDate()+days); return x; }
function prevKey(key){ return dateToKey(addDays(parseDateKey(key), -1)); }
async function saveCal(){ return await saveCalendarLive(); }
function monthName(d){ return d.toLocaleDateString(currentLang==='hr'?'hr-HR':currentLang==='de'?'de-DE':'en-US', {month:'long', year:'numeric'}); }
function dayTitle(cls){ return cls==='arrival' ? 'Dolazak / arrival' : cls==='departure' ? 'Odlazak / departure' : cls==='booked' ? 'Zauzeto noćenje / booked night' : 'Slobodno / available'; }

function cellClassFor(key){
  const currentBooked = booked.has(key);
  const previousBooked = booked.has(prevKey(key));
  if(currentBooked && previousBooked) return 'booked';
  if(currentBooked && !previousBooked) return 'arrival';
  if(!currentBooked && previousBooked) return 'departure';
  return 'available';
}

async function selectOrClearRange(clickedKey){
  const clickedDate = parseDateKey(clickedKey);
  if(!rangeStart && (booked.has(clickedKey) || booked.has(prevKey(clickedKey)))){
    let start = booked.has(clickedKey) ? parseDateKey(clickedKey) : parseDateKey(prevKey(clickedKey));
    while(booked.has(dateToKey(addDays(start,-1)))) start = addDays(start,-1);
    let end = new Date(start);
    while(booked.has(dateToKey(end))){ booked.delete(dateToKey(end)); end = addDays(end,1); }
    if(await saveCal()) renderMonths(); return;
  }
  if(!rangeStart){ rangeStart = clickedKey; renderMonths(); return; }
  let start = parseDateKey(rangeStart); let end = clickedDate;
  if(end <= start){ rangeStart = clickedKey; renderMonths(); return; }
  let cursor = new Date(start);
  while(cursor < end){ booked.add(dateToKey(cursor)); cursor = addDays(cursor,1); }
  rangeStart = null; if(await saveCal()) renderMonths();
}

function renderMonths(){
  if(!calWrap) return;
  calWrap.innerHTML = '';
  const months = [new Date(baseDate.getFullYear(), baseDate.getMonth(), 1), new Date(baseDate.getFullYear(), baseDate.getMonth()+1, 1)];
  months.forEach(d => {
    const month = document.createElement('div'); month.className = 'month';
    const h = document.createElement('h4'); h.textContent = monthName(d); month.appendChild(h);
    const wk = document.createElement('div'); wk.className = 'week';
    const labels = currentLang==='hr' ? ['Pon','Uto','Sri','Čet','Pet','Sub','Ned'] : currentLang==='de' ? ['Mo','Di','Mi','Do','Fr','Sa','So'] : ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    labels.forEach(l => { const x = document.createElement('div'); x.textContent = l; wk.appendChild(x); });
    month.appendChild(wk);
    const days = document.createElement('div'); days.className = 'days';
    const first = (d.getDay() + 6) % 7;
    for(let i=0;i<first;i++){ const empty = document.createElement('div'); empty.className = 'day off'; days.appendChild(empty); }
    const lastDay = new Date(d.getFullYear(), d.getMonth()+1, 0).getDate();
    for(let day=1; day<=lastDay; day++){
      const key = ds(d.getFullYear(), d.getMonth(), day);
      const cell = document.createElement('div');
      const cls = cellClassFor(key);
      cell.className = 'day ' + cls;
      if(editMode) cell.classList.add('editable');
      if(rangeStart === key) cell.classList.add('selected-start');
      cell.textContent = day;
      cell.title = dayTitle(cls);
      cell.addEventListener('click', async ()=>{ if(!editMode) return; await selectOrClearRange(key); });
      days.appendChild(cell);
    }
    month.appendChild(days); calWrap.appendChild(month);
  });
  if(calTitle) calTitle.textContent = monthName(months[0]) + ' / ' + monthName(months[1]);
}

document.getElementById('prevMonth')?.addEventListener('click',()=>{ baseDate = new Date(baseDate.getFullYear(), baseDate.getMonth()-1, 1); renderMonths(); });
document.getElementById('nextMonth')?.addEventListener('click',()=>{ baseDate = new Date(baseDate.getFullYear(), baseDate.getMonth()+1, 1); renderMonths(); });
document.getElementById('ownerMode')?.addEventListener('click',()=>{
  if(!editMode){
    const pass = prompt(currentLang==='en' ? 'Administrator password:' : currentLang==='de' ? 'Administratorpasswort:' : 'Administratorska lozinka:');
    if(!pass) return;
    adminPassword = pass;
  }
  editMode = !editMode; rangeStart = null; renderMonths();
});
document.getElementById('resetPassword')?.addEventListener('click',()=>{ window.location.href='mailto:glamur.mobilehome@gmail.com?subject=Reset%20kalendarske%20lozinke%20-%20Pakoštane&body=Molim%20reset%20administratorske%20lozinke%20za%20lokalni%20kalendar.'; });

const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
function setStatus(msg, ok=false){ if(formStatus){ formStatus.textContent = msg; formStatus.classList.toggle('ok', ok); formStatus.classList.toggle('error', !ok); } }
function openWhatsAppFromForm(fd){
  const lines = [
    tr('waLead'),
    `${tr('waName')}: ${fd.get('name') || ''}`,
    `${tr('waEmail')}: ${fd.get('email') || ''}`,
    `${tr('waPhone')}: ${fd.get('phone') || ''}`,
    `${tr('waDates')}: ${fd.get('dates') || ''}`,
    `${tr('waMessage')}: ${fd.get('message') || ''}`
  ];
  const url = 'https://wa.me/385989044719?text=' + encodeURIComponent(lines.join('\n'));
  window.open(url, '_blank');
}
if(form){
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = form.getAttribute('action') || '';
    if(action.includes('your-form-id')){ setStatus(tr('formNoEndpoint'), false); return; }
    const fd = new FormData(form);
    fd.set('location', 'Pakoštane');
    fd.set('source', 'Web upit – Pakoštane');
    fd.set('_subject', 'Upit za Pakoštane – Glamour Mobile Home');
    setStatus(tr('formSending'), true);
    try{
      const res = await fetch(action, { method:'POST', body:fd, headers:{ 'Accept':'application/json' } });
      if(!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      setStatus(tr('formSuccess'), true);
      if(isMobile()) openWhatsAppFromForm(fd);
    } catch(err){
      console.error(err);
      setStatus(tr('formError'), false);
    }
  });
}

renderGallery();
applyLang('en');
loadCalendar();
setInterval(loadCalendar, 60000);

