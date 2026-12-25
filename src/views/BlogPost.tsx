import { MoreFromSuz } from '@/components/blog/MoreFromSuz';
import PageBreadcrumbs from '@/components/seo/PageBreadcrumbs';
import React from 'react';
import Link from 'next/link';
import { BlogPasswordGate } from '@/components/blog/BlogPasswordGate';
import { BlogPostFacebookCta } from '@/components/blog/BlogPostFacebookCta';
import { BlogPostFooter } from '@/components/blog/BlogPostFooter';
import Seo from '@/components/seo/Seo';
import PageShareButton from '@/components/share/PageShareButton';
import PageTopUtilityRow from '@/components/share/PageTopUtilityRow';
import { blogPostContent } from '@/data/blogPostContent';
import { getBlogPostCta } from '@/data/blogPostCtas';
import {
  getBlogPostById,
  getBlogShareImage,
  getBlogPublishedDate,
  getBlogPostSeoDescription,
  getBlogPostSeoTitle,
  getBlogReleaseLabel,
  getNextBlogPost,
  isVisibleBlogPost,
} from '@/data/blogPosts';
import { buildMetaDescription, buildSeoTitle, getCanonicalUrl, resolveSocialImage } from '@/lib/seo';
import { buildArticleJsonLd } from '@/lib/structuredData';

interface BlogPostProps {
  postId: string;
}

const BlogPost = ({ postId }: BlogPostProps) => {
  const canonicalPath = postId ? `/blog/${postId}` : '/blog';
  const currentPost = postId ? getBlogPostById(postId) : undefined;
  const postContent = postId ? blogPostContent[postId] : undefined;

  if (!currentPost || !postContent || !isVisibleBlogPost(currentPost)) {
    const fallbackDescription = buildMetaDescription(
      'The blog post you are looking for does not exist. Explore more rebellious insights in our blog archive.'
    );
    const canonicalUrl = getCanonicalUrl(canonicalPath);

    return (
      <div className="min-h-screen bg-background px-4 py-12 max-w-3xl mx-auto">
        <Seo
          title="Blog Post Not Found"
          description={fallbackDescription}
          canonicalPath={canonicalPath}
          canonicalUrl={canonicalUrl}
          noindex
        />

        <Link href="/blog" className="text-sm hover:underline mb-8 inline-block">← Back to Blog</Link>
        <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
        <p>The blog post you're looking for doesn't exist.</p>
      </div>
    );
  }

  const nextPost = getNextBlogPost(currentPost.blogNumber);
  const canonicalUrl = getCanonicalUrl(canonicalPath);
  const pageTitle = getBlogPostSeoTitle(currentPost);
  const metaDescription = buildMetaDescription(getBlogPostSeoDescription(currentPost), currentPost.excerpt);
  const publishedTime = getBlogPublishedDate(currentPost);
  const socialImage = resolveSocialImage(getBlogShareImage(currentPost));

  const isGated = currentPost.gated === true;

  // Gated posts are password-protected previews: skip article structured data so
  // the gated content is not advertised to crawlers.
  const articleJsonLd =
    !isGated &&
    canonicalUrl &&
    buildArticleJsonLd({
      title: buildSeoTitle(pageTitle),
      description: metaDescription,
      canonicalUrl,
      image: socialImage,
      datePublished: publishedTime,
    });

  const withSeo = (node: React.ReactNode) => (
    <>
      <Seo
        title={pageTitle}
        description={metaDescription}
        canonicalPath={canonicalPath}
        canonicalUrl={canonicalUrl}
        ogType="article"
        publishedTime={publishedTime}
        jsonLd={articleJsonLd}
        noindex={isGated}
      />
      {node}
    </>
  );

  const postBody = (
    <>
      <div className="mb-4">
        <span className="text-primary font-bold text-lg">Blog #{currentPost.blogNumber}</span>
      </div>

      {postContent.heading}
      <p className="mb-4 text-sm text-muted-foreground">
        By <Link href="/our-story#suz" rel="author" className="text-teal underline">Suzanne “Suz” Meinhardt</Link>
        {' · '}<time dateTime={publishedTime}>{publishedTime ? new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(publishedTime)) : currentPost.date}</time>
        {' · '}{currentPost.readTime}
      </p>
      <p className="mb-8 border-l-4 border-teal pl-4 text-lg leading-relaxed text-gray-700">{currentPost.excerpt}</p>
      <div className="article-reading">{postContent.body}</div>

      {postId === 'retirement-freedom-or-identity-crisis' && (
        <section className="my-8 space-y-3 border-l-4 border-teal pl-4">
          <h2 className="text-xl font-semibold">What do you miss about work?</h2>
          <p>Try this for one week. Miss the people? Put coffee with a friend on the calendar.
            Miss being the one someone came to for help? Offer an hour of your time.</p>
          <p>At the end of the week, ask yourself, “What would I love to do again?”</p>
        </section>
      )}
      {!isGated && <MoreFromSuz number={currentPost.blogNumber} />}

      <BlogPostFacebookCta cta={getBlogPostCta(currentPost.id)} />

      <BlogPostFooter nextPost={nextPost} />
    </>
  );

  return withSeo(
    <div className="min-h-screen bg-background px-4 py-12 max-w-3xl mx-auto">
      <PageBreadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: pageTitle, path: canonicalPath }]} />
      <PageTopUtilityRow className="flex-wrap justify-between gap-2">
        <Link href="/blog" className="inline-flex min-h-11 items-center text-sm hover:underline">← Back to Blog</Link>
        <PageShareButton />
      </PageTopUtilityRow>

      {isGated ? (
        <BlogPasswordGate releaseLabel={getBlogReleaseLabel(currentPost)}>{postBody}</BlogPasswordGate>
      ) : (
        <article className="[&>h1]:break-words max-[380px]:[&>h1]:text-3xl">{postBody}</article>
      )}
    </div>
  );
};

export default BlogPost;
