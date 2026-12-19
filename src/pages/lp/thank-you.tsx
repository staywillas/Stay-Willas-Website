import Head from "next/head";
import { useRouter } from "next/router";
import ThankYou from "@/components/lp/thank-you";

export default function Page() {
  // Only the page slug travels in the URL; lead details are read client-side from sessionStorage.
  const { from } = useRouter().query;
  return (
    <>
      <Head>
        <title>Thank you | Stay Willas</title>
        <meta name="description" content="We've received your request. We'll share the exact price for your dates shortly." />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <ThankYou from={typeof from === "string" ? from.slice(0, 80) : undefined} />
    </>
  );
}
