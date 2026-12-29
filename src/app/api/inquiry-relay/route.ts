import { randomUUID } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { validateLead } from "@/lib/leads";
import { clientIp, rateLimited } from "@/lib/rate-limit";
import { relayToHermes } from "@/lib/hermes-relay";

// 문의폼(/contact) 접수 — 원장(leads)에 남기고 헤르메스 영업봇(라온) 웹훅으로도 알린다(서버 전용).
// 회사 메일(Web3Forms)은 브라우저가 따로 보낸다. 셋은 서로 막지 않고, 각각 됐는지를 그대로 돌려준다 —
// 폼은 하나라도 된 것이 확인될 때만 접수됐다고 말한다(2026-12-23).

const RATE_MAX = 5; // IP당 분당

const clip = (v: unknown, max: number) =>
  typeof v === "string" ? v.slice(0, max).trim() : "";

export async function POST(request: Request) {
  if (rateLimited(`inquiry-relay:${clientIp(request.headers)}`, RATE_MAX, 60_000)) {
    return Response.json({ saved: false, relayed: false }, { status: 429 });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ saved: false, relayed: false }, { status: 400 });
  }
  const b = (raw ?? {}) as Record<string, unknown>;

  // 이름·이메일이 맞지 않는 요청은 저장도 알림도 하지 않는다 — 공개 주소라 빈 값으로 영업 채널을 울릴 수 있었다.
  const { lead } = validateLead({
    kind: "contact",
    name: clip(b.name, 50),
    org: "",
    email: clip(b.email, 100),
    phone: clip(b.phone, 30),
    product: "",
    message: clip(b.message, 4000),
    utm: clip(b.utm, 200),
  });
  if (!lead) return Response.json({ saved: false, relayed: false }, { status: 400 });

  // 일반 문의도 leads 원장에 남긴다(2026-09-27) — 메일·텔레그램을 놓치면 복구할 곳이 없었다.
  const id = randomUUID();
  let saved = false;
  try {
    const { error } = await createAdminClient().from("leads").insert({ ...lead, id }).abortSignal(AbortSignal.timeout(6000));
    if (error) throw new Error(error.message);
    saved = true;
  } catch (err) {
    console.error("contact lead save failed:", err);
  }

  const relayed = await relayToHermes({
    name: clip(b.name, 100),
    contact: [lead.phone, lead.email].filter(Boolean).join(" / "),
    message: lead.message ?? "",
    source: "public-id.co.kr 문의폼",
  });
  // 사진을 붙인 문의에만 저장된 번호를 돌려준다 — 화면이 이 번호로 사진을 올린다(api/lead-photos).
  return Response.json({ saved, relayed, ...(saved && b.photos ? { id } : {}) });
}
