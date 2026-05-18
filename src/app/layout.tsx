import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DEFAULT_FORMSPREE_URL } from "@/lib/formspree-utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "National Secular Sangh — A People's Movement",
  description:
    "National Secular Sangh is a people's movement of volunteers uplifting secular values, fraternity, and constitutional spirit, inspired by Nehru, Gandhi, and Ambedkar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-white text-[color:var(--foreground)]"
        suppressHydrationWarning
      >
        <script
          id="nss-formspree-config"
          type="application/json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ formspreeUrl: DEFAULT_FORMSPREE_URL }),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
