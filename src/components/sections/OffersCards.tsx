import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { OfferDetails } from "./OfferDetails";
import { offers } from "@/content/site";
import { formatPrice } from "@/lib/estimate";
export function OffersCards({ compact = false }: { compact?: boolean }) {
  const Heading = compact ? "h3" : "h2";
  return (
    <div className="rates">
      {offers.map((o) => (
        <article key={o.id} id={o.id}>
          <div className="rate-intro">
            <Heading>{o.name}</Heading>
            <p>{o.description}</p>
          </div>
          <div className="rate-main">
            <p className="price">
              Dès <strong>{formatPrice(o.price)}</strong> HT
            </p>
            <ButtonLink
              aria-label={"Demander un devis pour l’offre " + o.name}
              href={"/estimation?format=express&offre=" + o.id}
            >
              Demander un devis <ArrowUpRight size={17} />
            </ButtonLink>
            {compact && <OfferDetails offer={o} />}
            <ul className="check-list">
              {[o.pages, ...o.features, "Délai indicatif de " + o.timeline].map((feature) => (
                <li key={feature}>
                  <Check size={18} aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          {!compact && (
            <details className="year-cost">
              <summary>
                Coût indicatif la première année <span aria-hidden="true">+</span>
              </summary>
              <p>
                Pour une création à {formatPrice(o.price)} HT, comptez{" "}
                <strong>
                  {formatPrice(o.price + 130)} à {formatPrice(o.price + 385)} HT
                </strong>{" "}
                avec un domaine (10 à 25 € par an) et l’hébergement (10 à 30 € par mois). Ensuite,
                ces deux frais représentent 130 à 385 € HT par an. Contenus et licences en
                supplément. La maintenance facultative commence à {formatPrice(59 * 12)} HT par an.
              </p>
            </details>
          )}
        </article>
      ))}
    </div>
  );
}
