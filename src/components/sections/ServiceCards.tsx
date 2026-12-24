import { ServiceMark } from "@/components/ui/ServiceMark";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, servicePath, type Service } from "@/content/services";
export function ServiceCards({
  items = services,
  compact = false,
  hub = false,
}: {
  items?: readonly Service[];
  compact?: boolean;
  hub?: boolean;
}) {
  const Heading = hub ? "h2" : "h3";
  return (
    <ul className={"directory" + (compact ? " compact" : " illustrated")}>
      {items.map((s, i) => (
        <li key={s.slug} id={s.slug}>
          <Link href={servicePath(s.slug)}>
            {compact ? (
              <span className="index">{String(i + 1).padStart(2, "0")}</span>
            ) : (
              <ServiceMark icon={s.icon} />
            )}
            <div>
              <Heading>{compact ? s.shortName : s.name}</Heading>
              {!compact && <p>{s.summary}</p>}
              {hub && (
                <ul>
                  {s.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
