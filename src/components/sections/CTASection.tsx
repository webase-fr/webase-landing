import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
export function CTASection() {
  return (
    <section className="brief-section" id="votre-projet">
      <Container>
        <div>
          <p className="eyebrow">Devis gratuit et sans engagement</p>
          <h2>
            Parlons de <em>votre projet.</em>
          </h2>
        </div>
        <div>
          <ButtonLink href="/estimation?format=express" variant="inverse">
            Commencer le brief express <ArrowUpRight size={18} />
          </ButtonLink>
          <Link className="text-link" href="/estimation?format=complet">
            Commencer le brief complet <ArrowUpRight size={17} />
          </Link>
          <Link className="text-link" href="/contact">
            Poser une question <ArrowUpRight size={17} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
