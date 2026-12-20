// =====================================================================
//  שפת האפליקציה: עברית / English
//  ברירת מחדל: עברית אם עברית מופיעה בשפות של המכשיר, אחרת אנגלית.
//  הבחירה נשמרת במכשיר (uravot-lang). קישור עם ?lang=en או ?lang=he קובע שפה.
//  T("טקסט בעברית", ...ערכים) – מחזיר את התרגום (עם {0}, {1} במקום הערכים).
//  תוכן העסקים באנגלית: en.js (נפרד מ-data.js, כך שהעורך לא דורס אותו).
// =====================================================================
(function () {
  const url = new URLSearchParams(location.search).get("lang");
  if (url === "en" || url === "he") localStorage.setItem("uravot-lang", url);
  const saved = localStorage.getItem("uravot-lang");
  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]).map(l => String(l).toLowerCase());
  const LANG = saved === "en" || saved === "he" ? saved : langs.some(l => l.startsWith("he") || l.startsWith("iw")) ? "he" : "en";
  window.APP_LANG = LANG;
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "en" ? "ltr" : "rtl";

  const EN = {
    // ---- מסכים קבועים ----
    "בית": "Home", "עסקים": "Shops", "מפה": "Map", "אירועים": "Events", "הגעה": "Getting here",
    "איך מגיעים": "Getting here", "העסקים במתחם": "Shops & places", "מה קורה במתחם": "What's on",
    "מסלולים מומלצים": "Suggested routes", "מפת המתחם": "Map of the complex", "סגירה": "Close",
    "מצב תצוגה – יום / ערב": "Display – day / night",
    "הצעות, תיקונים או שאלות על האפליקציה – נשמח לשמוע.": "Suggestions, corrections or questions about the app – we'd love to hear from you.",
    "התקינו את האפליקציה למסך הבית – גישה מהירה למפה, לעסקים ולמבצעים.": "Add the app to your home screen – quick access to the map, shops and deals.",
    "התקנה": "Install", "חיפוש: קפה, קרמיקה, מתנה...": "Search: coffee, ceramics, gifts...",
    "חניה בסמוך לכניסה למתחם. בסופי שבוע החניה מתמלאת – מומלץ להגיע מוקדם.": "Parking next to the entrance. It fills up on weekends – come early.",
    "🏪 יש לכם עסק במתחם?": "🏪 Own a business in the complex?", "עדכון פרטים ושעות של העסק – בחינם, בקישור אישי. ויש גם חבילות קידום.": "Update your details and hours for free with a personal link. Promotion packages are available too.", "לבעלי העסקים": "For business owners",
    "לבעלי עסקים במתחם": "For businesses", "מדיניות פרטיות": "Privacy policy",
    "מדריך לא רשמי למבקרים · המידע נאסף ממקורות ציבוריים ועשוי להשתנות ·": "Visitor guide · information is gathered from public sources and may change ·",
    "נראה שאתם רחוקים מהמתחם – לניווט אליו: לשונית \"הגעה\".": "Looks like you're far from the complex – for directions, see the \"Getting here\" tab.",
    "עסקים מובילים מקודמים באפליקציה בשיתוף פעולה עם העסק": "Featured places are promoted in the app in partnership with the business",
    "שבילי המתחם מישוריים ברובם. שירותים נגישים ליד החצר המרכזית.": "Paths are mostly level. Accessible restrooms near the main courtyard.",
    "תחנת הרכבת פרדס חנה-כרכור נמצאת בקו החוף. מהתחנה אפשר להמשיך במונית, באוטובוס מקומי או ברכיבה.": "Pardes Hanna-Karkur station is on the coastal line. From the station, continue by taxi, local bus or bike.",
    "תצלום הלוויין לא נטען כאן (תצוגה מקדימה או בלי אינטרנט) – מוצגת המפה בלבד.": "The satellite image didn't load (preview or offline) – showing the map only.",
    "♿ נגישות": "♿ Accessibility", "❤️ המועדפים שלי": "❤️ My favorites", "⭐ עסקים מובילים": "⭐ Featured places",
    "🅿️ חניה": "🅿️ Parking", "🎉 אירועים": "🎉 Events", "🎟️ הטבות וקופונים": "🎟️ Perks & coupons",
    "🏠 למרכז המתחם": "🏠 Center of the complex", "👋 צור קשר עם יוצרי האפליקציה": "👋 Contact the app's creators",
    "🌐 האתר של אורוות האומנים": "🌐 The Artists' Stables website", "מידע נוסף על המתחם באתר הרשמי.": "More about the complex on the official website.", "לאתר אורוות האומנים": "Visit the website",
    "💬 שליחת הודעה בווטסאפ": "💬 Message us on WhatsApp", "💬 שתפו את האפליקציה בווטסאפ": "💬 Share the app on WhatsApp",
    "📍 איפה אני?": "📍 Where am I?", "📍 ניווט עם Google Maps": "📍 Navigate with Google Maps", "📞 צור קשר": "📞 Contact",
    "🔍 חיפוש עסק, אוכל, סדנה...": "🔍 Search shops, food, workshops...", "🗺️ מפה": "🗺️ Map", "🚆 ברכבת": "🚆 By train",
    "🚌 תחבורה ציבורית (Moovit)": "🚌 Public transport (Moovit)", "🚙 ניווט עם Waze": "🚙 Navigate with Waze", "🛰️ לוויין": "🛰️ Satellite",
    // ---- טקסטים משתנים ----
    "{0} הטבות": "{0} perks", "{0} חותמות": "{0} stamps", "{0} מתוך {1} חותמות": "{0} of {1} stamps",
    "אוטומטי": "Automatic", "בהיר": "Light", "כהה": "Dark",
    "אין גישה למצלמה. אפשר לאשר בהגדרות הטלפון, או להקליד את הקוד שמתחת לברקוד.": "No camera access. Allow it in your phone settings, or type the code under the barcode.",
    "אין הרשאת מיקום. אפשר להפעיל אותה בהגדרות הטלפון ← ספארי/כרום ← מיקום.": "No location permission. Turn it on in your phone settings → Safari/Chrome → Location.",
    "אין כרגע אירועים מתוכננים": "No upcoming events right now",
    "אין עסקים מהסוג הזה שמסומנים במפה.": "No places of this kind are marked on the map.",
    "אירועים קרובים": "Upcoming events",
    "אלה השעות הכלליות של המתחם (לפי אתר אורוות האומנים) – בעסק עצמו ייתכנו שינויים.": "These are the complex's general hours (per the Artists' Stables website) – the business itself may differ.",
    "אספו חותמות ב-{0} עסקים שונים במתחם וקבלו:": "Collect stamps at {0} different places in the complex and get:",
    "אספו חותמות וקבלו:": "Collect stamps and get:",
    "אשמח לקבל עדכונים והטבות מהמועדון ב-SMS, בווטסאפ או בדוא״ל. אפשר להסיר את ההסכמה בכל עת.": "I'd like to get club updates and perks by SMS, WhatsApp or email. You can opt out any time.",
    "אתר / לוח אירועים": "Website / events", "אתר המתחם": "Complex website", "בווטסאפ": "on WhatsApp",
    "בוקר טוב": "Good morning", "צהריים טובים": "Good afternoon", "ערב טוב": "Good evening", "לילה טוב": "Good night",
    "בכל עסק משתתף יש קוד חותמת – בקשו אותו בקופה.": "Every participating place has a stamp code – ask for it at the counter.",
    "בקשו בקופה לסרוק את קוד החותמת": "ask at the counter to scan the stamp code",
    "ברוכים הבאים למועדון!": "Welcome to the club!", "בתוקף עד {0}": "Valid until {0}", "דוא״ל (לא חובה)": "Email (optional)",
    "דרכון האורוות": "Stables Passport", "האירוע הבא": "Next event", "הדרכון לא פעיל כרגע": "The passport isn't active right now",
    "הוסף למועדפים": "Add to favorites", "הסר ממועדפים": "Remove from favorites",
    "הטבה אחת": "1 perk", "הטבה לחברי המועדון": "Club members' perk", "היום": "Today", "היום במתחם": "Today at the Stables", "הכול": "All",
    "המועדון שייך למדריך הלא רשמי לאורוות האומנים, ואינו מטעם הנהלת המתחם. ההטבות ניתנות ע״י העסקים המשתתפים.": "The club belongs to the Artists' Stables visitor guide, not to the complex management. Perks are given by the participating businesses.",
    "המכשיר לא תומך באיתור מיקום": "This device doesn't support location",
    "המתחם סגור כרגע": "Closed right now", "הפרס מומש": "Prize redeemed",
    "הפרס מומש ב-{0}. דרכון חדש יתחיל בתקופה הבאה.": "Prize redeemed on {0}. A new passport starts next period.",
    "הצג במפה": "Show on map", "הצטרפו בחינם וקבלו הטבות בעסקים במתחם": "Join for free and get perks at places in the complex",
    "הצטרפו למועדון כדי לממש": "Join the club to redeem", "הצטרפות": "Join", "הצטרפות למועדון החברים": "Join the members' club",
    "הציגו את הכרטיס בקופה בעסקים המשתתפים. השעון החי מראה שזה לא צילום מסך.": "Show this card at the counter of participating places. The live clock shows it isn't a screenshot.",
    "הציגו את המסך בקופה. השעון החי מראה שזה לא צילום מסך.": "Show this screen at the counter. The live clock shows it isn't a screenshot.",
    "הקוד לא מוכר": "Unknown code", "הקלדת הקוד במקום": "Type the code instead", "הקלדת קוד": "Type a code",
    "הקלידו את הקוד שמופיע מתחת לברקוד בקופה": "Type the code shown under the barcode at the counter",
    "התקשרו": "Call", "ואני מסכים/ה שפרטיי יישמרו לצורך ניהול המועדון. אני בן/בת 16 ומעלה.": "and agree that my details are kept to run the club. I am 16 or older.",
    "וואטסאפ להזמנות ושאלות": "WhatsApp for bookings & questions", "וייז, גוגל, רכבת וחניה": "Waze, Google, train & parking",
    "ועוד {0}": "+{0} more", "זכיתם! לחצו למימוש": "You won! Tap to redeem", "זכיתם! למימוש הפרס": "You won! Redeem the prize", "זכיתם:": "You won:",
    "חבר/ת מועדון מאז {0}": "Club member since {0}", "חותמת מ{0}!": "Stamp from {0}!", "טלפון נייד": "Mobile phone",
    "יחידה {0}": "Unit {0}", "ייתכן שהקוד ישן (הקודים מתחלפים בכל תקופה) או שהוקלד לא נכון.": "The code may be old (codes change every period) or mistyped.",
    "יצאתם מהמועדון. הפרטים יימחקו מהרשימה.": "You've left the club. Your details will be deleted from the list.",
    "יציאה מהמועדון ומחיקת הפרטים": "Leave the club and delete my details",
    "כבר יש לכם חותמת מ{0}": "You already have a stamp from {0}", "כדי להצטרף צריך לאשר את מדיניות הפרטיות": "To join, please accept the privacy policy",
    "כל העסקים, מפה, שעות פתיחה ואירועים במתחם:": "all the shops, a map, opening hours and events:",
    "כרגע אין עסקים פתוחים שמסומנים במפה.": "No open places are marked on the map right now.",
    "כרטיס חבר מועדון": "Club membership card", "כתובת הדוא״ל לא נראית תקינה": "That email address doesn't look right",
    "לא נמצאו עסקים": "No places found", "לאימות": "Unverified", "לדף העסק ←": "To the place's page →", "לדרכון שלי": "My passport",
    "להצטרפות ←": "Join →",
    "להתקנה באייפון: לחצו על כפתור השיתוף <b>⬆️</b> ואז <b>״הוספה למסך הבית״</b>": "To install on iPhone: tap the Share button <b>⬆️</b> and then <b>\"Add to Home Screen\"</b>",
    "לוחצים רק במקום המימוש, אחרי קבלת הפרס.": "Tap only where you redeem, after receiving the prize.",
    "לוחצים רק בקופה, אחרי קבלת ההטבה. כל הטבה – פעם אחת.": "Tap only at the counter, after getting the perk. Each perk – once.",
    "לחצו להצגת הכרטיס בקופה": "Tap to show the card at the counter", "לחצו על 🤍 ליד עסק כדי לשמור אותו כאן": "Tap 🤍 next to a place to save it here",
    "לכל {0} האירועים היום": "All {0} events today", "למימוש בקופה": "Redeem at the counter", "למימוש הפרס": "Redeem the prize",
    "לסמן את ההטבה כמומשה? אי אפשר לבטל.": "Mark the perk as redeemed? This can't be undone.", "לסמן את הפרס כמומש?": "Mark the prize as redeemed?",
    "לצאת מהמועדון? הכרטיס יימחק מהמכשיר, ותישלח בקשה למחוק את הפרטים שלכם מרשימת החברים.": "Leave the club? The card will be deleted from this device, and a request will be sent to delete your details from the members list.",
    "מדיניות הפרטיות": "the privacy policy", "מוביל": "Featured", "מועדון החברים": "Members' club", "מועדון החברים של האורוות": "The Stables members' club",
    "מועדף": "Favorite", "מועדפים": "Favorites", "מימוש הפרס:": "Redeem at:", "מימוש:": "Redeem at:", "מימשתם ב-{0}": "Redeemed on {0}",
    "מכוונים את המצלמה לברקוד שבקופה": "Point the camera at the barcode at the counter", "מסומן על המפה": "marked on the map",
    "משתתף ב": "Part of the ", "נא למלא מספר טלפון נייד תקין, למשל 050-1234567": "Please enter a valid Israeli mobile number, e.g. 050-1234567",
    "נא למלא שם": "Please enter your name", "ניסיון נוסף": "Try again",
    "נפתח ב-{0}": "Opens at {0}", "נפתח ביום {0} ב-{1}": "Opens {0} at {1}", "נפתח מחר ב-{0}": "Opens tomorrow at {0}",
    "סגור": "Closed", "סריקת קוד חותמת": "Scan a stamp code", "עוד {0} עסקים והפרס שלכם:": "{0} more places and your prize:",
    "עסק מוביל": "Featured place", "פרטים וכרטיסים": "Details & tickets", "פרס": "Prize", "פתוח עד {0}": "Open until {0}",
    "פתוח עכשיו": "Open now", "פתוחים עכשיו": "Open now", "קבוע במתחם": "Regular at the Stables", "קבלת חותמת": "Get a stamp",
    "קוד חותמת": "Stamp code", "קראתי את": "I've read", "רק באפליקציה": "only in the app", "שם מלא": "Full name",
    "שעות הפתיחה עדיין לא עודכנו. שעות כלליות במתחם:": "Opening hours not updated yet. General hours at the complex:",
    "שעות הפתיחה: מידע מ-Google": "Opening hours: from Google", "שעות לא ידועות": "Hours unknown", "שעות פתיחה": "Opening hours",
    "שתפו חברים": "Share with friends",
    "סרטון פתיחה": "Opening video", "🔊 לחצו להפעלה עם קול": "🔊 Tap to play with sound", "כניסה לאפליקציה": "Enter the app",
    "☀️ תמיד בהיר": "☀️ Always light", "✓ הפרס נמסר – סמנו כמומש": "✓ Prize given – mark as redeemed",
    "✓ הקופה אישרה – סמנו כמומש": "✓ Counter approved – mark as redeemed", "✓ יש לכם חותמת מכאן": "✓ you have a stamp from here",
    "🌓 אוטומטי: כהה בערב (18:00–6:00)": "🌓 Automatic: dark in the evening (18:00–6:00)", "🌙 תמיד כהה": "🌙 Always dark",
    "📍 חזרה למיקום שלי": "📍 Back to my location", "📍 מחפש מיקום…": "📍 Finding location…", "📍 עוקב אחריכם · כיבוי": "📍 Following you · turn off",
    "שפה": "Language"
  };

  window.T = (s, ...a) => {
    let r = LANG === "en" && EN[s] != null ? EN[s] : s;
    a.forEach((v, i) => { r = r.split("{" + i + "}").join(v); });
    return r;
  };
  window.setLang = l => { localStorage.setItem("uravot-lang", l); sessionStorage.setItem("uravot-intro-skip", "1"); location.reload(); };

  // תוכן (עסקים, קטגוריות, מסלולים, פרטי המתחם) – בזיכרון בלבד, לא נשמר
  if (LANG === "en" && window.EN_DATA) {
    const E = window.EN_DATA, S = window.SITE || {};
    if (E.site){ S._he = {}; for (const k of ["name", "subtitle", "tagline", "address", "generalHours"]) if (E.site[k]){ S._he[k] = S[k]; S[k] = E.site[k]; }
      if (S.club && E.site.pitch) S.club.pitch = E.site.pitch; }
    (window.CATEGORIES || []).forEach(c => { if (E.cats && E.cats[c.id]) c.label = E.cats[c.id]; });
    (window.BUSINESSES || []).forEach(b => {
      const e = E.biz && E.biz[b.id] || {};
      b._heName = b.name; b._he = { name: b.name, short: b.short, desc: b.desc, tags: b.tags };
      if (e.name) b.name = e.name;
      if (e.short) b.short = e.short;
      if (e.desc) b.desc = e.desc;
      if (b.tags && E.tags) b.tags = b.tags.map(t => E.tags[t] || t);
    });
    (window.ROUTES || []).forEach(r => { const e = E.routes && E.routes[r.title]; if (e) Object.assign(r, e); });
  }

  // טקסט קבוע ב-HTML: מתורגם פעם אחת לפני שהאפליקציה מציירת
  window.translateStatic = root => {
    if (LANG !== "en") return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes){ const t = n.nodeValue.trim(); if (t && EN[t] != null) n.nodeValue = n.nodeValue.replace(t, EN[t]); }
    root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el => {
      for (const a of ["placeholder", "aria-label", "title"]){ const v = el.getAttribute(a); if (v && EN[v] != null) el.setAttribute(a, EN[v]); }
    });
  };
})();
