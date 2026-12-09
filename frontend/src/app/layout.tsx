import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Personal Finance",
  description: "Track expenses and review your spending.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
