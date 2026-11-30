import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Website Down",
  description: "Service temporarily unavailable.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#020617" }}>{children}</body>
    </html>
  );
}
