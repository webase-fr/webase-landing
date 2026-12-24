"use client";
import { useRef } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import type { offers } from "@/content/site";
import { formatPrice } from "@/lib/estimate";
import { ButtonLink } from "@/components/ui/Button";

const details = {
  essentiel: {
    example:
      "Un photographe peut présenter ses spécialités, montrer une sélection de photos, préciser sa zone de déplacement et recevoir une demande de séance sur la même page.",
    scope:
      "Les visiteurs parcourent les sections en faisant défiler la page. Pour consacrer une page à chaque prestation, choisissez plutôt La vitrine.",
  },
  vitrine: {
    example:
      "Un menuisier peut consacrer une page à son atelier, deux à ses prestations, une à ses chantiers et une aux demandes de devis.",
    scope:
      "Chaque prestation a sa propre adresse à partager. Vous fournissez les textes et les photos de la galerie. Avec L’évolutif, vous pouvez aussi publier vous-même de nouveaux chantiers.",
  },
  evolutif: {
    example:
      "Un cabinet d’architectes peut publier ses projets au fil des livraisons. Il ajoute les photos et le descriptif dans la collection de réalisations, puis publie la fiche.",
    scope:
      "On choisit ensemble les contenus à rendre modifiables et le format du blog ou de la collection. Pendant une heure, je vous montre comment créer, corriger et publier une fiche.",
  },
};

export function OfferDetails({ offer }: { offer: (typeof offers)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = "detail-" + offer.id;
  const detail = details[offer.id];
  return (
    <>
      <button
        className="rate-more"
        type="button"
        aria-haspopup="dialog"
        aria-label={"Voir le détail de l’offre " + offer.name}
        onClick={() => {
          dialog.current?.showModal();
          dialog.current?.querySelector(".offer-body")?.scrollTo(0, 0);
        }}
      >
        Voir le détail <Plus size={16} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className="offer-detail"
        aria-labelledby={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <header>
          <div>
            <h3 id={title}>{offer.name}</h3>
            <p>
              {offer.pages} · {offer.timeline}
            </p>
          </div>
          <button
            type="button"
            aria-label="Fermer le détail"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </header>
        <div className="offer-body" tabIndex={0} role="region" aria-label="Description et budget">
          <h4>Un exemple concret</h4>
          <p>{detail.example}</p>
          <h4>Comment ça fonctionne</h4>
          <p>{detail.scope}</p>
          <h4>De la maquette à la livraison</h4>
          <p>
            {offer.features.at(-1)}. Après validation, je développe le site, vérifie le formulaire
            et vous remets les accès à la mise en ligne. Les corrections d’anomalies sont incluses
            pendant 30 jours.
          </p>
          <dl>
            <div>
              <dt>Création</dt>
              <dd>Dès {formatPrice(offer.price)} HT</dd>
            </div>
            <div>
              <dt>Domaine et hébergement par an</dt>
              <dd>130 à 385 € HT</dd>
            </div>
            <div>
              <dt>Première année estimée</dt>
              <dd>
                {formatPrice(offer.price + 130)} à {formatPrice(offer.price + 385)} HT
              </dd>
            </div>
          </dl>
          <p>
            Estimation au tarif de départ, hors rédaction, photos, licences et maintenance
            facultative. Le délai démarre à réception de vos contenus et dépend de vos validations.
          </p>
        </div>
        <div className="offer-action">
          <ButtonLink
            href={"/estimation?format=express&offre=" + offer.id}
            onNavigate={() => dialog.current?.close()}
          >
            Demander un devis <ArrowUpRight size={17} />
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
}
