import type { Metadata } from "next";
import PurchaseTermsV1_1 from "../PurchaseTermsV1_1";

export const metadata: Metadata = {
  title: "Purchase Terms — Version 1.1",
  description:
    "Purchase Terms of YBVR Europe SL. Version 1.1, effective November 17, 2026.",
};

export default function PurchaseTermsPage() {
  return <PurchaseTermsV1_1 />;
}