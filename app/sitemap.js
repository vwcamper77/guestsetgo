import {smrArticles} from '@/lib/smr-articles.mjs';
export const dynamic = 'force-dynamic';
import { absolutePublicUrl, indexablePaths, sitemapLastModified } from '@/lib/seo.mjs';

export default async function sitemap() {
  const remote=await smrArticles();
  return [...remote.filter(a=>!indexablePaths().includes(`/blog/${a.slug}`)).map(a=>({url:a.canonicalUrl,lastModified:new Date(a.publishedAt)})), ...indexablePaths().map((path) => {
    const lastModified = sitemapLastModified(path);
    return { url: absolutePublicUrl(path), ...(lastModified ? { lastModified } : {}) };
  })];
}
