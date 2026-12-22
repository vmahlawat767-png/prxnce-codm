import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRXNCE CODM — Personal Digital Space",
  description: "The personal space, creator portfolio and CODM universe of PRXNCE.",
  applicationName: "PRXNCE CODM",
  openGraph: {
    title: "PRXNCE CODM",
    description: "Creator portfolio • CODM • Collections",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101113"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
