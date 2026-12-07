import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const res = await fetch(`${SITE_CONFIG.apiDomain}/api/web/session/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: SITE_CONFIG.domain,
      },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    return NextResponse.json(
      data ?? { error: { message: `Request failed (${res.status})` } },
      { status: res.status }
    );
  } catch {
    return NextResponse.json(
      { error: { message: "Unable to reach authentication service." } },
      { status: 502 }
    );
  }
}
