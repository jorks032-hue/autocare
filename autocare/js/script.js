/* =====================================================
   AutoCare - script.js
   1. Translations (English and Arabic)
   2. Language switch
   3. Mobile menu
   4. Choosing a service and the booking type
   5. Form validation and confirmation message
   ===================================================== */

// ---------- 1. Translations ----------
const translations = {
  en: {
    skip: "Skip to main content",
    navLabel: "Main navigation",
    navHome: "Home",
    navServices: "Services",
    navBooking: "Booking",
    navAbout: "About Us",
    navContact: "Contact Us",
    langBtn: "العربية",
    langLabel: "Switch the website language to Arabic",
    menuLabel: "Open or close the menu",
    pageTitle: "AutoCare - Vehicle maintenance and repair",

    heroTitle: "Vehicle maintenance and repair, booked in minutes",
    heroText: "AutoCare helps drivers and companies compare services and prices, then request an appointment online.",
    heroBtn: "Book a service",

    servicesTitle: "Our services",
    servicesIntro: "Compare each service and its price, then choose \"Book this service\" to start your request.",
    catMaint: "Routine maintenance",
    catRepair: "Repairs",
    imgMaintAlt: "A car raised on a lift for routine maintenance",
    imgRepairAlt: "A car with its hood open next to a wrench",
    bookThis: "Book this service",

    s1Name: "Oil and filter change",
    s1Desc: "Engine oil and oil filter replaced to keep your engine running smoothly.",
    s1Price: "25 JD",
    s2Name: "Tire rotation and balancing",
    s2Desc: "Tires rotated and balanced for even wear and a smoother drive.",
    s2Price: "20 JD",
    s3Name: "Full vehicle inspection",
    s3Desc: "A complete check of brakes, fluids, lights, tires and battery, with a written summary.",
    s3Price: "30 JD",
    s4Name: "Brake repair",
    s4Desc: "Brake pads and discs inspected and replaced when worn.",
    s4Price: "From 45 JD",
    s5Name: "Engine diagnostics",
    s5Desc: "A computer scan to find the cause of warning lights and engine faults.",
    s5Price: "15 JD",
    s6Name: "A/C repair",
    s6Desc: "Leak check, gas refill and cooling system repair.",
    s6Price: "From 35 JD",

    bookingTitle: "Book a service",
    bookingIntro: "Choose who the booking is for, then fill in the form and send your request.",
    tabIndividual: "Individual booking",
    tabCompany: "Company booking",
    requiredNote: "Fields marked * are required.",
    labelName: "Full name",
    labelPhone: "Phone number",
    labelEmail: "Email",
    labelVehicle: "Vehicle make and model",
    labelYear: "Year of manufacture",
    labelPlate: "Plate number",
    labelService: "Service",
    labelDate: "Preferred date",
    labelTime: "Preferred time",
    labelNotes: "Notes (optional)",
    labelCompany: "Company name",
    labelContactPerson: "Contact person",
    labelCount: "Number of vehicles",
    labelVehicleTypes: "Vehicle types (for example: vans, sedans)",
    chooseService: "Choose a service",
    submitBtn: "Send booking request",

    errRequired: "This field is required. Please fill it in.",
    errService: "Choose a service from the list.",
    errPhone: "Enter a valid phone number with 8 to 15 digits.",
    errEmail: "Enter a valid email address, for example name@example.com.",
    errYear: "Enter a valid year of manufacture, from 1980 up to next year.",
    errCount: "Enter a number of vehicles from 1 to 500.",
    errDate: "Choose a date that is today or later.",
    errTime: "Choose a time between 08:00 and 17:00.",
    formError: "Some information is missing or incorrect. Check the highlighted fields and try again.",
    successMsg: "Thank you! Your booking request has been received. We will contact you to confirm the appointment.",

    aboutTitle: "About AutoCare",
    aboutText1: "AutoCare is a vehicle service workshop for individual drivers and companies. We offer routine maintenance and repairs, with clear prices shown before you book.",
    aboutText2: "This website lets you compare services, choose an individual or company booking, and send an appointment request in a few steps.",
    aboutImgAlt: "Inside the AutoCare workshop: a car on a lift and tools on the wall",

    contactTitle: "Contact us",
    contactIntro: "Call us, write to us, or follow us on social media.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    socialLabel: "Social media",
    hoursLabel: "Working hours",
    hoursValue: "Sunday to Thursday, 8:00 to 17:00",

    footerBlurb: "Vehicle maintenance and repair for individuals and companies.",
    footerRights: "© 2026 AutoCare. All rights reserved."
  },

  ar: {
    skip: "تخطَّ إلى المحتوى الرئيسي",
    navLabel: "التنقل الرئيسي",
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navBooking: "الحجز",
    navAbout: "من نحن",
    navContact: "اتصل بنا",
    langBtn: "English",
    langLabel: "تبديل لغة الموقع إلى الإنجليزية",
    menuLabel: "فتح القائمة أو إغلاقها",
    pageTitle: "أوتو كير - صيانة وإصلاح المركبات",

    heroTitle: "صيانة وإصلاح المركبات، واحجز موعدك في دقائق",
    heroText: "تساعد أوتو كير الأفراد والشركات على مقارنة الخدمات والأسعار، ثم طلب موعد عبر الموقع.",
    heroBtn: "احجز خدمة",

    servicesTitle: "خدماتنا",
    servicesIntro: "قارن بين الخدمات وأسعارها، ثم اضغط «احجز هذه الخدمة» لبدء طلبك.",
    catMaint: "الصيانة الدورية",
    catRepair: "الإصلاحات",
    imgMaintAlt: "سيارة مرفوعة على رافعة أثناء الصيانة الدورية",
    imgRepairAlt: "سيارة مفتوحة غطاء المحرك بجانب مفتاح ربط",
    bookThis: "احجز هذه الخدمة",

    s1Name: "تغيير الزيت والفلتر",
    s1Desc: "استبدال زيت المحرك وفلتر الزيت ليبقى المحرك يعمل بسلاسة.",
    s1Price: "25 دينار",
    s2Name: "تدوير الإطارات وموازنتها",
    s2Desc: "تدوير الإطارات وموازنتها لتآكل متساوٍ وقيادة أكثر سلاسة.",
    s2Price: "20 دينار",
    s3Name: "فحص شامل للمركبة",
    s3Desc: "فحص كامل للفرامل والسوائل والأضواء والإطارات والبطارية مع ملخص مكتوب.",
    s3Price: "30 دينار",
    s4Name: "إصلاح الفرامل",
    s4Desc: "فحص تيل الفرامل والأقراص واستبدالها عند الحاجة.",
    s4Price: "ابتداءً من 45 دينار",
    s5Name: "فحص المحرك بالكمبيوتر",
    s5Desc: "فحص بالكمبيوتر لمعرفة سبب إضاءة لمبات التحذير وأعطال المحرك.",
    s5Price: "15 دينار",
    s6Name: "إصلاح المكيّف",
    s6Desc: "فحص التسريب وتعبئة الغاز وإصلاح نظام التبريد.",
    s6Price: "ابتداءً من 35 دينار",

    bookingTitle: "احجز خدمة",
    bookingIntro: "اختر نوع الحجز، ثم عبّئ النموذج وأرسل طلبك.",
    tabIndividual: "حجز للأفراد",
    tabCompany: "حجز للشركات",
    requiredNote: "الحقول التي تحمل علامة * إلزامية.",
    labelName: "الاسم الكامل",
    labelPhone: "رقم الهاتف",
    labelEmail: "البريد الإلكتروني",
    labelVehicle: "نوع المركبة وطرازها",
    labelYear: "سنة الصنع",
    labelPlate: "رقم اللوحة",
    labelService: "الخدمة",
    labelDate: "التاريخ المفضل",
    labelTime: "الوقت المفضل",
    labelNotes: "ملاحظات (اختياري)",
    labelCompany: "اسم الشركة",
    labelContactPerson: "الشخص المسؤول",
    labelCount: "عدد المركبات",
    labelVehicleTypes: "أنواع المركبات (مثل: فانات، سيارات صالون)",
    chooseService: "اختر خدمة",
    submitBtn: "إرسال طلب الحجز",

    errRequired: "هذا الحقل مطلوب، يرجى تعبئته.",
    errService: "اختر خدمة من القائمة.",
    errPhone: "أدخل رقم هاتف صحيحًا يتكون من 8 إلى 15 رقمًا.",
    errEmail: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.",
    errYear: "أدخل سنة صنع صحيحة، من 1980 حتى السنة القادمة.",
    errCount: "أدخل عدد مركبات من 1 إلى 500.",
    errDate: "اختر تاريخًا هو اليوم أو بعده.",
    errTime: "اختر وقتًا بين 08:00 و17:00.",
    formError: "بعض المعلومات ناقصة أو غير صحيحة. راجع الحقول المحددة وحاول مرة أخرى.",
    successMsg: "شكرًا لك! تم استلام طلب الحجز. سنتواصل معك لتأكيد الموعد.",

    aboutTitle: "عن أوتو كير",
    aboutText1: "أوتو كير ورشة لخدمة المركبات للأفراد والشركات. نقدّم الصيانة الدورية والإصلاحات مع أسعار واضحة قبل الحجز.",
    aboutText2: "يتيح لك هذا الموقع مقارنة الخدمات، واختيار حجز فردي أو حجز للشركات، وإرسال طلب موعد بخطوات قليلة.",
    aboutImgAlt: "داخل ورشة أوتو كير: سيارة على رافعة وأدوات معلّقة على الجدار",

    contactTitle: "اتصل بنا",
    contactIntro: "اتصل بنا أو راسلنا أو تابعنا على مواقع التواصل الاجتماعي.",
    phoneLabel: "الهاتف",
    emailLabel: "البريد الإلكتروني",
    socialLabel: "مواقع التواصل",
    hoursLabel: "ساعات العمل",
    hoursValue: "من الأحد إلى الخميس، 8:00 صباحًا - 5:00 مساءً",

    footerBlurb: "صيانة وإصلاح المركبات للأفراد والشركات.",
    footerRights: "© 2026 أوتو كير. جميع الحقوق محفوظة."
  }
};

