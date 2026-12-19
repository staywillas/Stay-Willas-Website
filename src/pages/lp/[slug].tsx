import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import LpPage from "@/components/lp/lp-page";
import { getLpPage, LP_PAGES } from "@/data/lp";
import type { LpSlug } from "@/data/lp/types";

const SITE = "https://www.staywillas.com";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: Object.keys(LP_PAGES).map((slug) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ slug: LpSlug }> = ({ params }) => ({ props: { slug: params!.slug as LpSlug } });

export default function Page({ slug }: { slug: LpSlug }) {
  const page = getLpPage(slug)!;
  const [photo] = page.hero.photos;
  return (
    <>
      <Head>
        <title>{page.meta.title}</title>
        <meta name="description" content={page.meta.description} />
        {/* Ad landing page: kept out of search results so it doesn't compete with the SEO pages. */}
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={`${SITE}${page.path}`} />
        <meta property="og:title" content={page.meta.title} />
        <meta property="og:description" content={page.meta.description} />
        <meta property="og:url" content={`${SITE}${page.path}`} />
        <meta property="og:site_name" content="Stay Willas" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE}${photo.src}`} />
        <meta property="og:image:alt" content={photo.alt} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <LpPage slug={slug} />
    </>
  );
}
