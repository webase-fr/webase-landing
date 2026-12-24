import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { ogSize, renderOgImage } from "@/lib/og-image";
export const alt = "Le journal de Webase";
export const size = ogSize;
export const contentType = "image/png";
export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}
export default async function ArticleImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();
  const { title, author, tags } = post.frontmatter;
  return renderOgImage({
    label: "LE JOURNAL  /  WEBASE.FR",
    title,
    accent: tags[0] ?? "Journal",
    footer: author + " · Studio web indépendant à Orléans",
  });
}
