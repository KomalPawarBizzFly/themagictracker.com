export interface LivePlan {
  id: string;
  name: string;
  display_name: string;
  price_monthly: number;
  price_yearly: number;
  max_assets: number;
  max_users: number;
  max_locations: number;
  qr_batch_limit: number;
  has_audit_page: boolean;
  has_reports: boolean;
  has_depreciation: boolean;
  has_documents: boolean;
  has_advanced_filters: boolean;
  has_column_customization: boolean;
  has_bulk_qr_export: boolean;
  has_procurement: boolean;
}

export interface AndroidRelease {
  versionName: string;
  versionCode?: string;
  sizeBytes: number;
  downloadUrl: string;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = 4500
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    return res.ok ? res : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchLivePlans(): Promise<LivePlan[] | null> {
  const res = await fetchWithTimeout("/api/plans");
  if (!res) return null;
  try {
    const data = (await res.json()) as { plans?: LivePlan[] };
    return Array.isArray(data.plans) && data.plans.length > 0 ? data.plans : null;
  } catch {
    return null;
  }
}

export async function fetchAndroidRelease(): Promise<AndroidRelease | null> {
  const res = await fetchWithTimeout("/api/android-release");
  if (!res) return null;
  try {
    const data = (await res.json()) as AndroidRelease;
    return data.versionName ? data : null;
  } catch {
    return null;
  }
}
