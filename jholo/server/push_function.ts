// Supabase Edge Function "push": sends a Web Push notification for a new message.
// Called by a database trigger with { "message_id": <id> }. Secret needed: VAPID_PRIVATE_KEY.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const VAPID_PUBLIC = "BPikOts5rA1IZWvhTG5DixZUpnv_RSH_Lh9ZxRR1E3oUxqPrMQF5zOb6HyOYZNleiLY0BSiUh__wkkuECC4bu5s";
// tolerate extra spaces / quotes / new lines around the pasted secret
const RAW_KEY = Deno.env.get("VAPID_PRIVATE_KEY") ?? "";
const PRIV = (RAW_KEY.match(/[A-Za-z0-9_-]{43}/) || [""])[0];
let VAPID_OK = false;
try { webpush.setVapidDetails("mailto:support@jholo.co.in", VAPID_PUBLIC, PRIV); VAPID_OK = true; }
catch (e) { console.error("VAPID key problem: length", RAW_KEY.length, String(e)); }
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

function previewOf(m: any): string {
  if (m.kind === "call") {
    const [st, v] = String(m.body || "").split(":");
    return st === "missed" ? `Missed ${v === "v" ? "video" : "voice"} call` : `${v === "v" ? "Video" : "Voice"} call`;
  }
  return ({ image: "📷 Photo", video: "🎥 Video", audio: "🎤 Voice message", doc: "📄 Document", location: "📍 Location" } as any)[m.kind] || m.body || "New message";
}

Deno.serve(async (req) => {
  try {
    if (!VAPID_OK) return new Response("vapid-missing");
    const { message_id } = await req.json();
    const { data: m } = await db.from("messages").select("*").eq("id", message_id).maybeSingle();
    if (!m || Date.now() - new Date(m.created_at).getTime() > 120000) return new Response("skip");
    const { data: sender } = await db.from("profiles").select("name").eq("id", m.sender).maybeSingle();
    const { data: subs } = await db.from("push_subs").select("*").eq("user_id", m.receiver);
    const missed = m.kind === "call" && String(m.body).startsWith("missed");
    const payload = JSON.stringify({
      title: missed ? `Missed call · ${sender?.name ?? "Jholo"}` : (sender?.name ?? "Jholo"),
      body: previewOf(m), tag: (m.kind === "call" ? "call-" : "chat-") + m.sender, url: "/#chat/" + m.sender,
    });
    await Promise.all((subs ?? []).map(async (s: any) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 3600, urgency: "high" });
      } catch (e: any) {
        if ([401, 403, 404, 410].includes(e?.statusCode)) await db.from("push_subs").delete().eq("endpoint", s.endpoint);
      }
    }));
    return new Response("ok");
  } catch (_e) { return new Response("err", { status: 200 }); }
});
