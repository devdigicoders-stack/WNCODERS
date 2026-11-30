import type { Metadata } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { Roboto, Roboto_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ToastProvider from "../components/ToastProvider";
import ScrollToTop from "../components/ScrollToTop";
import PageTransitionLoader from "../components/PageTransitionLoader";
import AnnouncementBar from "../components/AnnouncementBar";
import FloatingContact from "../components/FloatingContact";
import EnquirySidebar from "../components/EnquirySidebar";
import ScrollAnimationProvider from "../components/ScrollAnimationProvider";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.wncoders.com'),
  title: "WNCoders | Building Digital Solutions",
  description: "Smart Software Solutions For Modern Businesses",
  keywords: "web development, app development, software solutions, IT company, Qatar, digital solutions",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "WNCoders | Building Digital Solutions",
    description: "Smart Software Solutions For Modern Businesses",
    url: "/",
    siteName: "WNCoders",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WNCoders | Building Digital Solutions",
    description: "Smart Software Solutions For Modern Businesses",
  },
  verification: {
    google: "TvXlDRXHzWuAJVaT-xMGKadiEp1GCh4N4-faoVmHBpM",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${robotoMono.variable} h-full antialiased`}
    >
      <head>
        {/* Preconnect to Google servers for faster font & translate loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://translate.google.com" />
        <link rel="dns-prefetch" href="//translate.googleapis.com" />

        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZYYM5LQBWV"
          strategy="afterInteractive"
          id="ga-script"
        />
        <Script id="ga-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZYYM5LQBWV');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Google Translate Script - afterInteractive so it loads after page is ready */}
        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
          id="google-translate-main"
        />
        <Suspense fallback={null}>
          <PageTransitionLoader />
        </Suspense>
        <ToastProvider />
        <AnnouncementBar />
        <Navbar />
        <ScrollAnimationProvider>
          {children}
        </ScrollAnimationProvider>
        <Footer />
        <ScrollToTop />
        <FloatingContact />
        <EnquirySidebar />
      </body>
    </html>
  );
}
