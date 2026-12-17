// חיבור ל-Supabase – אזור העדכון לעסקים (biz-update.html) ותיבת הבקשות בעורך.
// המפתח כאן הוא המפתח הציבורי (anon / publishable) – מותר שיהיה גלוי. כל ההרשאות נאכפות בצד של Supabase.
window.SUPA = {
  url: "https://yamzmkrxpfrgvqbsypel.supabase.co",
  key: "sb_publishable_oeWFipOIBhanUGOnFX3KUw_f2yOs5bF"
};
window.SupaRPC = async (fn, args) => {
  const S = window.SUPA;
  const r = await fetch(`${S.url}/rest/v1/rpc/${fn}`, { method: "POST",
    headers: { apikey: S.key, Authorization: `Bearer ${S.key}`, "Content-Type": "application/json" }, body: JSON.stringify(args || {}) });
  const j = await r.json().catch(() => null);
  if (!r.ok){ const e = new Error((j && (j.message || j.hint)) || ("שגיאה " + r.status)); e.code = j && j.message; throw e; }
  return j;
};
window.SupaUpload = async (path, blob) => {
  const S = window.SUPA;
  const r = await fetch(`${S.url}/storage/v1/object/biz-photos/${path}`, { method: "POST",
    headers: { apikey: S.key, Authorization: `Bearer ${S.key}`, "Content-Type": blob.type || "image/jpeg", "x-upsert": "false" }, body: blob });
  if (!r.ok){ const j = await r.json().catch(() => null); throw new Error((j && (j.message || j.error)) || ("העלאה נכשלה " + r.status)); }
  return path;
};
window.SupaPhotoUrl = path => `${window.SUPA.url}/storage/v1/object/public/biz-photos/${path}`;
