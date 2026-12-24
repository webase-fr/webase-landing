import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllPosts, formatPostDate } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/ui/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/sections/CTASection";
export const metadata = pageMetadata(
  "Conseils pour créer et faire évoluer votre site internet",
  "/blog",
  "Prix d’un site, préparation du projet, référencement local, performance : des repères concrets pour réussir votre site internet ou votre application.",
);
export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Journal", path: "/blog" },
        ]}
        eyebrow="Conseils en création de sites et d’applications"
        eyebrowInTitle
        title={
          <>
            Le <em>journal.</em>
          </>
        }
        description="Des notes de terrain pour estimer un budget, préparer une refonte et rendre votre activité plus facile à trouver."
      />
      <Section className="section--top-small">
        <Container>
          <div className="journal-list">
            {posts.map((post) => (
              <Link href={`/blog/${post.slug}`} className="journal-card" key={post.slug}>
                <div>
                  <span className="eyebrow">{post.frontmatter.tags[0] ?? "Webase"}</span>
                  <time dateTime={post.frontmatter.date}>
                    {formatPostDate(post.frontmatter.date)}
                  </time>
                </div>
                <div>
                  <h2>{post.frontmatter.title}</h2>
                  <p>{post.frontmatter.description}</p>
                </div>
                <ArrowUpRight size={23} />
              </Link>
            ))}
          </div>
        </Container>
      </Section>
      <CTASection />
    </>
  );
}
