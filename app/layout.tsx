import "./globals.css";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import StickyCTA from "./components/StickyCTA";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  // ✅ FIX 1: metadataBase added
  metadataBase: new URL("http://localhost:3000"),
  title: "Lip Blushing Delhi | Natural Pink Lips | Korean Beauty Studio",
  description: "Premium Korean Lip Blushing in Delhi. Natural, semi-permanent pink lips that last 1-2 years. 500+ happy clients. Book your free consultation today.",
  keywords: "lip blushing delhi, korean lip blushing, permanent lip makeup, natural pink lips, lip tattoo delhi",
  openGraph: {
    title: "Lip Blushing Delhi - Natural Pink Lips | Korean Beauty",
    description: "Wake up with perfect pink lips. No lipstick needed. Book your transformation today.",
    images: ["/og-image.jpg"],
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <div className="min-h-screen bg-gradient-to-b from-[#fef7ff] to-[#fdf6f6]">
          {children}
          <StickyCTA />
        </div>
      </body>
    </html>
  );
}