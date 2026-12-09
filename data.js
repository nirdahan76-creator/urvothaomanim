// =====================================================================
//  נתוני אפליקציית אורוות האמנים – נוצר בעורך המפה (editor.html)
//  hours: 7 ימים (ראשון→שבת), null = סגור; hours: null = שעות לא ידועות
//  COORDS: מיקום כל עסק [קו רוחב, קו אורך]; FEATURES: הסימונים על המפה
// =====================================================================

window.SITE = {
  "name": "אורוות האמנים",
  "subtitle": "פרדס חנה-כרכור",
  "tagline": "אמנות, אוכל ועיצוב באורוות ההיסטוריות",
  "lat": 32.473252,
  "lng": 34.980587,
  "address": "רח׳ היוגב, פרדס חנה-כרכור",
  "navQuery": "אורוות האמנים פרדס חנה-כרכור",
  "phone": "",
  "instagram": "https://www.instagram.com/urvotamanim/",
  "website": "https://urvothamanim.co.il/",
  "facebook": "https://www.facebook.com/urvotpardeshana/",
  "generalHours": "חנויות וגלריות: א׳–ה׳ 10:00–18:00 · ו׳ 09:00–15:00 (או עד שעה לפני שבת) · אוכל, קפה ובילוי: א׳–ה׳ 09:00–23:00 · ו׳ 09:00–15:00 · מוצ״ש 19:00–23:00"
};

window.CATEGORIES = [
  {
    "id": "food",
    "label": "אוכל",
    "icon": "🍽️"
  },
  {
    "id": "coffee",
    "label": "קפה ומאפה",
    "icon": "☕"
  },
  {
    "id": "art",
    "label": "אמנות וגלריות",
    "icon": "🎨"
  },
  {
    "id": "design",
    "label": "עיצוב ומתנות",
    "icon": "🎁"
  },
  {
    "id": "fashion",
    "label": "אופנה",
    "icon": "👗"
  },
  {
    "id": "kids",
    "label": "ילדים",
    "icon": "🧸"
  },
  {
    "id": "night",
    "label": "בילוי לילה",
    "icon": "🎶"
  },
  {
    "id": "stay",
    "label": "לינה ואירועים",
    "icon": "🏕️"
  },
  {
    "id": "secondhand",
    "label": "יד שנייה",
    "icon": "♻️"
  },
  {
    "id": "wellness",
    "label": "רווחה וסדנאות",
    "icon": "🧘"
  }
];

