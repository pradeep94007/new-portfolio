import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dushyant - Portfolio",
  description: "Full Stack Developer | React | Node.js | TypeScript",
  keywords: ["portfolio", "developer", "react", "typescript", "fullstack"],
  authors: [{ name: "Dushyant" }],
  creator: "Dushyant",
  openGraph: {
    title: "Dushyant - Portfolio",
    description: "Full Stack Developer | React | Node.js | TypeScript",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