// Fields of each form and the rule used to check each one
const individualFields = [
  { id: "i-name", rule: "required" },
  { id: "i-phone", rule: "phone" },
  { id: "i-email", rule: "email" },
  { id: "i-vehicle", rule: "required" },
  { id: "i-year", rule: "year" },
  { id: "i-plate", rule: "required" },
  { id: "i-service", rule: "select" },
  { id: "i-date", rule: "date" },
  { id: "i-time", rule: "time" }
];

const companyFields = [
  { id: "c-company", rule: "required" },
  { id: "c-person", rule: "required" },
  { id: "c-phone", rule: "phone" },
  { id: "c-email", rule: "email" },
  { id: "c-count", rule: "count" },
  { id: "c-types", rule: "required" },
  { id: "c-service", rule: "select" },
  { id: "c-date", rule: "date" },
  { id: "c-time", rule: "time" }
];

let currentLang = "en";


// ---------- 2. Language switch ----------
function applyLanguage(lang) {
  const t = translations[lang];

  // Text of every element that has data-i18n
  const textItems = document.querySelectorAll("[data-i18n]");
  for (let i = 0; i < textItems.length; i++) {
    const key = textItems[i].getAttribute("data-i18n");
    if (t[key] !== undefined) {
      textItems[i].innerText = t[key];
    }
  }

  // Alternative text of images
  const altItems = document.querySelectorAll("[data-i18n-alt]");
  for (let i = 0; i < altItems.length; i++) {
    const key = altItems[i].getAttribute("data-i18n-alt");
    altItems[i].alt = t[key];
  }

  // aria-label of buttons and navigation
  const ariaItems = document.querySelectorAll("[data-i18n-aria]");
  for (let i = 0; i < ariaItems.length; i++) {
    const key = ariaItems[i].getAttribute("data-i18n-aria");
    ariaItems[i].setAttribute("aria-label", t[key]);
  }

  // Page language, text direction and title
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  document.title = t.pageTitle;

  // The language button shows the OTHER language, so it gets that language code
  const langBtn = document.getElementById("langBtn");
  langBtn.innerText = t.langBtn;
  langBtn.setAttribute("lang", (lang === "ar") ? "en" : "ar");
}

