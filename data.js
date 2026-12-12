// =====================================================================
//  נתוני אפליקציית אורוות האומנים – נוצר בעורך המפה (editor.html)
//  hours: 7 ימים (ראשון→שבת), null = סגור; hours: null = שעות לא ידועות
//  COORDS: מיקום כל עסק [קו רוחב, קו אורך]; FEATURES: הסימונים על המפה
// =====================================================================

window.SITE = {
  "name": "אורוות האומנים",
  "subtitle": "פרדס חנה-כרכור",
  "tagline": "אמנות, אוכל ועיצוב באורוות ההיסטוריות",
  "lat": 32.473252,
  "lng": 34.980587,
  "address": "רח׳ היוגב, פרדס חנה-כרכור",
  "navQuery": "אורוות האומנים פרדס חנה-כרכור",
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
    "desc": "בית הקפה הראשון באורוות האומנים (נפתח ב-2018), ברחבת הרכיבה הישנה. ארוחות בוקר, בייגלה וסלטים. די-ג׳יי בחצר בימי שישי.",
    "hours": [
      [
        "08:00",
        "16:00"
      ],
      [
        "08:00",
        "16:00"
      ],
      [
        "08:00",
        "17:00"
      ],
      [
        "08:00",
        "17:00"
      ],
      [
        "08:00",
        "17:00"
      ],
      [
        "08:00",
        "15:00"
      ],
      null
    ],
    "phone": "04-659-5222",
    "tags": [
      "חלבי",
      "ללא תעודת כשרות",
      "די-ג׳יי בשישי"
    ],
    "verified": true,
    "source": "2eat.co.il, easy.co.il, srugim.co.il",
    "hoursFrom": "google",
    "link": "https://www.facebook.com/%D7%94%D7%A6%D7%91%D7%99-%D7%91%D7%99%D7%AA-%D7%A7%D7%A4%D7%94-%D7%91%D7%90%D7%95%D7%A8%D7%95%D7%95%D7%AA-%D7%94%D7%90%D7%9E%D7%A0%D7%99%D7%9D-2041314186109248",
    "googleId": "ChIJq9_kIAkPHRURG2z9qWsdJrI"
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
        "11:00",
        "21:00"
      ],
      [
        "11:00",
        "22:00"
      ],
      [
        "11:00",
        "22:00"
      ],
      [
        "11:00",
        "23:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      null
    ],
    "phone": "",
    "tags": [
      "טבעוני",
      "ללא גלוטן"
    ],
    "verified": true,
    "source": "happycow.net (שעות – לאמת)",
    "hoursFrom": "google",
    "link": "https://www.facebook.com/anandacurryhouse/",
    "googleId": "ChIJ65AEcXQPHRURPMhF7Ed-AFA"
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
        "10:00",
        "23:00"
      ],
      [
        "10:00",
        "23:00"
      ],
      [
        "10:00",
        "00:00"
      ],
      [
        "10:00",
        "00:00"
      ],
      [
        "10:00",
        "01:00"
      ],
      [
        "10:00",
        "15:30"
      ],
      [
        "19:00",
        "00:00"
      ]
    ],
    "phone": "054-830-0789",
    "tags": [
      "קפה קלוי במקום"
    ],
    "verified": true,
    "source": "mako.co.il",
    "hoursFrom": "google",
    "link": "https://www.olika.co.il/",
    "googleId": "ChIJBfmjB_IPHRURq0zn6yERKlA"
  },
  {
    "id": "pakapaka",
    "unit": 5,
    "cat": "food",
    "name": "פאקה פאקה",
    "short": "לאימות – סוג העסק לא ידוע",
    "desc": "הופיע ברשימת מקומות באורוות האומנים, ללא פרטים נוספים.",
    "hours": [
      null,
      [
        "11:00",
        "23:00"
      ],
      [
        "11:00",
        "23:00"
      ],
      [
        "11:00",
        "23:00"
      ],
      [
        "11:00",
        "02:00"
      ],
      [
        "11:00",
        "14:00"
      ],
      null
    ],
    "phone": "054-742-4990",
    "tags": [],
    "verified": false,
    "source": "visit2israel (מקור יחיד)",
    "hoursFrom": "google",
    "link": "http://paka-paka.co.il/",
    "googleId": "ChIJe1OeGc8PHRURb9DxUsMIUDE"
  },
  {
    "id": "studiobapardes",
    "unit": 6,
    "cat": "art",
    "name": "סטודיו בפרדס",
    "short": "סטודיו קרמיקה – קורסים וסדנאות",
    "desc": "סטודיו קרמיקה עם עמדות אובניים ועבודת יד. קורסים וסדנאות, שעות לפי תיאום ולוח הסדנאות.",
    "hours": [
      [
        "00:00",
        "00:00"
      ],
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "phone": "",
    "tags": [
      "סדנאות",
      "בתיאום מראש"
    ],
    "verified": true,
    "source": "migdalor-news.co.il",
    "hoursFrom": "google",
    "googleId": "ChIJLb-iIpkPHRUROspxtPpNn1M"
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
        "20:00"
      ],
      [
        "10:00",
        "20:00"
      ],
      [
        "10:00",
        "20:00"
      ],
      [
        "09:00",
        "16:00"
      ],
      null
    ],
    "phone": "055-977-0927",
    "tags": [],
    "instagram": "https://www.instagram.com/oblomov_book_shop/",
    "verified": false,
    "source": "instagram (עלה בחיפוש על המתחם – לאמת מיקום)",
    "hoursFrom": "google",
    "pinFromGoogle": true,
    "googleId": "ChIJ3aJuQ1oPHRUR7DiY2fkWXbQ"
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
    "hours": [
      [
        "19:00",
        "01:00"
      ],
      [
        "19:00",
        "01:00"
      ],
      [
        "19:00",
        "01:00"
      ],
      [
        "19:00",
        "01:00"
      ],
      [
        "19:00",
        "02:00"
      ],
      null,
      [
        "20:00",
        "01:30"
      ]
    ],
    "phone": "055-910-4220",
    "tags": [
      "בר"
    ],
    "verified": false,
    "source": "tiuli.com (לאמת מיקום)",
    "hoursFrom": "google",
    "link": "https://ontopo.com/he/il/page/84288187?source=whatsapp",
    "googleId": "ChIJo0lCu6oPHRURThaalZzpA6M"
  },
  {
    "id": "traklin",
    "unit": 11,
    "cat": "night",
    "name": "הטרקלין",
    "short": "מועדון הופעות ואירועים",
    "desc": "מועדון הופעות חיות ואירועים במתחם. דלתות נפתחות בדרך כלל ב-20:00 וההופעה מתחילה ב-21:00 (לפי אירוע). לוח הופעות וכרטיסים בעמודי המועדון.",
    "hours": [
      [
        "18:30",
        "02:00"
      ],
      [
        "18:30",
        "02:00"
      ],
      [
        "18:30",
        "02:00"
      ],
      [
        "18:30",
        "02:00"
      ],
      [
        "18:30",
        "02:00"
      ],
      [
        "11:00",
        "18:00"
      ],
      null
    ],
    "phone": "058-402-0282",
    "tags": [
      "מוזיקה חיה",
      "כרטיסים מראש"
    ],
    "facebook": "https://www.facebook.com/TraklinPardesHanna/",
    "instagram": "https://www.instagram.com/traklin_pardes_hanna/",
    "link": "https://traklin.emeklive.co.il/",
    "verified": true,
    "source": "urvothamanim.co.il, facebook, emeklive",
    "hoursFrom": "google",
    "googleId": "ChIJd99jZhMPHRURIWwoN3S-u0I"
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
        "04:00"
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
    "source": "ruti.club (שעות מהאתר הרשמי; פרדספדיה מציין סגור גם בשבת – לאמת)",
    "hoursFrom": "google",
    "googleId": "ChIJ2_w5uAUPHRURcS7_ioLNyPQ"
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
    "source": "easy.co.il/en/page/27026182 (שעות – לאמת), theunicorn.co.il, urvothamanim.co.il",
    "hoursFrom": "google",
    "googleId": "ChIJY05lgt8PHRURTWIRZHNWU6E"
  },
  {
    "id": "yolo",
    "unit": 14,
    "cat": "night",
    "name": "יולו פיצה",
    "short": "Yolo Pizza – פאב-פיצרייה ואירועים",
    "desc": "פאב-פיצרייה באווירה שמחה, עם ערבי אירועים כמו סטנדאפ.",
    "hours": [
      null,
      null,
      [
        "19:00",
        "01:00"
      ],
      [
        "19:00",
        "01:00"
      ],
      [
        "19:00",
        "01:00"
      ],
      null,
      [
        "20:00",
        "01:00"
      ]
    ],
    "phone": "",
    "tags": [
      "פיצה",
      "פאב",
      "סטנדאפ"
    ],
    "verified": true,
    "source": "המשתמש (תיקון), restaurantguru, comedybar",
    "hoursFrom": "google",
    "googleId": "ChIJ3z0EiLMPHRURLRvOTVKIUn8"
  },
  {
    "id": "thai",
    "unit": 16,
    "cat": "food",
    "name": "המחתרת התאילנדית",
    "short": "מסעדה תאילנדית – הכנפיים המפורסמות",
    "desc": "מסעדה תאילנדית של יואב ושגית צידון, שהתחילה כבסטה מחתרתית ב-2016. ידועה בכנפיים שלה.",
    "hours": [
      [
        "12:00",
        "22:00"
      ],
      [
        "12:00",
        "22:00"
      ],
      [
        "12:00",
        "22:00"
      ],
      [
        "12:00",
        "22:00"
      ],
      [
        "12:00",
        "22:00"
      ],
      null,
      null
    ],
    "phone": "051-202-0590",
    "tags": [
      "תאילנדי"
    ],
    "verified": true,
    "source": "ynet, globes, roaolam.com, vitrina (שעות ממקור אחד – לאמת; כתובת ההגנה 1 או 5)",
    "hoursFrom": "google",
    "googleId": "ChIJkT78v08OHRUR2C0ir0S4X3Q"
  },
  {
    "id": "leiblev",
    "unit": 15,
    "cat": "night",
    "name": "לייבלב",
    "short": "מקום בילוי ערב",
    "desc": "מופיע באתר המתחם ברשימת מקומות הבילוי בערב.",
    "hours": [
      [
        "09:00",
        "23:55"
      ],
      [
        "09:00",
        "23:55"
      ],
      [
        "09:00",
        "23:55"
      ],
      [
        "09:00",
        "23:55"
      ],
      [
        "09:00",
        "23:55"
      ],
      [
        "09:00",
        "15:30"
      ],
      [
        "19:00",
        "23:30"
      ]
    ],
    "phone": "050-900-0333",
    "tags": [],
    "verified": false,
    "source": "urvothamanim.co.il (אין עוד פרטים)",
    "hoursFrom": "google",
    "googleId": "ChIJT2UHsXsPHRUR2OG-3CwJhJg"
  },
  {
    "id": "herschele",
    "unit": 17,
    "cat": "food",
    "name": "הרשל'ה",
    "short": "מסעדה בצפון המתחם",
    "desc": "מסעדה בצפון המתחם, מעבר לרחוב.",
    "hours": [
      [
        "09:30",
        "22:00"
      ],
      [
        "09:30",
        "22:00"
      ],
      [
        "09:30",
        "22:00"
      ],
      [
        "09:30",
        "22:00"
      ],
      [
        "09:30",
        "23:00"
      ],
      [
        "09:30",
        "14:00"
      ],
      [
        "19:00",
        "23:00"
      ]
    ],
    "phone": "04-659-6488",
    "tags": [],
    "verified": true,
    "source": "Google Maps (צילום מסך מהמשתמש) – פרטים לאימות",
    "hoursFrom": "google",
    "googleId": "ChIJe4do8xUPHRUR7KxjiCGClek"
  },
  {
    "id": "cosmic",
    "unit": 18,
    "cat": "design",
    "name": "Cosmic House",
    "short": "חנות קריסטלים ואבנים",
    "desc": "חנות קריסטלים ואבנים בדרום-מערב המתחם, ליד רחוב סיני.",
    "hours": [
      null,
      [
        "10:00",
        "16:00"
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
        "20:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      null
    ],
    "phone": "053-966-0426",
    "tags": [
      "קריסטלים",
      "אבנים"
    ],
    "verified": true,
    "source": "Google Maps + המשתמש",
    "hoursFrom": "google",
    "link": "https://www.cosmi.co.il/",
    "pinFromGoogle": true,
    "googleId": "ChIJaYROr54PHRURBHV6GV4AKG0"
  },
  {
    "id": "bmxfyvao4",
    "unit": 19,
    "name": "היער",
    "cat": "stay",
    "short": "מתחם גלאמפינג",
    "desc": "אוהלים לשינה, מתחם סדנאות, חתונות ואירועים ביער קסום בטבע",
    "tags": [],
    "phone": "050-237-7577",
    "hours": null,
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJv3_hDaoPHRURcQ7-uXlg1GQ"
  },
  {
    "id": "bmxfyzbc8",
    "unit": 20,
    "name": "פיצה סול",
    "cat": "food",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "054-767-4345",
    "hours": [
      null,
      null,
      null,
      null,
      [
        "13:30",
        "22:30"
      ],
      null,
      [
        "17:00",
        "22:30"
      ]
    ],
    "verified": true,
    "source": "עורך המפה",
    "hoursFrom": "google",
    "link": "https://instagram.com/soul_pizza_il",
    "googleId": "ChIJq6bNy0UOHRURmlQaTy_jaCs"
  },
  {
    "id": "bmxga436b",
    "unit": 21,
    "name": "הבארטר",
    "cat": "secondhand",
    "short": "פיצה וחנות יד שנייה",
    "desc": "",
    "tags": [],
    "phone": "054-321-9623",
    "hours": [
      [
        "19:30",
        "00:00"
      ],
      null,
      null,
      [
        "19:30",
        "00:00"
      ],
      [
        "19:30",
        "00:00"
      ],
      null,
      [
        "19:30",
        "00:00"
      ]
    ],
    "verified": true,
    "source": "עורך המפה",
    "hoursFrom": "google",
    "googleId": "ChIJnW4wIwAPHRURgWuCqpyyWkM"
  },
  {
    "id": "o1",
    "unit": 22,
    "name": "ארבע אימהות",
    "cat": "wellness",
    "short": "מתחם רווחה, טיפולים וסדנאות",
    "desc": "",
    "tags": [],
    "phone": "052-336-4447",
    "hours": [
      [
        "08:00",
        "00:00"
      ],
      [
        "08:00",
        "00:00"
      ],
      [
        "08:00",
        "00:00"
      ],
      [
        "08:00",
        "00:00"
      ],
      [
        "08:00",
        "00:00"
      ],
      [
        "08:00",
        "15:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://www.arbaimahot.com/",
    "pinFromGoogle": true,
    "googleId": "ChIJSSTbiY8PHRURZAsWCf7uSaw"
  },
  {
    "id": "o2",
    "unit": 23,
    "name": "ביינג",
    "cat": "wellness",
    "short": "מתחם רווחה, טיפולים וסדנאות",
    "desc": "",
    "tags": [],
    "phone": "055-684-6313",
    "hours": [
      [
        "08:00",
        "22:00"
      ],
      [
        "08:00",
        "22:00"
      ],
      [
        "08:00",
        "22:00"
      ],
      [
        "08:00",
        "22:00"
      ],
      [
        "08:00",
        "22:00"
      ],
      [
        "08:00",
        "16:30"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://www.beingspace.co.il/",
    "googleId": "ChIJj1Als-0PHRURvydIIghC6Cg"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o6",
    "unit": 27,
    "name": "שיר סול",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "052-848-8898",
    "hours": [
      null,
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
        "15:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://www.shirsol.com/",
    "googleId": "ChIJg4bGJWoPHRURoVRt286Qr9s"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o9",
    "unit": 30,
    "name": "נתלי לוין",
    "cat": "art",
    "short": "סטודיו / גלריה",
    "desc": "",
    "tags": [],
    "phone": "052-690-0914",
    "hours": [
      null,
      null,
      null,
      [
        "11:00",
        "16:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://natalylevin.com/",
    "googleId": "ChIJa9bKpqoPHRURiY-Sx8w-jUU"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o13",
    "unit": 34,
    "name": "ארט׳ קוד",
    "cat": "art",
    "short": "גלריה",
    "desc": "",
    "tags": [],
    "phone": "055-687-3989",
    "hours": [
      null,
      null,
      [
        "10:00",
        "16:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      [
        "10:00",
        "15:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://www.earthcode.co.il/",
    "googleId": "ChIJG-blPb0RHBURpFAvwQTbVRE"
  },
  {
    "id": "o14",
    "unit": 35,
    "name": "קמיליה - בית תה",
    "cat": "coffee",
    "short": "בית תה",
    "desc": "",
    "tags": [],
    "phone": "052-511-1960",
    "hours": [
      null,
      null,
      [
        "12:00",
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
        "16:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://www.teahouse.co.il/",
    "googleId": "ChIJ-QePliUPHRURhI4iR3t3Cds"
  },
  {
    "id": "o15",
    "unit": 36,
    "name": "הדס מור",
    "cat": "art",
    "short": "סטודיו / גלריה",
    "desc": "",
    "tags": [],
    "phone": "054-392-9290",
    "hours": [
      null,
      null,
      [
        "10:00",
        "16:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://www.hadasmor.com/",
    "googleId": "ChIJ3-hX57APHRUREWyOH2tSHMc"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o18",
    "unit": 39,
    "name": "לגעת במזרח",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "052-649-5999",
    "hours": [
      null,
      [
        "12:00",
        "20:00"
      ],
      [
        "12:00",
        "20:00"
      ],
      [
        "12:00",
        "20:00"
      ],
      [
        "11:00",
        "23:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://www.touchfromtheeast.co.il/",
    "pinFromGoogle": true,
    "googleId": "ChIJoUvT7z0PHRURrLoJCW9LPOs"
  },
  {
    "id": "o19",
    "unit": 40,
    "name": "אור האותיות",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "050-991-9111",
    "hours": [
      null,
      null,
      [
        "11:00",
        "18:00"
      ],
      [
        "11:00",
        "18:00"
      ],
      [
        "11:00",
        "18:00"
      ],
      [
        "10:00",
        "15:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://or-ot.co.il/",
    "googleId": "ChIJKaj5FZgPHRUR6uCYfXNdMFs"
  },
  {
    "id": "o20",
    "unit": 41,
    "name": "זוהרת - יד שניה",
    "cat": "secondhand",
    "short": "חנות יד שנייה",
    "desc": "",
    "tags": [],
    "phone": "052-379-4494",
    "hours": [
      null,
      null,
      [
        "11:00",
        "17:00"
      ],
      [
        "11:00",
        "17:00"
      ],
      [
        "11:00",
        "20:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://www.stylist-it.com/zoheret",
    "googleId": "ChIJgYTXEVsFHRURIHmaKBpiw0o"
  },
  {
    "id": "o21",
    "unit": 42,
    "name": "אבני אהוה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "052-861-7615",
    "hours": [
      null,
      null,
      [
        "11:00",
        "16:00"
      ],
      [
        "11:00",
        "19:00"
      ],
      [
        "11:00",
        "21:00"
      ],
      [
        "11:00",
        "15:30"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://ahavastones.co.il/",
    "googleId": "ChIJUbzIXgUPHRURi-I_oE6wE8I"
  },
  {
    "id": "o22",
    "unit": 43,
    "name": "אראל עתיקות",
    "cat": "secondhand",
    "short": "עתיקות",
    "desc": "",
    "tags": [],
    "phone": "052-450-0045",
    "hours": [
      null,
      [
        "11:00",
        "17:00"
      ],
      [
        "11:00",
        "17:00"
      ],
      [
        "11:00",
        "17:00"
      ],
      [
        "11:00",
        "17:00"
      ],
      [
        "10:00",
        "14:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://erelantiques.net/",
    "pinFromGoogle": true,
    "googleId": "ChIJucGUZxMVHRURMW2YzArmoTo"
  },
  {
    "id": "o23",
    "unit": 44,
    "name": "הסלון",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "050-466-0617",
    "hours": [
      null,
      null,
      [
        "10:00",
        "15:00"
      ],
      null,
      null,
      [
        "10:00",
        "13:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "googleId": "ChIJpc5I4_0PHRURUbKuEttzXR0"
  },
  {
    "id": "o25",
    "unit": 46,
    "name": "כהן העץ",
    "cat": "art",
    "short": "עבודות עץ",
    "desc": "",
    "tags": [],
    "phone": "054-447-5967",
    "hours": [
      [
        "09:00",
        "17:00"
      ],
      [
        "09:00",
        "17:00"
      ],
      [
        "09:00",
        "17:00"
      ],
      [
        "09:00",
        "17:00"
      ],
      [
        "09:00",
        "17:00"
      ],
      [
        "10:00",
        "15:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://thewoodpriest.co.il/",
    "pinFromGoogle": true,
    "googleId": "ChIJiQNXVIYPHRURHminTkwTgog"
  },
  {
    "id": "o26",
    "unit": 47,
    "name": "מייוחדת",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "050-345-5507",
    "hours": [
      [
        "11:00",
        "16:00"
      ],
      [
        "10:00",
        "19:00"
      ],
      [
        "10:00",
        "19:00"
      ],
      [
        "10:00",
        "20:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      [
        "11:00",
        "16:00"
      ]
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://mey-art.com/",
    "googleId": "ChIJ4xqCunUPHRURRi_dLowVMZE"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o28",
    "unit": 49,
    "name": "ציפורה",
    "cat": "design",
    "short": "חנות / גלריה",
    "desc": "",
    "tags": [],
    "phone": "050-913-0467",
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "link": "https://tobejewelry.com/",
    "googleId": "ChIJpbjAxmXXAhURKhzBK7s67i0"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "pinFromGoogle": true,
    "googleId": "ChIJDe-oeisPHRURnqd7irbJvGE"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "o37",
    "unit": 58,
    "name": "קריאיישן",
    "cat": "night",
    "short": "בר / אירועים",
    "desc": "",
    "tags": [],
    "phone": "052-290-9932",
    "hours": [
      null,
      [
        "10:00",
        "14:00"
      ],
      [
        "10:00",
        "14:00"
      ],
      null,
      [
        "20:00",
        "00:00"
      ],
      null,
      [
        "20:00",
        "00:00"
      ]
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "googleId": "ChIJTT3oT2cPHRURBBecKD-GaxI"
  },
  {
    "id": "o38",
    "unit": 59,
    "name": "ויולה - בר קוקטלים",
    "cat": "night",
    "short": "בר קוקטלים",
    "desc": "",
    "tags": [],
    "phone": "055-997-5369",
    "hours": [
      [
        "19:00",
        "00:00"
      ],
      [
        "19:00",
        "00:00"
      ],
      [
        "19:00",
        "00:00"
      ],
      [
        "19:00",
        "00:00"
      ],
      [
        "19:00",
        "01:00"
      ],
      null,
      [
        "19:00",
        "01:00"
      ]
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "http://ontopo.com/65896962?source=google",
    "googleId": "ChIJ93xAHwAPHRURArzjToe306Q"
  },
  {
    "id": "o39",
    "unit": 60,
    "name": "חומוס ארגנטינה",
    "cat": "food",
    "short": "חומוסייה",
    "desc": "",
    "tags": [],
    "phone": "054-496-9007",
    "hours": [
      null,
      [
        "11:00",
        "16:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      [
        "10:30",
        "16:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "link": "https://hummusargentina.co.il/",
    "googleId": "ChIJNYx6r9wPHRURf_iAVLYiGD8"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
      null,
      [
        "20:00",
        "00:00"
      ],
      [
        "19:00",
        "00:00"
      ],
      [
        "19:00",
        "00:00"
      ],
      [
        "19:00",
        "00:00"
      ],
      [
        "11:00",
        "16:30"
      ],
      [
        "20:00",
        "00:00"
      ]
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "googleId": "ChIJH6Bq2RYPHRURCcAdFcjtlV4"
  },
  {
    "id": "o43",
    "unit": 64,
    "name": "הדרוזית",
    "cat": "food",
    "short": "אוכל דרוזי",
    "desc": "",
    "tags": [],
    "phone": "054-837-7809",
    "hours": [
      null,
      [
        "09:00",
        "17:00"
      ],
      [
        "09:00",
        "17:00"
      ],
      [
        "09:00",
        "17:00"
      ],
      [
        "16:00",
        "00:00"
      ],
      [
        "06:00",
        "17:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "googleId": "ChIJe1fY72wPHRUR3NzQOgSjjls"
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
        "10:00",
        "01:00"
      ],
      [
        "10:00",
        "01:00"
      ],
      [
        "10:00",
        "01:00"
      ],
      [
        "10:00",
        "01:00"
      ],
      [
        "10:00",
        "03:00"
      ],
      [
        "10:00",
        "19:00"
      ],
      [
        "19:00",
        "01:00"
      ]
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "hoursFrom": "google",
    "googleId": "ChIJ42_um7QPHRURyh-u8D5pkTI"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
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
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)"
  },
  {
    "id": "g1",
    "unit": 69,
    "name": "קפה רוסו",
    "cat": "coffee",
    "short": "בית קפה",
    "desc": "",
    "tags": [],
    "phone": "054-460-1779",
    "hours": [
      null,
      null,
      null,
      [
        "09:00",
        "14:00"
      ],
      [
        "09:00",
        "14:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursFrom": "google",
    "link": "https://www.instagram.com/russo_coffee?igsh=M3JiM3oyYmcxcG1m",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJa1JTyfkPHRURlcg-CnP0uUE"
  },
  {
    "id": "g2",
    "unit": 70,
    "name": "הפודי של ברבי",
    "cat": "food",
    "short": "פוד טראק – פיתות ואסאדו",
    "desc": "",
    "tags": [],
    "phone": "073-327-7266",
    "hours": [
      null,
      [
        "12:00",
        "18:30"
      ],
      [
        "12:00",
        "18:30"
      ],
      [
        "12:00",
        "18:30"
      ],
      [
        "12:00",
        "22:30"
      ],
      [
        "12:00",
        "16:00"
      ],
      null
    ],
    "hoursFrom": "google",
    "link": "https://tabitisrael.co.il/site/%D7%94%D7%A4%D7%95%D7%93%D7%99-%D7%A9%D7%9C-%D7%91%D7%A8%D7%91%D7%99",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJ0Qu7P7gPHRURAFcsKJXNoSc"
  },
  {
    "id": "g3",
    "unit": 71,
    "name": "BTB Tacos",
    "cat": "food",
    "short": "טאקו",
    "desc": "",
    "tags": [],
    "phone": "052-328-4077",
    "hours": [
      null,
      null,
      null,
      null,
      [
        "16:00",
        "00:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursFrom": "google",
    "link": "http://www.btbfoodfirst.com/",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJSyN2HgAPHRURuU2SMr4pnlw"
  },
  {
    "id": "g4",
    "unit": 72,
    "name": "Casalinga",
    "cat": "food",
    "short": "מסעדה",
    "desc": "",
    "tags": [],
    "phone": "055-456-8111",
    "hours": [
      [
        "08:00",
        "16:00"
      ],
      [
        "08:00",
        "16:00"
      ],
      [
        "08:00",
        "23:00"
      ],
      [
        "08:00",
        "23:30"
      ],
      [
        "08:00",
        "23:30"
      ],
      [
        "08:00",
        "16:00"
      ],
      [
        "20:00",
        "23:30"
      ]
    ],
    "hoursFrom": "google",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJVT5qExcPHRURdtyQr54d8_A"
  },
  {
    "id": "g5",
    "unit": 73,
    "name": "המכוילה",
    "cat": "night",
    "short": "בר",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJEZ2oRiAPHRUR3uEQlsQEm0M"
  },
  {
    "id": "g6",
    "unit": 74,
    "name": "אדמת פרא",
    "cat": "art",
    "short": "גלריה לאמנות",
    "desc": "",
    "tags": [],
    "phone": "050-640-3249",
    "hours": [
      [
        "10:00",
        "17:00"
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
        "19:00"
      ],
      [
        "10:00",
        "19:00"
      ],
      [
        "09:30",
        "16:00"
      ],
      null
    ],
    "hoursFrom": "google",
    "link": "https://www.facebook.com/profile.php?id=100089478540727&mibextid=ZbWKwL",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJJRpYGh4PHRURRoiWyxTpuJM"
  },
  {
    "id": "g7",
    "unit": 75,
    "name": "Blue Velvet",
    "cat": "fashion",
    "short": "בגדי וינטג׳",
    "desc": "",
    "tags": [],
    "phone": "050-630-8168",
    "hours": null,
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJ00SvpW4RHRUR81SgNs3KTHQ"
  },
  {
    "id": "g8",
    "unit": 76,
    "name": "המאורה",
    "cat": "design",
    "short": "חנות",
    "desc": "",
    "tags": [],
    "phone": "050-889-5581",
    "hours": [
      [
        "11:00",
        "18:00"
      ],
      [
        "11:00",
        "18:00"
      ],
      null,
      [
        "11:00",
        "18:00"
      ],
      [
        "11:00",
        "00:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      null
    ],
    "hoursFrom": "google",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJdYF4kdQPHRURE4IW4e3wFFo"
  },
  {
    "id": "g10",
    "unit": 78,
    "name": "Yaarit Bukanet",
    "cat": "design",
    "short": "חנות מתנות",
    "desc": "",
    "tags": [],
    "phone": "054-682-1885",
    "hours": [
      null,
      null,
      null,
      [
        "10:00",
        "19:00"
      ],
      [
        "10:00",
        "19:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "hoursFrom": "google",
    "link": "http://www.yaaritbukanet.com/",
    "verified": false,
    "source": "Google Places",
    "googleId": "ChIJE4GuCTMPHRURVK_GiApg2Dw"
  },
  {
    "id": "bmxk7ot5y",
    "unit": 79,
    "name": "11",
    "cat": "night",
    "short": "מועדון לילה",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk7qz09",
    "unit": 80,
    "name": "בסלון של אפרים",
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
    "id": "bmxk7tcdw",
    "unit": 81,
    "name": "המרכז ללימוד תורה - TLC",
    "cat": "food",
    "short": "בית כנסת",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk7vhu0",
    "unit": 82,
    "name": "בית אהוה",
    "cat": "night",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk7xy54",
    "unit": 83,
    "name": "דנסקי",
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
    "id": "bmxk811ko",
    "unit": 84,
    "name": "תכשיטי מרפא",
    "cat": "art",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk82gju",
    "unit": 85,
    "name": "החצר של סבא",
    "cat": "food",
    "short": "בר יין ואירועים",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk8dmkk",
    "unit": 87,
    "name": "צור טאטו",
    "cat": "art",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk8ptrj",
    "unit": 88,
    "name": "לגעת בחומר",
    "cat": "art",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk8r9oh",
    "unit": 89,
    "name": "מיטליקה",
    "cat": "art",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk8sjy6",
    "unit": 90,
    "name": "טבע בר",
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
    "id": "bmxk8vly7",
    "unit": 91,
    "name": "פארק הבמבוק",
    "cat": "kids",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk94h8v",
    "unit": 92,
    "name": "הסנוקר של נחמן",
    "cat": "night",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk9cnq2",
    "unit": 93,
    "name": "השוק באורוות",
    "cat": "food",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": [
      null,
      null,
      null,
      null,
      [
        "18:00",
        "23:30"
      ],
      [
        "10:00",
        "16:00"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk9fiih",
    "unit": 94,
    "name": "עץ עד",
    "cat": "art",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk9hvjb",
    "unit": 95,
    "name": "ע.מ. שיווק והפצה",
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
    "id": "bmxk9kdhf",
    "unit": 96,
    "name": "עולם הקרח",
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
    "id": "bmxk9n61d",
    "unit": 97,
    "name": "הגן של שלומי",
    "cat": "food",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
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
    32.471985,
    34.981148
  ],
  "ananda": [
    32.471951,
    34.981492
  ],
  "olika": [
    32.472489,
    34.981678
  ],
  "pakapaka": [
    32.472367,
    34.980901
  ],
  "local": [
    32.472288,
    34.980673
  ],
  "traklin": [
    32.472786,
    34.981075
  ],
  "ruti": [
    32.473489,
    34.982506
  ],
  "unicorn": [
    32.471887,
    34.980976
  ],
  "yolo": [
    32.473005,
    34.981771
  ],
  "thai": [
    32.473396,
    34.980335
  ],
  "leiblev": [
    32.471952,
    34.981688
  ],
  "herschele": [
    32.473893,
    34.982444
  ],
  "bmxfyvao4": [
    32.473625,
    34.98281
  ],
  "bmxfyzbc8": [
    32.473777,
    34.98282
  ],
  "bmxga436b": [
    32.472981,
    34.981422
  ],
  "o2": [
    32.47218,
    34.980826
  ],
  "o20": [
    32.472387,
    34.981471
  ],
  "o36": [
    32.472087,
    34.981441
  ],
  "o37": [
    32.473627,
    34.981762
  ],
  "o39": [
    32.473111,
    34.981354
  ],
  "o42": [
    32.472681,
    34.981713
  ],
  "o43": [
    32.472155,
    34.981567
  ],
  "o44": [
    32.472404,
    34.981508
  ],
  "o23": [
    32.473905,
    34.982897
  ],
  "oblomov": [
    32.471923,
    34.981424
  ],
  "cosmic": [
    32.471909,
    34.981387
  ],
  "o1": [
    32.4718,
    34.981059
  ],
  "o18": [
    32.472293,
    34.981277
  ],
  "o22": [
    32.472773,
    34.982418
  ],
  "o25": [
    32.472693,
    34.982528
  ],
  "o34": [
    32.473042,
    34.980761
  ],
  "g2": [
    32.472946,
    34.980828
  ],
  "g8": [
    32.472458,
    34.981623
  ],
  "o47": [
    32.472306,
    34.980928
  ],
  "o46": [
    32.472231,
    34.980948
  ],
  "o31": [
    32.472599,
    34.98161
  ],
  "o26": [
    32.472096,
    34.981922
  ],
  "o17": [
    32.472475,
    34.981651
  ],
  "o7": [
    32.47194,
    34.981456
  ],
  "o4": [
    32.473672,
    34.982198
  ],
  "o3": [
    32.471645,
    34.981135
  ],
  "o19": [
    32.471883,
    34.981496
  ],
  "bmxk7ot5y": [
    32.473597,
    34.982448
  ],
  "bmxk7qz09": [
    32.473223,
    34.982506
  ],
  "bmxk7tcdw": [
    32.472971,
    34.98246
  ],
  "bmxk7vhu0": [
    32.472812,
    34.982259
  ],
  "bmxk7xy54": [
    32.472505,
    34.981704
  ],
  "bmxk811ko": [
    32.472448,
    34.981593
  ],
  "bmxk82gju": [
    32.472434,
    34.981573
  ],
  "o21": [
    32.472418,
    34.981541
  ],
  "o15": [
    32.471897,
    34.981345
  ],
  "o8": [
    32.471879,
    34.981288
  ],
  "o12": [
    32.471823,
    34.98118
  ],
  "bmxk8dmkk": [
    32.471688,
    34.981058
  ],
  "o29": [
    32.471755,
    34.981267
  ],
  "o6": [
    32.471803,
    34.981368
  ],
  "o13": [
    32.471825,
    34.981406
  ],
  "o14": [
    32.471843,
    34.981431
  ],
  "o11": [
    32.471861,
    34.981463
  ],
  "bmxk8ptrj": [
    32.472424,
    34.981301
  ],
  "bmxk8r9oh": [
    32.472472,
    34.981367
  ],
  "bmxk8sjy6": [
    32.472505,
    34.981436
  ],
  "o38": [
    32.472545,
    34.981509
  ],
  "o10": [
    32.472575,
    34.981559
  ],
  "bmxk8vly7": [
    32.472861,
    34.981921
  ],
  "bmxk94h8v": [
    32.472573,
    34.981772
  ],
  "bmxk9cnq2": [
    32.472613,
    34.980888
  ],
  "bmxk9fiih": [
    32.472576,
    34.980635
  ],
  "bmxk9hvjb": [
    32.47286,
    34.980651
  ],
  "g1": [
    32.473184,
    34.980684
  ],
  "bmxk9kdhf": [
    32.473375,
    34.981311
  ],
  "studiobapardes": [
    32.473385,
    34.981984
  ],
  "bmxk9n61d": [
    32.473305,
    34.981952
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
      32.471747,
      34.981009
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
