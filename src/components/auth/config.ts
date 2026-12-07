/**
 * Where sign-in and account creation are completed. This marketing site only
 * verifies credentials (via /api/auth/login) and validates signup details;
 * the workspace app owns sessions and creates accounts.
 * Override with NEXT_PUBLIC_WORKSPACE_URL if the app lives on another host.
 */
export const WORKSPACE_URL = (process.env.NEXT_PUBLIC_WORKSPACE_URL || "https://themagictracker.com").replace(/\/$/, "");
