import { mailReady } from "@/lib/server/delivery-config";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
export function FormSidebar({ title, description }: { title: ReactNode; description: string }) {
  return (
    <aside className="form-sidebar">
      <p className="eyebrow">Luis Doudeau · Orléans</p>
      <h1>{title}</h1>
      <p>{description}</p>
      {!mailReady() && (
        <p className="notice">
          Envoi automatique indisponible. Préparez un brouillon ici ou écrivez-moi directement.
        </p>
      )}
      <a className="text-link" href={`mailto:${site.email}`}>
        {site.email} <ArrowUpRight size={15} />
      </a>
    </aside>
  );
}
