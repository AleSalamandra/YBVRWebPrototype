import type { Metadata } from "next";

import PurchaseTermsPage from "../purchase-terms/page";

export const metadata: Metadata = {
  title: "Purchase Terms",

  description:
    "Purchase Terms of YBVR Europe SL.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function StandalonePurchaseTermsPage() {
  return <PurchaseTermsPage />;
}