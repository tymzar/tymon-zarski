import { cn } from "@heroui/react";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import "./globals.css";
import { LayoutHandler } from "@/components/layout-handler";
import Script from "next/script";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("bg-background", fontSans.variable)} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before the first paint so dark-mode visitors don't see a light flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=true;try{var v=localStorage.getItem("usehooks-ts-dark-mode");if(v!==null)d=JSON.parse(v)}catch(e){}var r=document.documentElement,t=d?"dark":"light";r.classList.add(t);r.dataset.theme=t})()`,
          }}
        />
        <link
          rel="icon"
          type="image/png"
          href="/favicon-48x48.png"
          sizes="48x48"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="Tymon's Portfolio" />
        <link rel="manifest" href="/site.webmanifest" />
        <Script defer src="https://cloud.umami.is/script.js" data-website-id="37ff8097-f578-4218-804d-aa1b7934334d"></Script>
      </head>
      <body
        className="min-h-screen bg-background font-sans antialiased max-w-[1184px] mx-auto px-5 sm:px-8"
      >
        <LayoutHandler>{children}</LayoutHandler>
      </body>
    </html>
  );
}