function toggleLanguage() {
  currentLang = (currentLang === "en") ? "ar" : "en";
  applyLanguage(currentLang);
  // Old messages are in the previous language, so clear them
  clearAllMessages();
}


// ---------- 3. Mobile menu ----------
function toggleMenu() {
  const nav = document.getElementById("mainNav");
  const btn = document.getElementById("menuBtn");

  if (nav.className === "main-nav open") {
    nav.className = "main-nav";
    btn.setAttribute("aria-expanded", "false");
  } else {
    nav.className = "main-nav open";
    btn.setAttribute("aria-expanded", "true");
  }
}

function closeMenu() {
  document.getElementById("mainNav").className = "main-nav";
  document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
}


// ---------- 4. Service choice and booking type ----------
// Called from the "Book this service" buttons on the service cards
function chooseService(value) {
  document.getElementById("i-service").value = value;
  document.getElementById("c-service").value = value;
}

// Show the individual form or the company form
function showBooking(type) {
  const individualForm = document.getElementById("individualForm");
  const companyForm = document.getElementById("companyForm");
  const tabIndividual = document.getElementById("tabIndividual");
  const tabCompany = document.getElementById("tabCompany");

  if (type === "individual") {
    individualForm.className = "booking-form";
    companyForm.className = "booking-form hidden";
    tabIndividual.className = "tab active";
    tabCompany.className = "tab";
    tabIndividual.setAttribute("aria-pressed", "true");
    tabCompany.setAttribute("aria-pressed", "false");
  } else {
    individualForm.className = "booking-form hidden";
    companyForm.className = "booking-form";
    tabIndividual.className = "tab";
    tabCompany.className = "tab active";
    tabIndividual.setAttribute("aria-pressed", "false");
    tabCompany.setAttribute("aria-pressed", "true");
  }

  clearAllMessages();
}


