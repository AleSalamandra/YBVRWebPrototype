"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const standaloneRoutes = [
  "/purchase-terms-standalone",
];

export default function SiteLayout({
  children,
  header,
  footer,
}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();

  const normalizedPath =
    pathname?.replace(/\/+$/, "") || "/";

  const isStandalone =
    standaloneRoutes.includes(normalizedPath);

  if (isStandalone) {
    return <>{children}</>;
  }

  return (
    <>
      {header}

      <main>
        {children}
      </main>

      {footer}
    </>
  );
}