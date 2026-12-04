import type { Metadata } from "next";
import PurchaseTermsV1_1 from "../purchase-terms/PurchaseTermsV1_1";

export const metadata: Metadata = {
  title: "Purchase Terms — Version 1.1",
  description:
    "Purchase Terms of YBVR Europe SL. Version 1.1.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StandalonePurchaseTermsPage() {
  return <PurchaseTermsV1_1 />;
}