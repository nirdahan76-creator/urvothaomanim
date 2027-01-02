// =====================================================================
//  נתוני אפליקציית אורוות האומנים – נוצר בעורך המפה (editor.html)
//  hours: 7 ימים (ראשון→שבת), null = סגור; hours: null = שעות לא ידועות
//  COORDS: מיקום כל עסק [קו רוחב, קו אורך]; FEATURES: הסימונים על המפה
//  EVENTS: אירועים – day (תאריך) או weekly (ימים קבועים, 0=ראשון) או label, ועוד time, biz, link
// =====================================================================

window.SITE = {
  "passport": {
    "active": false,
    "goal": 5,
    "prize": "",
    "where": "",
    "period": "2026-12-13",
    "codes": {}
  },
  "stats": {
    "umami": "527cbcf9-b2a7-4495-b209-9e43a1c69fc4"
  },
  "name": "אורוות האומנים",
  "subtitle": "פרדס חנה-כרכור",
  "tagline": "אמנות, אוכל ועיצוב באורוות ההיסטוריות",
  "lat": 32.473226,
  "lng": 34.980585,
  "address": "רח׳ היוגב, פרדס חנה-כרכור",
  "navQuery": "אורוות האומנים פרדס חנה-כרכור",
  "phone": "",
  "instagram": "https://www.instagram.com/urvotamanim/",
  "website": "https://urvothamanim.co.il/",
  "facebook": "https://www.facebook.com/urvotpardeshana/",
  "generalHours": "חנויות וגלריות: א׳–ה׳ 10:00–18:00 · ו׳ 09:00–15:00 (או עד שעה לפני שבת) · אוכל, קפה ובילוי: א׳–ה׳ 09:00–23:00 · ו׳ 09:00–15:00 · מוצ״ש 19:00–23:00",
  "club": {
    "active": true,
    "pitch": "הצטרפו בחינם וקבלו הטבות, מבצעים והנחות",
    "form": "https://docs.google.com/forms/d/e/1FAIpQLSdePwwO0eZimxKuYU8n7wK4hGZOjJFq2oP_IE9R1cX_Ahd3Kg/formResponse",
    "fields": {
      "member": "entry.1229951884",
      "action": "entry.1925977242",
      "name": "entry.52753462",
      "phone": "entry.2068714597",
      "email": "entry.328874548",
      "consent": "entry.1144895974"
    }
  }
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
  },
  {
    "id": "community",
    "label": "שירותים וקהילה",
    "icon": "🤝"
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
    "phone": "0547699254",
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
    "name": "הבית הקוסמי",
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
    "desc": "מתחם גלמפינג ואירועים בטבע: אוהלי לינה זוגיים ממוזגים, אוהלים גדולים לסדנאות, ריטריטים וימי גיבוש, וחתונות ואירועים עד 250 איש. בתיאום מראש.",
    "tags": [],
    "phone": "050-237-7577",
    "hours": null,
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJv3_hDaoPHRURcQ7-uXlg1GQ",
    "link": "https://mekomot-eruim.co.il/businesses/hayaar-pardeshana",
    "featured": true,
    "whatsapp": "0502377577",
    "instagram": "https://www.instagram.com/hayaar_glamping?igsh=MTVhZWsyc2NkbGlpdg%3D%3D&utm_source=qr",
    "facebook": "https://www.facebook.com/share/1Mrf3jHQmg/",
    "coupon": {
      "title": "10% הנחה",
      "terms": "בתיאום מוקדם ועל בסיס מקום פנוי",
      "members": true
    }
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
    "name": "ביאינג",
    "cat": "wellness",
    "short": "מרכז וולנס לגוף ולנפש",
    "desc": "מרחב לנוע, לנשום ולהיות - שפע שיעורי כושר ותנועה, אקסטטיק דאנס, מרחב עבודה, מתחם ריקאברי (סאונה וקרח) וקהילה של אנשים מקסימים 🩵 \nבית קפה ובר בריאות פתוח לכולםן🌱",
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
        "16:00"
      ],
      [
        "17:00",
        "22:00"
      ]
    ],
    "verified": true,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "link": "https://www.beingspace.co.il/",
    "googleId": "ChIJj1Als-0PHRURvydIIghC6Cg",
    "instagram": "https://www.instagram.com/being.wellness.center?dmpr=dzB5ODd5YjhvMm9h&utm_source=qr",
    "facebook": "https://www.facebook.com/share/19xvmC2yTN/?mibextid=wwXIfr",
    "tiktok": "https://www.tiktok.com/@being.wellness.cen?_r=1&_t=ZS-9CdBWnlqQ4a",
    "photos": [
      "img/o2-my8nxiqj.jpg",
      "img/o2-my8nxkqa.jpg",
      "img/o2-my8nxne3.jpg",
      "img/o2-my8nxozz.jpg",
      "img/o2-my8nxqub.jpg"
    ]
  },
  {
    "id": "o3",
    "unit": 24,
    "name": "אומאמי - מרחב נשי",
    "cat": "wellness",
    "short": "מרחב נשי – טיפולים וסדנאות",
    "desc": "",
    "tags": [],
    "phone": "0525588500",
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
    "id": "o17",
    "unit": 38,
    "name": "האג אנד טאג",
    "cat": "design",
    "short": "חנות מתנות , פרחים יבשים וסדנאות יצירה",
    "desc": "האג אנד טאג הוא מותג עם מוצרים מקוריים ביצור מקומי ועבודת יד, תוכלו למצוא אצלנו מוצרי נייר, טקסטים מיוחדים, זרים יבשים בעבודת יד, מתנות יחודיות לבית, לאנשים וגם לעצמכם.\nבמקום מתקיימות סדנאות לפרטיים וארגונים  מסוג SLOW CRAFT בתחומים של פרחים ויצירה.\nאפשר לתאם מולנו גם סיור באורוות וימי כייף\n מוזמנים גם להתקשר אלינו 0505990088",
    "tags": [],
    "phone": "0505990088",
    "hours": [
      null,
      null,
      [
        "11:00",
        "16:00"
      ],
      [
        "10:30",
        "16:00"
      ],
      [
        "10:30",
        "18:00"
      ],
      [
        "09:00",
        "16:00"
      ],
      null
    ],
    "verified": true,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "instagram": "https://www.instagram.com/hugandtag.design_ronilevi?bqrl=MWYyOGszdHJ3ODZnbQ%3D%3D&utm_source=qr",
    "link": "https://hugandtag.com/",
    "whatsapp": "0505990088"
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
    "short": "אבני אהוה - מילים טובות על אבני ירושלים",
    "desc": "המטרה שלנו היא להעלות לכם חיוכים ברגעים ביום יום, אז בחרנו במילים טובות ושמנו אותן על גבי אבני ירושלים בנות מילוני שנים, כדי להנכיח לנצח את העוצמה שבמילה טובה. תוכלו לראות אצלנו אבנים עם משפטים מקוריים, ומילים יותר פשוטות [כמו מלכה, בריאות והצלחה..], אבנים גדולות יותר עם משפטים מקוריים, ספרים, ומוצרי אבן נוספים כמו ברכות מקראיות על גבי אבנים ירושלמיות [מזמור לתודה, שיר למעלות, אשת חיל..], פמוטי שבת ועוד. מחכים לראות אתכם במרחב שלנו 3>",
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
        "10:30",
        "15:30"
      ],
      null
    ],
    "verified": true,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "link": "https://ahavastones.co.il/",
    "googleId": "ChIJUbzIXgUPHRURi-I_oE6wE8I",
    "instagram": "https://www.instagram.com/ahava.stones/",
    "facebook": "https://www.facebook.com/AhavaStones?locale=he_IL"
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
    "id": "o31",
    "unit": 52,
    "name": "גנדי - נפח זכוכית",
    "cat": "art",
    "short": "נפחות זכוכית",
    "desc": "",
    "tags": [],
    "phone": "054-484-1234",
    "hours": [
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      null
    ],
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "googleId": "ChIJgVb5RjwPHRURjM6AerJHeFk",
    "hoursFrom": "google",
    "link": "https://www.facebook.com/AbuNafchaC"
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
    "hours": null,
    "verified": false,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "pinFromGoogle": true,
    "googleId": "ChIJDe-oeisPHRURnqd7irbJvGE",
    "instagram": "https://www.instagram.com/Karny_ray_art"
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
    "name": "ביאינג קפה",
    "cat": "coffee",
    "short": "בר בריאות ומטבח ביתי מהצומח🌱",
    "desc": "הכל נעשה כאן אצלנו מאפס\nמחומרי גלם איכותיים\nומתוך מחשבה על בריאות, איזון וטעם\n\nתפריט עשיר בסיבים תזונתיים, חלבון, פטריות מרפא, מאקה, ספירולינה\nועוד המון רכיבים טובים שמכניסים אנרגיה חיונית וקלילה לגוף\n\nטעמים של בית\nבגרסת הצומח🌿\n\nאה, וכן\nיש פה גם מרכז וולנס",
    "tags": [],
    "phone": "055-684-6313",
    "hours": [
      [
        "08:00",
        "20:00"
      ],
      [
        "08:00",
        "20:00"
      ],
      [
        "08:00",
        "20:00"
      ],
      [
        "08:00",
        "20:00"
      ],
      [
        "08:00",
        "20:00"
      ],
      [
        "09:00",
        "15:00"
      ],
      null
    ],
    "verified": true,
    "source": "אתר אורוות האומנים – העסקים שלנו (urvothamanim.co.il)",
    "instagram": "https://www.instagram.com/being.wellness.center?bqrl=dzB5ODd5YjhvMm9h&utm_source=qr",
    "facebook": "https://www.facebook.com/share/19xvmC2yTN/?mibextid=wwXIfr",
    "tiktok": "https://www.tiktok.com/@being.wellness.cen?_r=1&_t=ZS-9CdCTKYdamy",
    "link": "https://www.beingspace.co.il/",
    "photos": [
      "img/o46-my9mliuo.jpg",
      "img/o46-my9mlm8p.jpg",
      "img/o46-my9mlnyd.jpg",
      "img/o46-my9mlpxd.jpg",
      "img/o46-my9mlri9.jpg"
    ]
  },
  {
    "id": "o47",
    "unit": 68,
    "name": "מר׳ צ׳ורוס",
    "cat": "food",
    "short": "צ׳ורוס",
    "desc": "",
    "tags": [],
    "phone": "0522227261",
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
    "id": "g8",
    "unit": 76,
    "name": "המאורה",
    "cat": "design",
    "short": "חנות דיסקים תקליטים וקלטות",
    "desc": "מגוון עצום של מוזיקה על תקליטים , דיסקים , קלטות\nמוזמנים לחפירות :)",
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
      [
        "11:00",
        "17:30"
      ],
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
    "verified": true,
    "source": "Google Places",
    "googleId": "ChIJdYF4kdQPHRURE4IW4e3wFFo",
    "featured": true,
    "instagram": "https://hameurarecordshop",
    "facebook": "https://המאורה",
    "photos": [
      "img/g8-myag6ryg.jpg",
      "img/g8-myag6xfs.jpg"
    ]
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
    "phone": "0526970530",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk7tcdw",
    "unit": 81,
    "name": "המרכז ללימוד תורה - TLC",
    "cat": "community",
    "short": "בית כנסת",
    "desc": "",
    "tags": [],
    "phone": "053-362-1521",
    "hours": [
      [
        "00:00",
        "23:59"
      ],
      [
        "00:00",
        "23:59"
      ],
      [
        "00:00",
        "23:59"
      ],
      [
        "00:00",
        "23:59"
      ],
      [
        "00:00",
        "23:59"
      ],
      [
        "00:00",
        "23:59"
      ],
      [
        "00:00",
        "23:59"
      ]
    ],
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJvXnlc7cPHRUR2UqLKrciNU4",
    "hoursFrom": "google",
    "link": "https://tlc.eventschedule.com/"
  },
  {
    "id": "bmxk7vhu0",
    "unit": 82,
    "name": "בית אהוה",
    "cat": "night",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "0505452044",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk7xy54",
    "unit": 83,
    "name": "דנסקי",
    "cat": "food",
    "short": "בית לג׳לטו איטלקי, קפה משובח, מאפים טריים, קינוחים  וקוקטיילים",
    "desc": "בלב אורוות האומנים מסתתרת פינה קטנה בטעם של אירופה.\n\nאצלנו בדנסקי לוקחים את התענוגות הקטנים של החיים מאוד ברצינות.\n\nאת הג׳לטו האיטלקי שלנו אנחנו מכינים בעבודת יד, מחומרי הגלם המשובחים ביותר, ומשתעשעים כל הזמן בטעמים ובשילובים חדשים. גם לטבעונים שביניכם מחכים ג׳לטו וסורבטים נהדרים.\n\nיש לנו קפה שאנחנו קצת מאוהבים בו, מאפים טריים בעבודת יד, קרואסונים שממש כדאי לנסות עם הג׳לטו שלנו ושוקולטה איטלקית חמה וסמיכה שאנחנו מכינים במיוחד בשבילכם, עם השוקולד שתבחרו – חלב, לבן או מריר.\n\nובכל חמישי, החל משעה 18:00, החצר שלנו הופכת לבר קוקטיילים על בסיס הסורבטים שלנו.\n\nאז אם כבר הגעתם עד אלינו, תעשו לעצמכם טובה ואל תמהרו לשום מקום.",
    "tags": [],
    "phone": "055-980-1108",
    "hours": [
      null,
      null,
      [
        "15:00",
        "22:00"
      ],
      [
        "15:00",
        "22:00"
      ],
      [
        "12:00",
        "23:00"
      ],
      [
        "10:00",
        "15:30"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJ90OhOQAPHRURkaF_ylEWc2Y",
    "instagram": "https://www.instagram.com/dansky_gelato?cnvx=N3MyNW8ybGRmNTZs&utm_source=qr",
    "facebook": "https://www.facebook.com/share/1NgzNCeQqf/?mibextid=wwXIfr",
    "photos": [
      "img/bmxk7xy54-my5yleqs.jpg",
      "img/bmxk7xy54-my5ylgx1.jpg",
      "img/bmxk7xy54-my5ylixu.jpg",
      "img/bmxk7xy54-my5yll5t.jpg",
      "img/bmxk7xy54-my5yln4s.jpg",
      "img/bmxk7xy54-my5ylovb.jpg"
    ]
  },
  {
    "id": "bmxk811ko",
    "unit": 84,
    "name": "נתלי לוין - תכשיטי אלכימיה",
    "cat": "art",
    "short": "תכשיטים בעבודת יד מאבני חן",
    "desc": "החנות של היוצרת והמעצבת נתלי לוין.\nתכשיטי אלכימיה בעבודת יד עם אבני חן וקריסטלים,",
    "tags": [
      "תכשיטים",
      "אבני חן",
      "עבודת יד"
    ],
    "phone": "052-690-0914",
    "hours": [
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
        "18:00"
      ],
      [
        "11:00",
        "16:00"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "link": "https://natalylevin.com/",
    "googleId": "ChIJa9bKpqoPHRURiY-Sx8w-jUU",
    "instagram": "https://www.instagram.com/alchemist.jewels.nataly.levin?bqrl=MWdnamRuZnpqN28wMw%3D%3D&utm_source=qr",
    "facebook": "https://www.facebook.com/share/1EQkJGucrC/?mibextid=wwXIfr"
  },
  {
    "id": "bmxk82gju",
    "unit": 85,
    "name": "החצר של סבא",
    "cat": "night",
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
    "phone": "052-879-5293",
    "hours": [
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "14:00"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJ20JY1EQNHRURZw8U2MKeqKw",
    "hoursFrom": "google",
    "link": "http://www.facebook.com/tbalas"
  },
  {
    "id": "bmxk8ptrj",
    "unit": 88,
    "name": "לגעת בחומר",
    "cat": "art",
    "short": "סטודיו לקרמיקה וסדנאות",
    "desc": "סטודיו לקרמיקה: כלים מאוירים, אריחים מעוצבים ושילובי קרמיקה ועץ. מתקיימות גם סדנאות קרמיקה וקדרות לילדים ולמבוגרים.",
    "tags": [
      "קרמיקה",
      "סדנאות",
      "מתאים לילדים"
    ],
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
    "phone": "052-272-0137",
    "hours": [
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
        "10:00",
        "19:00"
      ],
      [
        "10:00",
        "19:00"
      ],
      null,
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJO-34pkUOHRURZMASvgQ0_gc",
    "hoursFrom": "google",
    "link": "http://bbambook.com/"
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
    "phone": "054-720-5724",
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
    "source": "עורך המפה",
    "googleId": "ChIJ2yOxYrYPHRURbJKdnmm3_I4",
    "link": "https://hashukbaorvot.com/"
  },
  {
    "id": "bmxk9fiih",
    "unit": 94,
    "name": "עץ עד",
    "cat": "art",
    "short": "סטודיו לעיצוב ורהיטים מעץ",
    "desc": "סטודיו וגלריה של אב ובנו לרהיטים ופרטי עיצוב מעץ איכותי, חלקם בשילוב אפוקסי, וגם עבודות בהזמנה אישית.",
    "tags": [
      "עץ",
      "רהיטים",
      "עבודה בהזמנה"
    ],
    "phone": "",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmxk9hvjb",
    "unit": 95,
    "name": "ע.מ. שיווק והפצה",
    "cat": "community",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "04-627-0194",
    "hours": [
      [
        "07:30",
        "17:00"
      ],
      [
        "07:30",
        "17:00"
      ],
      [
        "07:30",
        "17:00"
      ],
      [
        "07:30",
        "17:00"
      ],
      [
        "07:30",
        "17:00"
      ],
      [
        "07:30",
        "13:00"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "googleId": "ChIJYQ10fFsOHRUR-UCEC6C4aRM",
    "hoursFrom": "google",
    "link": "https://www.amtools.co.il/"
  },
  {
    "id": "bmxk9kdhf",
    "unit": 96,
    "name": "עולם הקרח",
    "cat": "community",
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
    "cat": "community",
    "short": "",
    "desc": "",
    "tags": [],
    "phone": "0526981200",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmy0bxaar",
    "unit": 98,
    "name": "דני אבונפחא",
    "cat": "art",
    "short": "סדנאות ניפוח זכוכית לילדים החל מכיתה א ולמבוגרים",
    "desc": "סדנה קצרה ( 15-20 דקות ) אחד על אחד, שבה מכינים אחת משלוש דוגמאות. קיפוד, עכבר, חזרזיר או ברבור. \nהעלות 99 ש\"ח. אשראי, מזומן וביט",
    "tags": [],
    "phone": "0544841234",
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
        "17:00"
      ],
      [
        "10:00",
        "16:00"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "whatsapp": "0544841234"
  },
  {
    "id": "bmy20thy7",
    "unit": 99,
    "name": "ורד וטולה",
    "cat": "design",
    "short": "ורד – אופנת יד שנייה וסריגה | טולה – תכשיטי אמנות לנשים ולגברים",
    "desc": "חנות אינטימית ומלאת אופי בלב אורוות האומנים, המפגישה בין שני עולמות של יצירה.\n\nורד מציעה בגדי יד שנייה שנבחרו באהבה ובקפידה, לצד כובעים, פונצ'ואים, שאלים, כפפות ותיקים בסריגה בעבודת יד.\n\nטולה מעצבת ויוצרת תכשיטים לנשים ולגברים – טבעות, צמידים, עגילים, תליונים ומחרוזות מאבני טבע בקשירה ידנית ובסגנון מאלה, בשילוב כסף, מרקמים וגוונים בעלי אופי עתיק וייחודי.\n\nמקום לאוהבי מקוריות, אותנטיות ויצירה עם נשמה.\n\nליצירת קשר והזמנות:\nורד: 050-5659229\nטולה: 050-7203236",
    "tags": [],
    "phone": "0507203236",
    "hours": [
      null,
      null,
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      [
        "10:00",
        "17:00"
      ],
      null
    ],
    "verified": true,
    "source": "עורך המפה",
    "whatsapp": "0505659229",
    "facebook": "https://www.facebook.com/share/1EcaU2E2zs/",
    "tiktok": "https://www.tiktok.com/@tulaisraeliotmkin",
    "link": "https://rb-jewelry.co.il",
    "photos": [
      "img/bmy20thy7-my34d392.jpg",
      "img/bmy20thy7-my34d5i5.jpg",
      "img/bmy20thy7-my34d78w.jpg",
      "img/bmy20thy7-my34d98c.jpg",
      "img/bmy20thy7-my34dax5.jpg",
      "img/bmy20thy7-my34dcob.jpg"
    ]
  },
  {
    "id": "bmy21m2ap",
    "unit": 100,
    "name": "ממה",
    "cat": "food",
    "short": "עגלת מזון",
    "desc": "",
    "tags": [],
    "phone": "0522858047",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmy2ihmel",
    "unit": 101,
    "name": "הקלויז",
    "cat": "food",
    "short": "בר בפרדס",
    "desc": "",
    "tags": [],
    "phone": "0506890897",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmy2iip3z",
    "unit": 102,
    "name": "מישרים",
    "cat": "community",
    "short": "אדריכלות נוף",
    "desc": "",
    "tags": [],
    "phone": "0506890897",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmy5f7vhy",
    "unit": 103,
    "name": "אורי מלבי",
    "cat": "food",
    "short": "מלבי טבעוני ועל בסיס שמנת/קרם קוקוס",
    "desc": "",
    "tags": [],
    "phone": "0506401911",
    "hours": null,
    "verified": true,
    "source": "עורך המפה"
  },
  {
    "id": "bmy9u5672",
    "unit": 104,
    "name": "עיסוי רפואי",
    "cat": "community",
    "short": "לגוף ולנפש",
    "desc": "",
    "tags": [],
    "phone": "0547421771",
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
      "olika"
    ]
  },
  {
    "title": "סיבוב טעימות",
    "time": "צהריים",
    "icon": "🍛",
    "text": "קארי טבעוני באננדה או כנפיים במחתרת התאילנדית – ואחר כך קפה טרי מהקלייה באוליקה.",
    "stops": [
      "ananda",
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
    "id": "e-market",
    "weekly": [
      4,
      5
    ],
    "title": "השוק באורוות",
    "text": "שוק איכרים – חקלאים, יצרנים מקומיים ויקבים.",
    "biz": ""
  },
  {
    "id": "e-dj",
    "weekly": [
      5
    ],
    "title": "די-ג׳יי בחצר",
    "text": "בקפה הצבי.",
    "biz": "hatzvi"
  },
  {
    "id": "e-unicorn",
    "weekly": [
      6
    ],
    "time": "21:00",
    "label": "כל מוצ״ש",
    "title": "הופעות אקוסטיות ביוניקורן",
    "text": "מוזיקה חיה במועדון היוניקורן.",
    "biz": "unicorn"
  },
  {
    "id": "emxkd5m5at0s",
    "biz": "traklin",
    "title": "YEMEN BLUES",
    "text": "מגיעים לטרקלין היישר מסיבוב ההופעות באירופה וארה״ב ההרכב הבינלאומי שכבש במות ברחבי העולם, מגיע לסיבוב הופעות בישראל עם אלבומם האחרון · “ONLY LOVE REMAINS” · Only Love Remains הוא האלבום הנועז והשאפתני ביותר של ימן בלוז עד כה. ·…",
    "day": "2026-12-23",
    "time": "20:00",
    "link": "https://traklin.mevalim.co.il/event/tddT9LoyA-ISrd2"
  },
  {
    "id": "emxkda89o086",
    "biz": "ruti",
    "title": "שחר אריאל ברותי",
    "text": "",
    "weekly": [
      0
    ],
    "time": "20:00",
    "end": "02:30"
  },
  {
    "id": "emxkiblj5ec5",
    "biz": "traklin",
    "title": "🔥 TRIBAL SPIRIT – PARTY 🔥",
    "text": "פותחים את השנה החדשה במסע מוזיקלי שבטי, אלקטרוני ומהפנט! · 🎧 12:00 | DJ SaLMa · מסע אלקטרוני אקלקטי עם נגיעות האוס, גרוב עמוק, ביטים מהפנטים והמון נשמה. · מוזיקה שנעה בין רכות לעוצמה, בין עומק לריחוף, בקצב פעימות הלב. מסע שמתחיל מבפנים…",
    "day": "2027-01-01",
    "time": "12:00",
    "link": "https://traklin.mevalim.co.il/event/l3IwJJkYmCriMY7"
  },
  {
    "id": "emxm8cxey4x0",
    "biz": "traklin",
    "title": "יוסי מזרחי – השקת אלבום סולו ראשון",
    "text": "אחרי שנים כמפיק וגיטריסט (מאיר בנאי, הדג נחש, אינפקטד מאשרום ועוד), יוסי מזרחי עובר לקדמת הבמה ומשיק אלבום סולו ראשון בעברית. · בליווי חמישה נגנים, מנוגנים שירי האלבום לצד חומרים של יוסי מפרוייקטי המפיק הקודמים שלו ומאלה שכתב בימי הקולקטיב, מה שנותן למופע מנעד רחב מאוד, מבלדות אישיות סוחפות בעברית עד…",
    "day": "2027-01-06",
    "time": "20:00",
    "link": "https://traklin.mevalim.co.il/event/OPrPjoL9I2T2occ"
  },
  {
    "id": "emxmzein4oie",
    "biz": "traklin",
    "title": "Monday blue",
    "text": "ימי שני קבוע בטרקלין🎶 · ערב ג׳אם חי ובועט, עם במה וסאונד מפנקים במיוחד · הערב פתוח למוסיקאים שמביאים את הנשמה לבמה… בהרשמה מסודרת של עלייה לבמה בעמדת הסאונד · תהיה אווירה טובה, מוזיקה מגוונת, ואחלה בירה · בכל יום שני · ⏱️20:00-23:00 ·…",
    "weekly": [
      1
    ],
    "time": "20:00",
    "end": "23:00"
  },
  {
    "id": "emxob0clriz0",
    "biz": "traklin",
    "title": "טדי נגוסה בהופעה בטרקלין",
    "text": "לרגל צאת האלבום החמישי שלו ״מה רציתם״ מגיע טדי יחד עם אברי ג׳י על העמדה להופעה שכולה אנרגיות גבוהות ושירים חדשים מהאלבום לצד הלהיטים והגרוב שכולם כבר מכירים. · להגיע במצב רוח לזוז בבקשה! · 📅 25.12.26 · ⏱️פתיחת דלתות 11:30 | תחילת מופע…",
    "day": "2026-12-25",
    "time": "11:30"
  },
  {
    "id": "emxox0d3l4d0",
    "biz": "o44",
    "title": "טורניר הששבש הגדול אצל סבא וספתא",
    "text": "טורניר הששבש הגדול אצל סבא וספתא, עוד שבוע זה קורה",
    "day": "2026-12-21",
    "time": "17:00",
    "end": "00:00",
    "link": "https://chat.whatsapp.com/GWNJAI6cODv2ahAAIs8ONN?s=cl&p=i&iam=2"
  },
  {
    "id": "emxvxsofx8z8",
    "biz": "o2",
    "title": "שאיפה. נשיפה.",
    "text": "מסע צלילים חי עם ליאור גרייבסקי · רביעי 23.12 | 20:30 · being פרדס חנה · מסע מוזיקלי חי שנע בין הקשבה פנימית עמוקה לתנועה משוחררת - מרחב שמאפשר לשקוע פנימה אל תוך השקט, ובהדרגה להיפתח לקצב שמרים את האנרגיה ומזיז את הגוף. · מצטרפים- ·…",
    "day": "2026-12-23",
    "time": "20:30",
    "link": "https://web.vibez.io/events/SND"
  },
  {
    "id": "emxximym0o6v",
    "biz": "o37",
    "title": "הערב🌟",
    "text": "מעגל סביב האש בלילה הארוך בשנה · 21.12🌕 · ב 20:00 נפגשים בקריאיישן🔥 · ללילה של חיבור שירה יחד.. · כמו פעם. · יהיה צ'אי, סנגריה, מרק של צביקה.. · Creation field- waze · מוזמנים ב🧡",
    "day": "2026-12-21",
    "time": "20:00"
  },
  {
    "id": "emxximym0ryq",
    "biz": "traklin",
    "title": "Disco Train",
    "text": "רכבת לשנות ה־70 · אם מכנסיים מתרחבים וכדורי מראות גורמים לעיניים שלכם לנצנץ, תעלו על ה־Disco Train! הרכבת תיקח אתכם הישר לשנות השבעים, בלי תחנות ביניים ובלי עיכובים בגלל עבודות תשתית. 🪩 · בואו לחוות את התקופה הכי גרובית בהיסטוריה של…",
    "day": "2027-02-13",
    "time": "20:00",
    "link": "https://traklin.mevalim.co.il/event/tyC6-AR1wD2Mo_y"
  },
  {
    "id": "emxximym0z4p",
    "biz": "bmxk7ot5y",
    "title": "הבמה שלכם, הפעם באחתעשרה 🎸",
    "text": "ג׳אם סשן אפוקליפסה עם רז לוי, ביום שלישי. · מי שמנגן מביא כלי ועולה. מי שלא, בא עם בירה ואוזניים. · יום שלישי 22.12 · מ־20:00 עד 23:00 · כניסה חופשית · תביאו כלים 🤘",
    "day": "2026-12-22",
    "time": "20:00",
    "end": "23:00"
  },
  {
    "id": "emxximym0nd0",
    "biz": "o2",
    "title": "🥁חדש באורוות האמנים🥁",
    "text": "מאיה סושי מגיעה ל-being🤤 · ימי חמישי 17:00-23:30 · סושי טבעוני וללא גלוטן ופופ אפ אסייתי עם תפריט מתחלף🍣🍜 · מאיה מגלגלת סושי כבר למעלה מ-25 שנה, ומתמחה במטבח האסייתי בדגש על אוכל טבעוני, בריא וללא גלוטן · מוזמנים כולםן🩵 · נתראה…",
    "day": "2026-12-24",
    "time": "17:00",
    "end": "23:30"
  },
  {
    "id": "emxximym0x9c",
    "biz": "o3",
    "title": "🤍 בית יולדות | תערוכת צילומים מלידות בית בישראל",
    "text": "מאת הצלמת תום וינטראוב לוק · ערב אמנותי, מרגש ומסקרן, עם מפגש ושיח עם הצלמת ✨ · 🗓 ימי שני: 21/12 (הערב!) | 4/1 | 18/1 · 🕖 19:00 פתיחה | 19:30 שיח עם הצלמת · 📍 אומאמי, אורוות האמנים, פרדס חנה · לתערוכה הכניסה חופשית ללא הרשמה. ·…",
    "day": "2026-12-21",
    "time": "19:00"
  },
  {
    "id": "emxxiq5j6fp6",
    "biz": "traklin",
    "title": "הפיל הכחול מגיעים לטרקלין",
    "text": "קצת קשה להאמין, אבל 20 שנה חלפו מאז שלהקת הפיל הכחול הוקמה, אי שם בקומה רביעית בבית חולים ברעננה. 6 חברים שהשתנו להם החיים בעקבות תאונה אחת. איך מתמודדים עם דבר כזה? איך מעבירים שנה שלמה ברצף בבית חולים? עושים מוזיקה. כי לא ידענו אחרת.…",
    "day": "2027-02-06",
    "time": "20:00",
    "link": "https://traklin.mevalim.co.il/event/EuM_X9oiQMuxg9U"
  },
  {
    "id": "emy0dwytvby1",
    "biz": "ruti",
    "title": "הערב 🖤 אילן לב",
    "text": "אילן לב על העמדה עם היפ הופ, R&B, סול ופאנק מהניינטיז. · מ־20:00, כניסה חופשית. בואו.",
    "day": "2026-12-23",
    "time": "20:00"
  },
  {
    "id": "emy0dwytw9po",
    "biz": "unicorn",
    "title": "Adi Bareket",
    "text": "| מחר, בחמישי: · UNICORN DANCE 🦄🎶 ADI BAREKET · עדי ברקת מגיעה אלינו עם סלקשן מוזיקלי צבעוני, שובב ומלא גרוב! התגעגענו ❤️ · מאפריקה דרך ברזיל והאיים הקריביים ועד לרייבים של אנגליה, בין מקצבים שבטיים, גלובל קלאב וביטים אלקטרוניים…",
    "day": "2026-12-24",
    "link": "https://tinyurl.com/396tmyyf"
  },
  {
    "id": "emy1ebq6qlwb",
    "biz": "ruti",
    "title": "היום חמישי: שתי רחבות פתוחות 🕺🌀",
    "text": "❤️ ברותי: all time HITS · על העמדה יניב מדינה. מ־20:00, כניסה חופשית. · 🌀 באחתעשרה: טראנס · על העמדה Shlaaki ו־Osher 313. מ־21:00, כניסה 30₪. · תכננו את שישי בהתאם.",
    "day": "2026-12-24",
    "time": "20:00"
  },
  {
    "id": "emy1ebq6qe5m",
    "biz": "o46",
    "title": "🥁חדש באורוות האמנים🥁",
    "text": "מאיה סושי מגיעה ל-being🤤 · ימי חמישי 17:00-23:30 · היום בתפריט: · סושי טבעוני | קארי תאילנדי | סלט פפאיה | בירה סאנגה | צ׳ייסר סאקי · מוזמנים כולםן🩵🌴",
    "day": "2026-12-24",
    "time": "17:00",
    "end": "23:30"
  },
  {
    "id": "emy2icipfhwu",
    "biz": "hatzvi",
    "title": "שישי ג׳אם בצבי 🫠",
    "text": "בשישי הסערה לוקחת רגע לנוח, השמש מציצה ואנחנו פותחים מגברים בחצר. · ב־12:00 הנגנים המופלאים שלנו עולים לבמה. אתם מוזמנים לתפוס שולחן בשמש, להזמין קפה משובח או משהו טוב מהבר, לקחת ביס ולתת לג׳אם להחליט איך הצהריים ימשיכו. · מי שכבר היה…",
    "day": "2026-12-25",
    "time": "12:00"
  },
  {
    "id": "emy34c7rd5it",
    "biz": "o2",
    "title": "סדנת CONTACT & PLAY-FIGHT",
    "text": "בהנחיית איל בנר · נחפש יחד את הריקוד שמתחבא מאחורי הקונפליקט. · ואת השובבות והמשחקיות שיש בתוך הריקוד. · ראשון 27/12 | being · פרטים נוספים וכרטיסים - · לכל האירועים של being",
    "day": "2026-12-27",
    "link": "https://web.vibez.io/events/PLYFGT"
  },
  {
    "id": "emy34c7rdald",
    "biz": "leiblev",
    "title": "שישי, שמש, צהריים. יותר מזה אנחנו לא צריכים ☀️",
    "text": "היום ב־12:00 נפגשים בלייבלב לקבלת שבת שבטית כמיטב המסורת עם DJ PELON ו־Progressive Psy. · 📍 אורוות האומנים, פרדס חנה · מחכים לכם ברחבה!",
    "day": "2026-12-25",
    "time": "12:00"
  },
  {
    "id": "emy34c7rdk12",
    "biz": "o37",
    "title": "END OF AN ERA",
    "text": "הרייב האחרון בהחלט! · סילבסטר בקרייאיישן · 31.12 · ו אפטר במוצ\"ש 2.1 · ליינאפ של מיטב הדיג'ייז שלנו לאורך השנים · JACOB · YALON · MYKEY · RAFAELO · FISHER · SOLLY · COM-X · GAL · GUY SAHAR. · כרטיסים במוקדמות כאן עכשיו👇🏽",
    "day": "2026-12-31",
    "time": "20:00",
    "link": "https://web.vibez.io/events/eadff8c9-1f5a-4f7f-aa50-4d67a4dfa2d2?p=ERA2026"
  },
  {
    "id": "emy4mpvs4uf2",
    "biz": "o37",
    "title": "מוצ\"ש טראנס",
    "text": "קריאיישן · DG.LG! · דלתות ב 20:00 · כרטיסים כאן👇🏽",
    "day": "2026-12-26",
    "time": "20:00",
    "link": "https://web.vibez.io/events/265b6d2a-63f7-4104-9a54-c4ea9c6bd360"
  },
  {
    "id": "emy5miksou1v",
    "biz": "yolo",
    "title": "YOLO NEW YEAR FESTIVAL |.2026 🔥",
    "text": "השנה אנחנו לא סתם מחליפים שנה – אנחנו יוצרים לילה שיישאר אתכם הרבה אחרי שהמוזיקה תיפסק. · בלב אורוות האמנים בפרדס חנה, הכנו עבורכם חגיגה יוצאת דופן, שבה המוזיקה, האנשים, החופש והאנרגיות נפגשים על רחבה אחת. · ליינאפ משובח שנבחר בקפידה,…",
    "day": "2026-12-31",
    "time": "19:00",
    "link": "https://yolopizzabar.mevalim.co.il/event/GzfHPbLsYuwl9OV"
  },
  {
    "id": "emy5nmwtq667",
    "biz": "o4",
    "title": "BASS PROM – בייס פרום 👑",
    "text": "הסבא מגיעים עם הצוות להרים את הבר בבייס פרום! · לילה מפואר של באסים, ריקודים עד אור הבוקר, פרפורמנס, קרקס, מופעי אש, לייב ארט ועוד · בלוקיישן קרנבל, פרללו, אורוות האמנים",
    "day": "2026-12-31",
    "time": "20:00",
    "end": "06:00",
    "link": "https://zygo.co.il/event/741131106612759916/ZF10j02h9"
  },
  {
    "id": "emy61zobhbe2",
    "biz": "bmxk82gju",
    "title": "הערב שוב ניפגש למוזיקה חיה זורמת, תביאו כלי נגינה ומצברוח טוב",
    "text": "כניסה חופשית , דרינקים ואוכל משובח במחירים חברתיים והרבה גוד וייבז",
    "day": "2026-12-27",
    "time": "20:00"
  },
  {
    "id": "emy61zobhoh6",
    "biz": "ruti",
    "title": "הערב ברותי ❤️",
    "text": "יום ראשון (\"כל שבוע אותו הדבר\") עם שחר אריאל על העמדה · בסט שנבנה מהמוזיקה שגדל עליה בבית – השירים, ההשפעות והאווירה שליוו אותו לאורך השנים, וגם שירים שנוספו בכל תקופות חייו. · מחכה לכם ערב נעים, אינטימי ומלא מוזיקה טובה, דרינקים,…",
    "day": "2026-12-27",
    "time": "20:00"
  },
  {
    "id": "emy7m490p6vs",
    "biz": "o37",
    "title": "END OF AN ERA",
    "text": "🔥 הזדמנות אחרונה לרייב קריאיישני ! · חוגגים סילבסטר ונפרדים מתקופה בלתי נשכחת עם מיטב הדיג'ייז שלנו לאורך השנים. · ▪️ חמישי 31.12 | NYE RAVE · ▪️ מוצ״ש 2.1 | AFTER PARTY · ברכישת כרטיס לסילבסטר – כניסה חופשית לאפטר במוצ״ש. · JACOB •…",
    "day": "2026-12-31",
    "link": "https://tinyurl.com/46n665pz"
  },
  {
    "id": "emy7m490qxoc",
    "biz": "leiblev",
    "title": "🔥 רביעי הקרוב, , נפגשים בלייבלב!",
    "text": "להתחמם, לרקוד, לעוף ולהתחבר עם DJ SAVAYA 🎧 · Downtempo / Retro Goa / Psychedelic Trance · 🕖 19:00–23:00 · 📍 לייבלב, אורוות האומנים, פרדס חנה · בואו מוקדם, נתחבר לתדר. מחכים לכם ברחבה!",
    "day": "2026-12-30",
    "time": "19:00",
    "end": "23:00"
  },
  {
    "id": "emy9mmq2ztqy",
    "biz": "o47",
    "title": "אפילו בספרד יודעים שלא מסיימים את השנה בלי צ׳ורוס ❤️",
    "text": "מחכים לכם בסילבסטר עם מלא דברים טעימים 🤤 · אווירה אש 🔥 🔥 · וכמובן שאיך אפשר להתחיל את השנה בלי הפתעות חדשות 🫶🏽",
    "day": "2026-12-31"
  },
  {
    "id": "emy9upm8b8x1",
    "biz": "o3",
    "title": "🤍 חני אוהד אטיאס מגיעה אלינו לבית אוממי!",
    "text": "מוזמנות לסדנת בוקר עם חני, למפגש קצת אחר עם עולם הילדים וההורות. · בוקר של למידה, מחשבה, שיחה וצחוק, עם הזדמנות לעצור לרגע את המרוץ ולהסתכל על הדברים מזווית קצת אחרת. · יחד ננסה להבין מה באמת עומד מאחורי ההתנהגויות של הילדים שלנו, מה הם…",
    "day": "2027-01-14",
    "time": "10:30",
    "end": "14:30",
    "link": "https://secure.cardcom.solutions/EA/EA5/RPiByWVPD0KCNk3QkvxbOQ/PaymentSP"
  },
  {
    "id": "emy9usfy7x82",
    "biz": "pakapaka",
    "title": "השנה החדשה הולכת להתחיל עם הרבה פקה פקה! 🐔🥂",
    "text": "נפרדים מ־2026 ופותחים את 2027 כמו שצריך – עם פקקים שעפים, שמפניה, אוכל מטורף, אלכוהול, הפתעות ואווירה שעושה חשק להישאר עד השנה הבאה! · תביאו את החברים, תגיעו רעבים ותתכוננו לערב חגיגי במיוחד. · 🍾 חמישי | 31.12.26 · 📍 פקה פקה – אורוות…",
    "day": "2026-12-31"
  },
  {
    "id": "emyag95il384",
    "biz": "leiblev",
    "title": "סילבסטר אצלנו בלֵייבַּלֵב",
    "text": "עם @mrjones_jonah · מי · שלא · בא · מפסיד · כרטיסים כאן:",
    "day": "2026-12-31",
    "link": "https://web.vibez.io/events/10eaa3cd-eda6-4dbb-bc24-94b339a518cb"
  },
  {
    "id": "emybdgqe7npg",
    "biz": "studiobapardes",
    "title": "בראשון הקרוב זה מתחיל🧡 קורס קרמיקה בסטודיו בפרדס!",
    "text": "מוזמנים להצטרף לקורס קרמיקה משולב של בניית יד ואובניים 🏺 · במהלך 7 מפגשים נצלול לעולם הקרמיקה, נתנסה בטכניקות שונות, נעבוד עם החומר, נלמד ליצור כלים בעבודת יד ועל האובניים, ובעיקר ניתן מקום ליצירתיות ולמשחק. · 📅 ימי ראשון |…",
    "day": "2027-01-03",
    "time": "18:30",
    "end": "21:30"
  },
  {
    "id": "emye505ljmt8",
    "biz": "bmxk7ot5y",
    "title": "מוצ״ש: ONE MORE 🪩",
    "text": "לכל מי שעוד לא בא לו שהסופ״ש ייגמר. · 🎧 על העמדה: DJ Nishant · 🕗 מוצ״ש 2.1, מ־20:00 עד מאוחר, במועדון האחת עשרה · 🎟️ כניסה חינם לפני 21:00 / 30₪ אחרי",
    "day": "2027-01-02",
    "time": "20:00"
  },
  {
    "id": "emye505lky1d",
    "biz": "o2",
    "title": "מופע Spoken Word בנושא לצחוק כדי לבכות 😂😭",
    "text": "ערב שירה מדוברת שמאפשר לנו לגעת בנקודות הכי עמוקות ורגישות בזכות הומור ומשחקיות",
    "day": "2027-01-02",
    "time": "19:30",
    "link": "https://eventbuzz.co.il/lp/event/lirlurhalev"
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
    32.471787,
    34.981086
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
    32.473066,
    34.980754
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
    32.471695,
    34.981104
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
    32.471766,
    34.981049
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
  ],
  "bmy0bxaar": [
    32.472862,
    34.980671
  ],
  "bmy20thy7": [
    32.471783,
    34.981323
  ],
  "bmy21m2ap": [
    32.473251,
    34.981672
  ],
  "bmy2ihmel": [
    32.47329,
    34.981737
  ],
  "bmy2iip3z": [
    32.47333,
    34.98179
  ],
  "bmy5f7vhy": [
    32.472014,
    34.981802
  ],
  "bmy9u5672": [
    32.472316,
    34.980538
  ]
};

window.FEATURES = [
  {
    "type": "poi",
    "kind": "parking",
    "name": "",
    "ll": [
      32.472651,
      34.981311
    ]
  },
  {
    "type": "poi",
    "kind": "parking",
    "name": "",
    "ll": [
      32.472266,
      34.981838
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
      32.473118,
      34.982428
    ]
  },
  {
    "type": "poi",
    "kind": "wc",
    "name": "",
    "ll": [
      32.473296,
      34.982435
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
        32.474125,
        34.982564
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כניסה ראשונה",
    "lls": [
      [
        32.473206,
        34.980573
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
        32.473449,
        34.981098
      ],
      [
        32.47238,
        34.982153
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "כניסה שלישית",
    "lls": [
      [
        32.473761,
        34.981778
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
        32.473532,
        34.982801
      ],
      [
        32.474035,
        34.9824
      ]
    ]
  },
  {
    "type": "line",
    "kind": "road",
    "name": "",
    "lls": [
      [
        32.472421,
        34.98111
      ],
      [
        32.472792,
        34.981724
      ]
    ]
  }
];