window.BUSINESSES = [
  {
    "id": "hatzvi",
    "unit": 1,
    "cat": "coffee",
    "name": "קפה הצבי",
    "short": "בית קפה חלבי ים-תיכוני בחצר האורוות",
    "desc": "בית הקפה הראשון באורוות האמנים (נפתח ב-2018), ברחבת הרכיבה הישנה. ארוחות בוקר, בייגלה וסלטים. די-ג׳יי בחצר בימי שישי.",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "phone": "",
    "tags": [
      "חלבי",
      "ללא תעודת כשרות",
      "די-ג׳יי בשישי"
    ],
    "verified": true,
    "source": "2eat.co.il, easy.co.il, srugim.co.il",
    "hoursGeneral": true
  },
  {
    "id": "ananda",
    "unit": 2,
    "cat": "food",
    "name": "אננדה",
    "short": "Ananda Curry House – מסעדה הודית טבעונית",
    "desc": "מסעדה הודית טבעונית ללא גלוטן, במבנה עם מרפסות עץ.",
    "hours": [
      null,
      [
        "12:00",
        "21:30"
      ],
      [
        "12:00",
        "21:30"
      ],
      [
        "12:00",
        "22:00"
      ],
      [
        "12:00",
        "23:00"
      ],
      [
        "12:00",
        "17:00"
      ],
      null
    ],
    "phone": "",
    "tags": [
      "טבעוני",
      "ללא גלוטן"
    ],
    "verified": true,
    "source": "happycow.net (שעות – לאמת)"
  },
  {
    "id": "olika",
    "unit": 4,
    "cat": "coffee",
    "name": "אוליקה",
    "short": "בית קליה לקפה, קינוחים ובר סלטים",
    "desc": "בית קליה לקפה עם קינוחים ובר סלטים בהרכבה.",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "phone": "",
    "tags": [
      "קפה קלוי במקום"
    ],
    "verified": true,
    "source": "mako.co.il",
    "hoursGeneral": true
  },
  {
    "id": "pakapaka",
    "unit": 5,
    "cat": "food",
    "name": "פאקה פאקה",
    "short": "לאימות – סוג העסק לא ידוע",
    "desc": "הופיע ברשימת מקומות באורוות האמנים, ללא פרטים נוספים.",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "phone": "",
    "tags": [],
    "verified": false,
    "source": "visit2israel (מקור יחיד)",
    "hoursGeneral": true
  },
  {
    "id": "studiobapardes",
    "unit": 6,
    "cat": "art",
    "name": "סטודיו בפרדס",
    "short": "סטודיו קרמיקה – קורסים וסדנאות",
    "desc": "סטודיו קרמיקה עם עמדות אובניים ועבודת יד. קורסים וסדנאות, שעות לפי תיאום ולוח הסדנאות.",
    "hours": null,
    "phone": "",
    "tags": [
      "סדנאות",
      "בתיאום מראש"
    ],
    "verified": true,
    "source": "migdalor-news.co.il"
  },
  {
    "id": "tzurgems",
    "unit": 7,
    "cat": "design",
    "name": "TzurGems",
    "short": "תכשיטים עם אבני חן גולמיות",
    "desc": "בוטיק תכשיטים בעבודת יד – קריסטלים, כסף, זהב וגולדפילד. כל פריט יחיד במינו.",
    "hours": null,
    "phone": "",
    "tags": [
      "עבודת יד",
      "פתוח ד׳–ו׳ (לאמת שעות)"
    ],
    "verified": true,
    "source": "easy.co.il/page/10116542"
  },
  {
    "id": "oblomov",
    "unit": 8,
    "cat": "design",
    "name": "אובלומוב",
    "short": "חנות ספרים עצמאית",
    "desc": "חנות ספרים עצמאית.",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "phone": "",
    "tags": [],
    "instagram": "https://www.instagram.com/oblomov_book_shop/",
    "verified": false,
    "source": "instagram (עלה בחיפוש על המתחם – לאמת מיקום)",
    "hoursGeneral": true
  },
  {
    "id": "gorinka",
    "unit": 9,
    "cat": "art",
    "name": "סטודיו גורינקה",
    "short": "הדפס בוטני וצביעה טבעית",
    "desc": "סטודיו להדפס בוטני וצביעה בצבעים טבעיים, כולל סדנאות וימי גיבוש.",
    "hours": null,
    "phone": "",
    "tags": [
      "סדנאות"
    ],
    "verified": false,
    "source": "studiogorinka.com (לאמת מיקום)"
  },
  {
    "id": "local",
    "unit": 10,
    "cat": "food",
    "name": "הלוקאל בר",
    "short": "בר שכונתי",
    "desc": "בר מקומי שכונתי עם אווירה שמחה.",
    "hours": null,
    "phone": "",
    "tags": [
      "בר"
    ],
    "verified": false,
    "source": "tiuli.com (לאמת מיקום)"
  },
  {
    "id": "traklin",
    "unit": 11,
    "cat": "night",
    "name": "הטרקלין",
    "short": "מועדון הופעות ואירועים",
    "desc": "מועדון הופעות חיות ואירועים במתחם. דלתות נפתחות בדרך כלל ב-20:00 וההופעה מתחילה ב-21:00 (לפי אירוע). לוח הופעות וכרטיסים בעמודי המועדון.",
    "hours": null,
    "phone": "",
    "tags": [
      "מוזיקה חיה",
      "כרטיסים מראש"
    ],
    "facebook": "https://www.facebook.com/TraklinPardesHanna/",
    "instagram": "https://www.instagram.com/traklin_pardes_hanna/",
    "link": "https://traklin.emeklive.co.il/",
    "verified": true,
    "source": "urvothamanim.co.il, facebook, emeklive"
  },
  {
    "id": "ruti",
    "unit": 12,
    "cat": "night",
    "name": "רותי",
    "short": "Ruti Club & Bar – בר ומסיבות",
    "desc": "בר וחלל מסיבות עם חצר ישיבה וציורי קיר של אמני רחוב. מוזיקה חיה, מסיבות ואירועים, כולל ערבי בורלסק. בשישי לפעמים פתוח בצהריים (12:00–17:00).",
    "hours": [
      [
        "20:00",
        "02:30"
      ],
      [
        "20:00",
        "02:30"
      ],
      [
        "20:00",
        "02:30"
      ],
      [
        "20:00",
        "02:30"
      ],
      [
        "20:00",
        "02:30"
      ],
      null,
      [
        "20:00",
        "02:30"
      ]
    ],
    "phone": "",
    "tags": [
      "בר",
      "מסיבות",
      "18+"
    ],
    "instagram": "https://www.instagram.com/ruti_club/",
    "link": "https://www.ruti.club/",
    "verified": true,
    "source": "ruti.club (שעות מהאתר הרשמי; פרדספדיה מציין סגור גם בשבת – לאמת)"
  },
  {
    "id": "unicorn",
    "unit": 13,
    "cat": "night",
    "name": "היוניקורן",
    "short": "The Unicorn – מועדון הופעות, תרבות וקהילה",
    "desc": "מרחב תרבות וקהילה שמארח בעיקר מוזיקה חיה. בכל מוצאי שבת – הופעות אקוסטיות. בהופעות: פתיחת דלתות 20:00, תחילת ההופעה 20:30. כתובת: רחוב סיני 11.",
    "hours": [
      [
        "20:30",
        "22:00"
      ],
      null,
      null,
      null,
      [
        "20:00",
        "23:00"
      ],
      null,
      [
        "20:00",
        "23:00"
      ]
    ],
    "phone": "",
    "tags": [
      "מוזיקה חיה",
      "הופעות אקוסטיות במוצ״ש"
    ],
    "instagram": "https://www.instagram.com/unicorn_pardeshanna/",
    "facebook": "https://www.facebook.com/UnicornPardesHanna/",
    "link": "https://theunicorn.co.il/",
    "verified": true,
    "source": "easy.co.il/en/page/27026182 (שעות – לאמת), theunicorn.co.il, urvothamanim.co.il"
  },
  {
    "id": "yolo",
    "unit": 14,
    "cat": "night",
    "name": "יולו פיצה",
    "short": "Yolo Pizza – פאב-פיצרייה ואירועים",
    "desc": "פאב-פיצרייה באווירה שמחה, עם ערבי אירועים כמו סטנדאפ.",
    "hours": null,
    "phone": "",
    "tags": [
      "פיצה",
      "פאב",
      "סטנדאפ"
    ],
    "verified": true,
    "source": "המשתמש (תיקון), restaurantguru, comedybar"
  },
  {
    "id": "thai",
    "unit": 16,
    "cat": "food",
    "name": "המחתרת התאילנדית",
    "short": "מסעדה תאילנדית – הכנפיים המפורסמות",
    "desc": "מסעדה תאילנדית של יואב ושגית צידון, שהתחילה כבסטה מחתרתית ב-2016. ידועה בכנפיים שלה.",
    "hours": [
      null,
      [
        "12:00",
        "21:00"
      ],
      [
        "12:00",
        "21:00"
      ],
      [
        "12:00",
        "21:00"
      ],
      [
        "12:00",
        "21:00"
      ],
      [
        "12:00",
        "15:00"
      ],
      null
    ],
    "phone": "",
    "tags": [
      "תאילנדי"
    ],
    "verified": true,
    "source": "ynet, globes, roaolam.com, vitrina (שעות ממקור אחד – לאמת; כתובת ההגנה 1 או 5)"
  },
  {
    "id": "leiblev",
    "unit": 15,
    "cat": "night",
    "name": "לייבלב",
    "short": "מקום בילוי ערב",
    "desc": "מופיע באתר המתחם ברשימת מקומות הבילוי בערב.",
    "hours": null,
    "phone": "",
    "tags": [],
    "verified": false,
    "source": "urvothamanim.co.il (אין עוד פרטים)"
  },
  {
    "id": "herschele",
    "unit": 17,
    "cat": "food",
    "name": "הרשל'ה",
    "short": "מסעדה בצפון המתחם",
    "desc": "מסעדה בצפון המתחם, מעבר לרחוב.",
    "hours": null,
    "phone": "",
    "tags": [],
    "verified": true,
    "source": "Google Maps (צילום מסך מהמשתמש) – פרטים לאימות"
  },
  {
    "id": "cosmic",
    "unit": 18,
    "cat": "design",
    "name": "Cosmic House",
    "short": "חנות קריסטלים ואבנים",
    "desc": "חנות קריסטלים ואבנים בדרום-מערב המתחם, ליד רחוב סיני.",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "phone": "",
    "tags": [
      "קריסטלים",
      "אבנים"
    ],
    "verified": true,
    "source": "Google Maps + המשתמש",
    "hoursGeneral": true
  },
  {
    "id": "bmxfyvao4",
    "unit": 19,
    "name": "היער",
    "cat": "stay",
    "short": "מתחם גלאמפינג",
    "desc": "אוהלים לשינה, מתחם סדנאות, חתונות ואירועים ביער קסום בטבע",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxfyzbc8",
    "unit": 20,
    "name": "פיצה סול",
    "cat": "food",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxga436b",
    "unit": 21,
    "name": "הבארטר",
    "cat": "secondhand",
    "short": "פיצה וחנות יד שנייה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "o1",
    "unit": 22,
    "name": "ארבע אימהות",
    "cat": "wellness",
    "short": "מתחם רווחה, טיפולים וסדנאות",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o2",
    "unit": 23,
    "name": "ביינג",
    "cat": "wellness",
    "short": "מתחם רווחה, טיפולים וסדנאות",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o3",
    "unit": 24,
    "name": "אומאמי - מרחב נשי",
    "cat": "wellness",
    "short": "מרחב נשי – טיפולים וסדנאות",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o4",
    "unit": 25,
    "name": "פרללו",
    "cat": "night",
    "short": "מתחם אירועים ובר",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o5",
    "unit": 26,
    "name": "לירה סטודיו",
    "cat": "art",
    "short": "סטודיו",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o6",
    "unit": 27,
    "name": "שיר סול",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o7",
    "unit": 28,
    "name": "אומה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o8",
    "unit": 29,
    "name": "יש מאין",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o9",
    "unit": 30,
    "name": "נתלי לוין",
    "cat": "art",
    "short": "סטודיו / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o10",
    "unit": 31,
    "name": "דומו",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o11",
    "unit": 32,
    "name": "פעמוני ירושלים",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o12",
    "unit": 33,
    "name": "סמאיה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o13",
    "unit": 34,
    "name": "ארט׳ קוד",
    "cat": "art",
    "short": "גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o14",
    "unit": 35,
    "name": "קמיליה - בית תה",
    "cat": "coffee",
    "short": "בית תה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o15",
    "unit": 36,
    "name": "הדס מור",
    "cat": "art",
    "short": "סטודיו / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o16",
    "unit": 37,
    "name": "פרימיטיב",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o17",
    "unit": 38,
    "name": "HUGANDTAG",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o18",
    "unit": 39,
    "name": "לגעת במזרח",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o19",
    "unit": 40,
    "name": "אור האותיות",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o20",
    "unit": 41,
    "name": "זוהרת - יד שניה",
    "cat": "secondhand",
    "short": "חנות יד שנייה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o21",
    "unit": 42,
    "name": "אבני אהוה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o22",
    "unit": 43,
    "name": "אראל עתיקות",
    "cat": "secondhand",
    "short": "עתיקות",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o23",
    "unit": 44,
    "name": "הסלון",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o24",
    "unit": 45,
    "name": "תענוג",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o25",
    "unit": 46,
    "name": "כהן העץ",
    "cat": "art",
    "short": "עבודות עץ",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o26",
    "unit": 47,
    "name": "מייוחדת",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o27",
    "unit": 48,
    "name": "טל מור",
    "cat": "art",
    "short": "סטודיו / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o28",
    "unit": 49,
    "name": "ציפורה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o29",
    "unit": 50,
    "name": "אומיקה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o30",
    "unit": 51,
    "name": "סלע ארגמן",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o31",
    "unit": 52,
    "name": "גנדי - נפח זכוכית",
    "cat": "art",
    "short": "נפחות זכוכית",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o32",
    "unit": 53,
    "name": "ננו סטייל",
    "cat": "fashion",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o33",
    "unit": 54,
    "name": "UBK",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o34",
    "unit": 55,
    "name": "סטודיו קרני",
    "cat": "art",
    "short": "סטודיו",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "10:00",
        "18:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o35",
    "unit": 56,
    "name": "עימנו - חנות בר יין",
    "cat": "night",
    "short": "חנות ובר יין",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o36",
    "unit": 57,
    "name": "חוף הצבי",
    "cat": "night",
    "short": "בר",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o37",
    "unit": 58,
    "name": "קריאיישן",
    "cat": "night",
    "short": "בר / אירועים",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o38",
    "unit": 59,
    "name": "ויולה - בר קוקטלים",
    "cat": "night",
    "short": "בר קוקטלים",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o39",
    "unit": 60,
    "name": "חומוס ארגנטינה",
    "cat": "food",
    "short": "חומוסייה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o40",
    "unit": 61,
    "name": "הדיבור",
    "cat": "coffee",
    "short": "בית קפה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o41",
    "unit": 62,
    "name": "סיזן 02",
    "cat": "food",
    "short": "אוכל",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o42",
    "unit": 63,
    "name": "נמל כתום",
    "cat": "food",
    "short": "אוכל",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o43",
    "unit": 64,
    "name": "הדרוזית",
    "cat": "food",
    "short": "אוכל דרוזי",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o44",
    "unit": 65,
    "name": "ספתא",
    "cat": "food",
    "short": "אוכל",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o45",
    "unit": 66,
    "name": "בריא לי",
    "cat": "food",
    "short": "אוכל בריא",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o46",
    "unit": 67,
    "name": "ביינג קפה",
    "cat": "coffee",
    "short": "בית קפה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o47",
    "unit": 68,
    "name": "מר׳ צ׳ורוס",
    "cat": "food",
    "short": "צ׳ורוס",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "23:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "hoursGeneral": true,
    "verified": false,
    "source": "אתר אורוות האמנים – העסקים שלנו (urvothamanim.co.il)"
  }
];

