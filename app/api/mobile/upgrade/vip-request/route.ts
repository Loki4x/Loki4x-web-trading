import { NextResponse } from "next/server";
import { readJson } from "@/lib/mobile-journal";
import { guarded, upgradeAuth, upgradeResponse } from "@/lib/mobile-upgrade";
import { submitVipRequestCore } from "@/lib/upgrade-core";

export const dynamic = "force-dynamic";

// POST /api/mobile/upgrade/vip-request (multipart): broker, broker_email, trading_account_id, first_deposit,
// agree_terms="on", deposit_proof (foto bukti deposit, wajib).
export async function POST(request: Request) {
  return guarded("vip-request", async () => {
    const ctx = await upgradeAuth(request);
    if (ctx instanceof NextResponse) return ctx;
    if ((request.headers.get("content-type") ?? "").includes("multipart/form-data")) {
      const form = await request.formData().catch(() => null);
      if (!form) return NextResponse.json({ error: "invalid_input" }, { status: 400 });
      const proof = form.get("deposit_proof");
      return upgradeResponse(await submitVipRequestCore(ctx, (k) => form.get(k), proof instanceof File && proof.size > 0 ? proof : null));
    }
    // Aplikasi versi lama (tanpa foto bukti) tetap mendapat pesan jelas: bukti deposit wajib.
    const body = await readJson(request);
    if (!body) return NextResponse.json({ error: "invalid_input" }, { status: 400 });
    return upgradeResponse(await submitVipRequestCore(ctx, (k) => body[k], null));
  });
}
