import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

export async function GET() {
  try {
    const res = await fetch(`${SITE_CONFIG.apiDomain}/api/web/billing/plans`, {
      headers: { Origin: SITE_CONFIG.domain },
      next: { revalidate: 300 },
    });
    if (!res.ok) {
      return NextResponse.json({ plans: [] }, { status: 200 });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ plans: [] }, { status: 200 });
  }
}