window.ROUTES = [
  {
    "title": "בוקר של שישי",
    "time": "כשעתיים",
    "icon": "☕",
    "text": "ארוחת בוקר עם די-ג׳יי בחצר של קפה הצבי, קפה וקינוח באוליקה, וסיבוב בין חנויות הבוטיק.",
    "stops": [
      "hatzvi",
      "olika",
      "tzurgems"
    ]
  },
  {
    "title": "סיבוב טעימות",
    "time": "צהריים",
    "icon": "🍛",
    "text": "קארי טבעוני באננדה או כנפיים במחתרת התאילנדית – ואחר כך קפה טרי מהקלייה באוליקה.",
    "stops": [
      "ananda",
      "thai",
      "olika"
    ]
  },
  {
    "title": "יוצרים ועבודת יד",
    "time": "כשעה וחצי",
    "icon": "🎨",
    "text": "סטודיו הקרמיקה, תכשיטי אבני החן של TzurGems וחנות הספרים העצמאית.",
    "stops": [
      "studiobapardes",
      "tzurgems",
      "oblomov"
    ]
  },
  {
    "title": "יוצאים בלילה",
    "time": "ערב-לילה",
    "icon": "🎶",
    "text": "פיצה ובירה ביולו, הופעה בטרקלין או ביוניקורן, וממשיכים לבר ולמסיבה ברותי.",
    "stops": [
      "yolo",
      "traklin",
      "unicorn",
      "ruti"
    ]
  }
];

