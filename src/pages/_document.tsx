import { Head, Html, Main, NextScript } from "next/document";

/** Only the /lp ad pages use this; the website's pages are in src/app with their own layout. */
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#FFFFFF" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" type="image/x-icon" />
        <link rel="icon" href="/icon.png" sizes="512x512" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
      </Head>
      <body>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: "none" }} alt="" src="https://www.facebook.com/tr?id=1730325998176573&ev=PageView&noscript=1" />
        </noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
