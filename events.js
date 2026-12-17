// =====================================================================
//  מנוע האירועים – משותף לאפליקציה (index.html) ולעורך (editor.html)
//  אירוע: { id, biz, title, text, link,
//           day:"2026-12-17"  (חד-פעמי)  או  weekly:[4,5] (קבוע, 0=ראשון)  או  label:"לפי לוח",
//           time:"21:00", end:"23:00" }
//  אירוע חד-פעמי שתאריכו עבר – נעלם מהאפליקציה לבד.
// =====================================================================
(function (root) {
  const DN = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const DN_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const isEn = () => root.APP_LANG === "en";
  // שם יום לתצוגה (short = אות / קיצור)
  const dn = (i, short) => isEn() ? (short ? DN_EN[i].slice(0, 3) : DN_EN[i]) : (short ? DN[i].slice(0, 1) + "׳" : DN[i]);
  const pad = n => String(n).padStart(2, "0");
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromYmd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
  const dayDiff = (a, b) => Math.round((fromYmd(ymd(a)) - fromYmd(ymd(b))) / 864e5);

  const isPast = (e, now = new Date()) => !!e.day && e.day < ymd(now);
  const occursOn = (e, d) => e.day ? e.day === ymd(d) : !!(e.weekly && e.weekly.includes(d.getDay()));
  // התאריך הקרוב (לצורך מיון); אירוע בלי תאריך – בסוף
  function nextDate(e, now = new Date()) {
    if (e.day) return fromYmd(e.day);
    if (e.weekly && e.weekly.length) return addDays(now, Math.min(...e.weekly.map(w => (w - now.getDay() + 7) % 7)));
    return null;
  }
  function daysText(ws) {
    const w = [...ws].sort();
    if (isEn()){ if (w.length === 7) return "Every day"; const n = w.map(i => DN_EN[i] + "s"); return n.length > 1 ? n.slice(0, -1).join(", ") + " & " + n[n.length - 1] : n[0]; }
    if (w.length === 7) return "כל יום";
    if (w.length === 1 && w[0] === 6) return "כל שבת";
    const n = w.map(i => DN[i]);
    return "כל " + (n.length > 1 ? n.slice(0, -1).join(", ") + " ו" + n[n.length - 1] : n[0]);
  }
  function whenText(e, now = new Date()) {
    let s = "";
    if (e.day) {
      const d = fromYmd(e.day), diff = dayDiff(d, now);
      s = isEn() ? (diff === 0 ? "Today" : diff === 1 ? "Tomorrow" : diff > 1 && diff < 7 ? DN_EN[d.getDay()] : `${DN_EN[d.getDay()].slice(0, 3)} ${d.getDate()}.${d.getMonth() + 1}`)
        : diff === 0 ? "היום" : diff === 1 ? "מחר" : diff > 1 && diff < 7 ? "יום " + DN[d.getDay()] : `${DN[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}`;
    } else if (e.weekly && e.weekly.length) s = (isEn() ? "" : e.label) || (e.weekly.length === 1 && e.weekly[0] === 6 && (e.time || "") >= "18" ? (isEn() ? "Saturday nights" : "כל מוצ״ש") : daysText(e.weekly));
    else s = e.label || "";
    if (e.time) s += (s ? " · " : "") + e.time + (e.end ? "–" + e.end : "");
    return s;
  }
  const byTime = (a, b) => (a.time || "99").localeCompare(b.time || "99");
  // להיום: חד-פעמיים של היום + קבועים של היום, לפי שעה
  const today = (list, now = new Date()) => (list || []).filter(e => occursOn(e, now)).sort(byTime);
  // כל מה שלא עבר: חד-פעמיים לפי תאריך, אחריהם הקבועים
  function upcoming(list, now = new Date()) {
    const one = (list || []).filter(e => e.day && !isPast(e, now)).sort((a, b) => a.day.localeCompare(b.day) || byTime(a, b));
    const rec = (list || []).filter(e => !e.day).sort((a, b) => (nextDate(a, now) || 9e15) - (nextDate(b, now) || 9e15) || byTime(a, b));
    return { one, rec };
  }

  // ---------------- זיהוי אירועים מהודעות ווטסאפ ----------------
  const B = "(?:^|[\\s,.;:!?()\\[\\]\"'״׳\\-–—*_~])";      // תחילת מילה
  const E = "(?=$|[\\s,.;:!?()\\[\\]\"'״׳\\-–—*_~])";      // סוף מילה
  const HEADERS = [
    // iPhone ייצוא:   [12.12.2026, 21:05:33] שם: הודעה
    { re: /^‎?\[(\d{1,2})[./](\d{1,2})[./](\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::\d{2})?\]\s+([^:\n]{1,60}):\s?/, d: 1, m: 2, y: 3 },
    // אנדרואיד ייצוא: 12.12.2026, 21:05 - שם: הודעה
    { re: /^‎?(\d{1,2})[./](\d{1,2})[./](\d{2,4}),?\s+(\d{1,2}):(\d{2})\s+[-–]\s+([^:\n]{1,60}):\s?/, d: 1, m: 2, y: 3 },
    // העתקה מווטסאפ ווב/דסקטופ: [21:05, 12.12.2026] שם: הודעה
    { re: /^‎?\[(\d{1,2}):(\d{2}),\s+(\d{1,2})[./](\d{1,2})[./](\d{2,4})\]\s+([^:\n]{1,60}):\s?/, d: 3, m: 4, y: 5 },
  ];
  const JUNK = /^(<.*(הושמט|omitted).*>|הודעה זו נמחקה|this message was deleted|null|.*(הצטרף|הצטרפה|joined using|left|עזב|עזבה|הוסיף|הוסיפה|added|created group|יצר את הקבוצה).{0,40})$/i;

  function splitMessages(text) {
    const lines = text.replace(/\r/g, "").split("\n"), out = [];
    let cur = null;
    for (const ln of lines) {
      let h = null, mm;
      for (const H of HEADERS) if ((mm = ln.match(H.re))) { h = { H, mm }; break; }
      if (h) {
        let y = +h.mm[h.H.y]; if (y < 100) y += 2000;
        cur = { ref: new Date(y, +h.mm[h.H.m] - 1, +h.mm[h.H.d]), body: ln.slice(h.mm[0].length) }; // שם השולח לא נשמר
        out.push(cur);
      } else if (cur) cur.body += "\n" + ln;
      else { cur = { ref: null, body: ln }; out.push(cur); }
    }
    return { msgs: out.filter(m => m.body.trim() && !JUNK.test(m.body.trim())), headed: out.some(m => m.ref) };
  }

  const nextDow = (ref, w) => addDays(ref, (w - ref.getDay() + 7) % 7);
  const DAY_RX = "(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)";
  function findDate(t, ref) {
    let m;
    // קבוע: "כל חמישי ושישי", "כל מוצ״ש", "כל יום ראשון"
    if ((m = t.match(new RegExp(B + "כל\\s+(?:יום\\s+)?((?:" + DAY_RX + "|מוצ[״\"']?ש|מוצאי\\s+שבת)(?:\\s*(?:,|ו)\\s*(?:יום\\s+)?(?:" + DAY_RX + "))*)" + E)))) {
      if (/מוצ/.test(m[1])) return { weekly: [6] };
      const ws = [...m[1].matchAll(new RegExp(DAY_RX, "g"))].map(x => DN.indexOf(x[1]));
      if (ws.length) return { weekly: [...new Set(ws)].sort() };
    }
    // תאריך מפורש: 17.12 / 17/12/26 / 17 בדצמבר
    const ex = [];
    for (const x of t.matchAll(/(?:^|[^\d:])(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?(?![\d:])/g)) {
      const d = +x[1], mo = +x[2]; if (d < 1 || d > 31 || mo < 1 || mo > 12) continue;
      if (/(?:בשעה|משעה|עד)\s*$/.test(t.slice(0, x.index + 1))) continue; // "בשעה 20.30" – שעה, לא תאריך
      ex.push({ i: x.index, d, mo, y: x[3] ? (+x[3] < 100 ? +x[3] + 2000 : +x[3]) : null });
    }
    for (const x of t.matchAll(new RegExp("(\\d{1,2})\\s+(?:ב|ל)?(" + MONTHS.join("|") + ")" + E, "g")))
      ex.push({ i: x.index, d: +x[1], mo: MONTHS.indexOf(x[2]) + 1, y: null });
    if (ex.length) {
      ex.sort((a, b) => a.i - b.i);
      const x = ex[0]; let dt = new Date(x.y || ref.getFullYear(), x.mo - 1, x.d);
      if (!x.y && dayDiff(dt, ref) < -45) dt = new Date(ref.getFullYear() + 1, x.mo - 1, x.d);
      return { day: ymd(dt) };
    }
    if (new RegExp(B + "(?:ו|ב)?מחרתיים" + E).test(t)) return { day: ymd(addDays(ref, 2)) };
    if (new RegExp(B + "(?:ו|ב)?מחר" + E).test(t)) return { day: ymd(addDays(ref, 1)) };
    if (new RegExp(B + "(?:ו)?(?:הערב|הלילה|היום)" + E).test(t)) return { day: ymd(ref) };
    if (new RegExp(B + "(?:ב|ו|וב)?(?:מוצ[״\"']?ש|מוצאי\\s+שבת|מוצאי\\s+ה?שבת)" + E).test(t)) return { day: ymd(nextDow(ref, 6)) };
    // יום בשבוע: "בחמישי", "ביום שישי", "ליל שישי" (את "שני" ו"שבת" רק עם "יום" – הן גם מילים רגילות)
    if ((m = t.match(new RegExp(B + "(?:(?:ב|ו|וב|ל)?יום\\s+|ליל\\s+|(?:ב|וב|ה))" + DAY_RX + E))) ||
        (m = t.match(new RegExp(B + "(ראשון|שלישי|רביעי|חמישי|שישי)" + E))))
      return { day: ymd(nextDow(ref, DN.indexOf(m[1]))) };
    return null;
  }
  function findTime(t) {
    const hm = "([01]?\\d|2[0-3])[:.]([0-5]\\d)";
    let m = t.match(new RegExp(hm + "\\s*(?:-|–|—|עד)\\s*" + hm));
    if (m) return { time: pad(+m[1]) + ":" + m[2], end: pad(+m[3]) + ":" + m[4] };
    if ((m = t.match(new RegExp("(?:^|[^\\d./])([01]?\\d|2[0-3]):([0-5]\\d)(?![\\d])")))) return { time: pad(+m[1]) + ":" + m[2] };
    if ((m = t.match(/(?:בשעה|משעה|החל מ-?|ב-)\s*([01]?\d|2[0-3])(?:[.:]([0-5]\d))?(?![\d./])/))) return { time: pad(+m[1]) + ":" + (m[2] || "00") };
    return {};
  }
  function findBiz(t, bizList) {
    let best = null;
    for (const b of bizList || []) {
      const names = [b.name, ...(b.aliases || [])].filter(n => n && n.length > 1);
      for (const n of names) {
        const core = n.replace(/^ה(?=\S{2})/, "");                                  // "היוניקורן" → גם "ביוניקורן"
        const rx = new RegExp(B + "(?:[ובלמשה]|וב|ול|מה|שב)?" + core.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + E, "i");
        const m = t.match(rx);
        if (m && (!best || m.index < best.i || (m.index === best.i && n.length > best.len))) best = { id: b.id, i: m.index, len: n.length };
      }
    }
    return best && best.id;
  }
  const clean = s => s.replace(/[*_~]{1,2}(\S[^*_~\n]*?)[*_~]{1,2}/g, "$1").replace(/[\u200b-\u200f\u2060\ufeff]/g, "");
  const PHONE = /(?:\+?972[-\s]?|0)(?:[23489]|5\d|7\d)[-\s]?\d{3}[-\s]?\d{4}/g;

  // מחזיר מועמדים לאישור: { title, text, link, biz, day|weekly, time, end, warn }
  function parse(text, opt = {}) {
    const now = opt.now || new Date(), { msgs, headed } = splitMessages(text || "");
    const one = !headed && msgs.length <= 1 ? [{ ref: null, body: (text || "").trim() }] : msgs;
    const out = [];
    for (const msg of one) {
      const raw = clean(msg.body).trim(); if (raw.length < 4) continue;
      const ref = msg.ref || now;
      const when = findDate(raw, ref);
      if (headed || one.length > 1) {                        // הרבה הודעות (ייצוא צ'אט) – רק מה שנראה כמו אירוע עתידי
        if (!when || raw.length < 15) continue;
        if (when.day && when.day < ymd(now)) continue;
      }
      const link = (raw.match(/https?:\/\/[^\s<>"]+/) || [])[0] || "";
      const body = raw.replace(/https?:\/\/[^\s<>"]+/g, "").replace(PHONE, "").replace(/[ \t]+/g, " ");
      const lines = body.split("\n").map(s => s.trim()).filter(s => s && !/^(?:לפרטים|פרטים|להזמנות|הזמנות|כרטיסים|לכרטיסים|קישור|טלפון|בטלפון|ווטסאפ)?[\s:：\-–]*$/.test(s) && !/^[\p{Extended_Pictographic}\s\p{P}\uFE0F]*$/u.test(s));
      let title = (lines[0] || "").replace(/[:：]\s*$/, "");
      const t2 = title.replace(/(?:בשעה|משעה|החל מ-?|ב-)?\s*\d{1,2}[:.]\d{2}(?:\s*(?:-|–|—|עד)\s*\d{1,2}[:.]\d{2})?/g, "")
                      .replace(/(?:בשעה|משעה)\s*\d{1,2}(?![\d:.])/g, "").replace(/(?:ב-?|ה-?)?\d{1,2}[./]\d{1,2}(?:[./]\d{2,4})?/g, "").replace(/\s{2,}/g, " ").replace(/[\s,·\-–]+([!?.]*)$/, "$1").trim();
      if (t2.length >= 6) title = t2;
      if (title.length > 70) title = title.slice(0, 67).replace(/\s\S*$/, "") + "…";
      let rest = lines.slice(1).filter(l => l !== lines[0] && l !== title).join(" · ");
      if (rest.length > 240) rest = rest.slice(0, 237).replace(/\s\S*$/, "") + "…";
      const ev = { title, text: rest, link, biz: opt.biz || findBiz(raw, opt.businesses) || "", ...(when || {}), ...findTime(raw) };
      ev.warn = [!when && "לא זוהה תאריך", !ev.biz && "לא זוהה עסק"].filter(Boolean).join(" · ");
      if (out.some(o => o.title === ev.title && o.day === ev.day && String(o.weekly) === String(ev.weekly) && o.time === ev.time)) continue;
      out.push(ev);
    }
    return out;
  }

  // קובץ ZIP מייצוא של אייפון: מוציא את _chat.txt (בלי ספריות חיצוניות)
  async function readZipChat(buf) {
    const v = new DataView(buf), u8 = new Uint8Array(buf);
    let eocd = -1; for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error("קובץ ה-ZIP לא תקין");
    let p = v.getUint32(eocd + 16, true); const n = v.getUint16(eocd + 10, true);
    for (let k = 0; k < n; k++) {
      const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true),
            xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), off = v.getUint32(p + 42, true);
      const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
      if (/\.txt$/i.test(name)) {
        const start = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true), data = u8.subarray(start, start + csize);
        if (method === 0) return new TextDecoder().decode(data);
        const s = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
        return await new Response(s).text();
      }
      p += 46 + nl + xl + cl;
    }
    throw new Error("לא נמצא קובץ צ'אט בתוך ה-ZIP");
  }

  root.EventsCore = { ymd, fromYmd, isPast, occursOn, nextDate, whenText, today, upcoming, parse, readZipChat, daysText, DN, dn };
})(typeof window !== "undefined" ? window : globalThis);
