import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

export async function GET() {
  const downloadUrl = `${SITE_CONFIG.apiDomain}/api/v1/app/download/android`;
  try {
    const res = await fetch(downloadUrl, {
      method: "HEAD",
      headers: { Origin: SITE_CONFIG.domain },
      next: { revalidate: 300 },
    });
    if (!res.ok) {
      return NextResponse.json({ error: "unavailable" }, { status: 200 });
    }
    const versionName = res.headers.get("x-app-version-name") || "";
    const versionCode = res.headers.get("x-app-version-code") || "";
    const sizeBytes = Number(res.headers.get("content-length") || "0");
    return NextResponse.json({
      versionName,
      versionCode,
      sizeBytes,
      downloadUrl,
    });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 200 });
  }
}
