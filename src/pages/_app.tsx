import type { AppProps } from "next/app";
import localFont from "next/font/local";
import Head from "next/head";
import Script from "next/script";
import SiteConversionTracker from "@/components/analytics/site-conversion-tracker";
import "@/components/lp/lp.css";

/*
 * Shell for the /lp Google Ads landing pages. They live in src/pages (not src/app) so they skip the website's
 * root layout: no login, menu, widgets or website CSS. Keep the tracking IDs here in step with src/app/layout.tsx.
 */

// Shippori Mincho 500 and Inter from Google Fonts (SIL Open Font License), cut down to the Latin characters,
// punctuation and symbols these pages use. A character outside that set falls back to Georgia / the system font.
const display = localFont({
  src: "../components/lp/fonts/shippori-mincho-500.woff2",
  weight: "500",
  variable: "--font-lp-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});
const sans = localFont({
  src: "../components/lp/fonts/inter-variable.woff2",
  weight: "100 900",
  variable: "--font-lp-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
      </Head>
      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-YFK9H723YJ"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
  
          gtag('config', 'G-YFK9H723YJ');
          gtag('config', 'AW-18249597691');
        `}
      </Script>
      {/* Ahrefs Analytics */}
      <Script
        src="https://analytics.ahrefs.com/analytics.js"
        data-key="tL823LIpA1b/wcL/aWHL1Q"
        strategy="lazyOnload"
      />
      {/* Meta Pixel Code - lazy loaded to avoid blocking main thread */}
      <Script id="meta-pixel" strategy="lazyOnload">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1730325998176573');
          fbq('track', 'PageView');
        `}
      </Script>
      <SiteConversionTracker />
      <div className={`${display.variable} ${sans.variable} relative w-full max-w-full overflow-x-clip`}>
        <Component {...pageProps} />
      </div>
    </>
  );
}
