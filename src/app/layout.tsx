import type { Metadata } from "next";
import { Syne, Figtree } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const figtree = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Arjun Kumar Chaudhary — Senior Software Engineer",
  description:
    "Senior Software Engineer specializing in React.js, Next.js, and Java. Based in Kathmandu, Nepal.",
  openGraph: {
    title: "Arjun Kumar Chaudhary — Senior Software Engineer",
    description:
      "Portfolio of Arjun Kumar Chaudhary — React.js, Next.js, and Java engineer in Kathmandu.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="atmosphere relative min-h-full font-[family-name:var(--font-body)] text-ink">
        {children}
      </body>
    </html>
  );
}
