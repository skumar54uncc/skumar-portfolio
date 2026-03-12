import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Oswald } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Footer } from "@/components/Footer";
import { FloatingMenu } from "@/components/FloatingMenu";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-parallax-title",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Shailesh Kumar | Technology & Data Professional",
  description:
    "Technology and data professional: AI, analytics, automation. Founder of a 500+ member organization. MS CS (Data Science). I build systems that scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${geistMono.variable} ${oswald.variable} min-h-screen antialiased flex flex-col bg-page text-body font-sans transition-colors duration-300`}>
        <ThemeProvider>
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingMenu />
        </ThemeProvider>
      </body>
    </html>
  );
}