window.EVENTS = [
  {
    "date": "חמישי ושישי",
    "title": "השוק באורוות",
    "text": "שוק איכרים – חקלאים, יצרנים מקומיים ויקבים."
  },
  {
    "date": "שישי",
    "title": "די-ג׳יי בחצר",
    "text": "בקפה הצבי."
  },
  {
    "date": "כל מוצ״ש",
    "title": "הופעות אקוסטיות ביוניקורן",
    "text": "מוזיקה חיה במועדון היוניקורן."
  },
  {
    "date": "לפי לוח",
    "title": "הופעות בטרקלין",
    "text": "דלתות 20:00, הופעה 21:00 – כרטיסים בעמוד הטרקלין."
  },
  {
    "date": "ערבים",
    "title": "מסיבות וערבי בורלסק ברותי",
    "text": "פתוח מ-20:00 עד 02:30."
  }
];

window.COORDS = {
  "hatzvi": [
    32.47203,
    34.981166
  ],
  "ananda": [
    32.471989,
    34.981504
  ],
  "olika": [
    32.472473,
    34.981686
  ],
  "pakapaka": [
    32.472428,
    34.980946
  ],
  "local": [
    32.472288,
    34.980673
  ],
  "traklin": [
    32.472817,
    34.981075
  ],
  "ruti": [
    32.47351,
    34.982513
  ],
  "unicorn": [
    32.471903,
    34.980978
  ],
  "yolo": [
    32.473007,
    34.981831
  ],
  "thai": [
    32.473396,
    34.980335
  ],
  "leiblev": [
    32.472052,
    34.981686
  ],
  "herschele": [
    32.473926,
    34.982464
  ],
  "bmxfyvao4": [
    32.47351,
    34.983022
  ],
  "bmxfyzbc8": [
    32.473822,
    34.982883
  ],
  "bmxga436b": [
    32.472981,
    34.981422
  ]
};

