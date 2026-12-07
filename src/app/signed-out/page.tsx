import type { Metadata } from "next";
import { SignedOutView } from "@/components/auth/AuthViews";

export const metadata: Metadata = {
  title: "Signed out",
  robots: { index: false, follow: false },
};

export default function SignedOutPage() {
  return <SignedOutView />;
}