// ---------- 5. Form validation ----------

// Today's date as text in the form YYYY-MM-DD
function todayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const monthText = (month < 10) ? "0" + month : "" + month;
  const dayText = (day < 10) ? "0" + day : "" + day;
  return year + "-" + monthText + "-" + dayText;
}

// Checks one field. Returns "" if it is fine, or the key of the error message.
function checkField(id, rule) {
  const value = document.getElementById(id).value.trim();

  // Empty field
  if (value === "") {
    return (rule === "select") ? "errService" : "errRequired";
  }

  switch (rule) {
    case "phone": {
      // Digits only (spaces, dashes and a leading + are allowed)
      let digits = 0;
      for (let i = 0; i < value.length; i++) {
        const ch = value.charAt(i);
        if (ch === " " || ch === "-" || (i === 0 && ch === "+")) {
          continue;
        }
        if (ch < "0" || ch > "9") {
          return "errPhone";
        }
        digits++;
      }
      if (digits < 8 || digits > 15) {
        return "errPhone";
      }
      break;
    }

    case "email": {
      const at = value.indexOf("@");
      const dot = value.lastIndexOf(".");
      if (value.indexOf(" ") !== -1 || at < 1 || dot < at + 2 || dot === value.length - 1) {
        return "errEmail";
      }
      break;
    }

    case "year": {
      const year = Number(value);
      const maxYear = new Date().getFullYear() + 1;
      if (isNaN(year) || year % 1 !== 0 || year < 1980 || year > maxYear) {
        return "errYear";
      }
      break;
    }

    case "count": {
      const count = Number(value);
      if (isNaN(count) || count % 1 !== 0 || count < 1 || count > 500) {
        return "errCount";
      }
      break;
    }

    case "date":
      if (value < todayString()) {
        return "errDate";
      }
      break;

    case "time":
      if (value < "08:00" || value > "17:00") {
        return "errTime";
      }
      break;

    default:
      // "required" and "select" only need to be non-empty
      break;
  }

  return "";
}

// Shows (or clears) the error text under a field
function showError(id, key) {
  const input = document.getElementById(id);
  const err = document.getElementById(id + "-err");

  if (key === "") {
    err.innerText = "";
    input.className = "";
    input.setAttribute("aria-invalid", "false");
  } else {
    err.innerText = translations[currentLang][key];
    input.className = "invalid";
    input.setAttribute("aria-invalid", "true");
  }
}

// Clears every error and the message box
function clearAllMessages() {
  for (let i = 0; i < individualFields.length; i++) {
    showError(individualFields[i].id, "");
  }
  for (let i = 0; i < companyFields.length; i++) {
    showError(companyFields[i].id, "");
  }
  const box = document.getElementById("bookingMessage");
  box.className = "message";
  box.innerText = "";
}

// Runs when a booking form is submitted. type is "individual" or "company".
function submitBooking(type) {
  const t = translations[currentLang];
  const fields = (type === "individual") ? individualFields : companyFields;
  const formId = (type === "individual") ? "individualForm" : "companyForm";
  const box = document.getElementById("bookingMessage");

  let allValid = true;
  let firstBadId = "";

  for (let i = 0; i < fields.length; i++) {
    const key = checkField(fields[i].id, fields[i].rule);
    showError(fields[i].id, key);
    if (key !== "" && allValid) {
      allValid = false;
      firstBadId = fields[i].id;
    }
  }

  if (allValid) {
    // Collect a short summary before the form is cleared
    const prefix = (type === "individual") ? "i-" : "c-";
    const nameId = (type === "individual") ? "i-name" : "c-company";
    const nameLabel = (type === "individual") ? t.labelName : t.labelCompany;
    const serviceSelect = document.getElementById(prefix + "service");
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;

    const summary = t.successMsg + "\n\n"
      + nameLabel + ": " + document.getElementById(nameId).value.trim() + "\n"
      + t.labelService + ": " + serviceName + "\n"
      + t.labelDate + ": " + document.getElementById(prefix + "date").value + "\n"
      + t.labelTime + ": " + document.getElementById(prefix + "time").value;

    document.getElementById(formId).reset();
    box.className = "message success";
    box.innerText = summary;
  } else {
    box.className = "message failure";
    box.innerText = t.formError;
    document.getElementById(firstBadId).focus();
  }

  // Stop the browser from reloading the page
  return false;
}


// ---------- Start ----------
// Do not allow choosing a past date
document.getElementById("i-date").min = todayString();
document.getElementById("c-date").min = todayString();

// Year of manufacture: from 1980 up to next year (also limits the arrow buttons)
document.getElementById("i-year").max = new Date().getFullYear() + 1;