window.FEATURES = [
  {
    "type": "poi",
    "kind": "parking",
    "name": "",
    "ll": [
      32.472636,
      34.981349
    ]
  },
  {
    "type": "poi",
    "kind": "parking",
    "name": "",
    "ll": [
      32.472288,
      34.981842
    ]
  },
  {
    "type": "poi",
    "kind": "parking",
    "name": "",
    "ll": [
      32.47265,
      34.982287
    ]
  },
  {
    "type": "poi",
    "kind": "parking",
    "name": "",
    "ll": [
      32.473134,
      34.982384
    ]
  },
  {
    "type": "poi",
    "kind": "wc",
    "name": "",
    "ll": [
      32.473306,
      34.982437
    ]
  },
  {
    "type": "poi",
    "kind": "wc",
    "name": "",
    "ll": [
      32.472324,
      34.981456
    ]
  },
  {
    "type": "poi",
    "kind": "wc",
    "name": "",
    "ll": [
      32.471767,
      34.980973
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כביש ראשי",
    "lls": [
      [
        32.472989,
        34.980083
      ],
      [
        32.474057,
        34.982437
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כניסה ראשונה",
    "lls": [
      [
        32.473193,
        34.980597
      ],
      [
        32.472414,
        34.981096
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כניסה שניה",
    "lls": [
      [
        32.473433,
        34.981112
      ],
      [
        32.472401,
        34.982185
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כניסה שלישית",
    "lls": [
      [
        32.47374,
        34.981794
      ],
      [
        32.473043,
        34.982427
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כניסה רביעית",
    "lls": [
      [
        32.473609,
        34.982743
      ],
      [
        32.474035,
        34.9824
      ]
    ]
  }
];
