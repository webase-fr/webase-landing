import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceMark } from "@/components/ui/ServiceMark";
import { process as defaultSteps } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { getService, servicePath, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { graph, serviceNode } from "@/lib/structured-data";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();
  return pageMetadata(service.metaTitle, servicePath(service.slug), service.metaDescription, false);
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const articles = getAllPosts().filter((p) => p.frontmatter.services.includes(service.slug));
  const related = services.filter((item) => service.related.includes(item.slug));
  const steps = service.approach?.steps ?? defaultSteps;
  return (
    <div className="service-detail">
      <JsonLd data={graph(serviceNode(service))} />
      <Container>
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: servicePath(service.slug) },
          ]}
        />
        <header className="service-cover">
          <ServiceMark icon={service.icon} />
          <h1>
            <span className="kicker">{service.metaTitle}</span> {service.title[0]} <br />
            <em>{service.title[1]}</em>
          </h1>
          <p>{service.intro}</p>
          <div className="button-row">
            <ButtonLink href={service.cta.href}>
              {service.cta.label} <ArrowUpRight size={17} />
            </ButtonLink>
            <a href="#tarifs" className="button button--secondary">
              Voir les tarifs <ArrowDown size={16} />
            </a>
          </div>
        </header>
      </Container>
      <Container className="service-guide">
        <section>
          <h2>{service.needsTitle}</h2>
          <div className="use-cases">
            {service.needs.map((need) => (
              <article key={need.title}>
                <h3>{need.title}</h3>
                <p>{need.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2>{service.includedTitle}</h2>
          <ul className="check-list">
            {service.included.map((text) => (
              <li key={text}>
                <Check size={18} aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          {service.technology && <p className="panel-note">{service.technology}</p>}
        </section>
        <section id="tarifs">
          <h2>{service.pricing.title}</h2>
          <p>{service.pricing.lead}</p>
          <dl className="cost-list">
            {service.pricing.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={service.cta.href} className="panel-action">
            {service.cta.label} <ArrowUpRight size={17} />
          </ButtonLink>
        </section>
        <section id="methode">
          <h2>{service.approach?.title ?? "Du devis à la mise en ligne"}</h2>
          {service.approach && <p>{service.approach.description}</p>}
          <ol className="service-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <strong>{step.deliverable}</strong>
              </li>
            ))}
          </ol>
        </section>
      </Container>
      <FAQSection items={service.faqs} eyebrow={service.shortName} title="Questions fréquentes" />
      <Section className="further">
        <Container>
          <SectionHeading
            eyebrow="Pour aller plus loin"
            title="Services associés"
            action={
              <Link href="/services" className="text-link">
                Tous les services <ArrowUpRight size={17} />
              </Link>
            }
          />
          <ServiceCards items={related} />
          {articles.length > 0 && (
            <nav aria-label="Articles associés" className="related-reading">
              <p className="eyebrow">Dans le journal</p>
              {articles.map(({ slug, frontmatter }) => (
                <Link className="text-link" key={slug} href={"/blog/" + slug}>
                  {frontmatter.title} <ArrowUpRight size={17} />
                </Link>
              ))}
            </nav>
          )}
        </Container>
      </Section>
      <CTASection />
    </div>
  );
}
