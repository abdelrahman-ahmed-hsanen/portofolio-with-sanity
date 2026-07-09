import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Portfolio Studio",
  description: "Portfolio Studio",
};
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

export default Layout;
