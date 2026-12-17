import type { Metadata } from "next";
import { Be_Vietnam_Pro, Space_Grotesk } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "1 NGÀY 1 IDEA — Cuộc đời thú vị hơn mỗi ngày",
  description:
    "Web game hoá phát triển bản thân theo phong cách RPG với hơn 1.000 ý tưởng hành động thực tế thuộc 10 lĩnh vực.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen font-sans mesh-bg">{children}</body>
    </html>
  );
}
