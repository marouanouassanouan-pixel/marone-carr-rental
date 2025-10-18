
// Simple i18n
const i18n = {
  fr: {
    nav_home: "Accueil",
    nav_fleet: "Flotte",
    nav_services: "Services",
    nav_booking: "Réservation",
    headline: "Louez la voiture idéale facilement — MARONE",
    subhead: "Tarifs clairs, livraison en ville, assistance 24/7. Choisissez parmi économique, familiale et luxe.",
    search_city: "Ville de prise en charge (ex: Tanger)",
    search_from: "De",
    search_to: "À",
    search_type: "Type de voiture",
    search_btn: "Rechercher",
    services_title: "Nos services",
    s1: "Location journalière",
    s1d:"Flexible et pratique pour les trajets courts",
    s2:"Location longue durée",
    s2d:"Contrats mensuels pour particuliers et entreprises",
    s3:"Livraison du véhicule",
    s3d:"Remise et reprise à votre adresse en ville",
    s4:"Chauffeur sur demande",
    s4d:"Chauffeur professionnel disponible",
    fleet_title:"Notre flotte",
    book_title:"Réservation",
    name:"Nom complet",
    phone:"Téléphone (WhatsApp)",
    car:"Véhicule",
    from:"De",
    to:"À",
    notes:"Notes",
    submit:"Envoyer",
    reserve_now:"Réserver maintenant",
    contact_title:"Contact",
    insurance_title:"Assurance",
    insurance_txt:"Le prix inclut l’assurance de base. Des frais additionnels peuvent s’appliquer pour la conduite hors ville.",
    hours:"Heures: 08:00 – 20:00 (Sam–Jeu)",
    whatsapp_book:"Réserver via WhatsApp",
    toast_required:"Veuillez remplir les champs obligatoires."
  },
  ar: {
    nav_home: "الرئيسية",
    nav_fleet: "الأسطول",
    nav_services: "الخدمات",
    nav_booking: "الحجز",
    headline: "استأجر السيارة المناسبة لك بسهولة — MARONE",
    subhead: "أسعار واضحة، تسليم داخل المدينة، دعم 24/7. اختر بين اقتصادية، عائلية، وفاخرة.",
    search_city: "مدينة الاستلام (مثال: طنجة)",
    search_from: "من",
    search_to: "إلى",
    search_type: "نوع السيارة",
    search_btn: "ابحث",
    services_title: "خدماتنا",
    s1: "تأجير يومي",
    s1d:"مرن ومناسب للرحلات القصيرة",
    s2:"تأجير طويل الأمد",
    s2d:"عقود شهرية للأفراد والشركات",
    s3:"تسليم السيارة",
    s3d:"تسليم واستلام عند عنوانك داخل المدينة",
    s4:"سائق حسب الطلب",
    s4d:"سائق محترف متوفر",
    fleet_title:"أسطول السيارات",
    book_title:"نموذج الحجز",
    name:"اسم العميل",
    phone:"الهاتف (واتساب)",
    car:"السيارة",
    from:"من تاريخ",
    to:"إلى تاريخ",
    notes:"ملاحظات",
    submit:"إرسال",
    reserve_now:"احجز الآن",
    contact_title:"معلومات التواصل",
    insurance_title:"سياسة التأمين",
    insurance_txt:"يشمل السعر التأمين الأساسي. قد تُطبق رسوم خارج المدينة.",
    hours:"ساعات العمل: 08:00 – 20:00 (السبت–الخميس)",
    whatsapp_book:"حجز عبر واتساب",
    toast_required:"يرجى ملء الحقول المطلوبة."
  }
};

const state = { lang: "fr" }; // default French

function setLang(lang){
  state.lang = lang;
  document.documentElement.lang = lang === "ar" ? "ar" : "fr";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    el.textContent = i18n[lang][key];
  });
  // placeholders
  const city = document.getElementById("pickup");
  city.placeholder = i18n[lang]["search_city"];
  document.getElementById("fromDateLbl").textContent = i18n[lang]["from"];
  document.getElementById("toDateLbl").textContent = i18n[lang]["to"];
  // buttons
  document.getElementById("fabText").textContent = i18n[lang]["reserve_now"];
  document.getElementById("waBtn").textContent = i18n[lang]["whatsapp_book"];
}

function quickSearch(){
  const pickup = document.getElementById('pickup').value || (state.lang==="fr"?"Ville":"المدينة");
  const from = document.getElementById('fromDate').value || (state.lang==="fr"?"Aujourd’hui":"اليوم");
  const to = document.getElementById('toDate').value || (state.lang==="fr"?"Demain":"غدًا");
  alert((state.lang==="fr"?"Recherche: ":"بحث: ")+ pickup + " - " + from + " → " + to);
}

function prefill(car){
  document.getElementById('selectedCar').value = car;
  window.location.hash = '#booking';
  setTimeout(()=>document.getElementById('name').focus(), 200);
}

function submitBooking(e){
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('name').value.trim());
  const phone = document.getElementById('phone').value.trim();
  const car = encodeURIComponent(document.getElementById('selectedCar').value);
  const start = document.getElementById('startDate').value;
  const end = document.getElementById('endDate').value;
  const notes = encodeURIComponent(document.getElementById('notes').value.trim());

  if(!name || !phone || !car || !start || !end){
    alert(i18n[state.lang]["toast_required"]);
    return false;
  }
  const waNumber = "212665199941"; // +212 6 651 99 941
  const message = `Réservation%0ANom:%20${name}%0ATél:%20${encodeURIComponent(phone)}%0AVéhicule:%20${car}%0ADu:%20${start}%0AAu:%20${end}%0ANotes:%20${notes}`;
  const url = `https://wa.me/${waNumber}?text=${message}`;
  window.open(url, "_blank");
  return false;
}

// init
document.addEventListener("DOMContentLoaded",()=>{
  setLang("fr"); // default French
  document.getElementById("year").textContent = new Date().getFullYear();
});
