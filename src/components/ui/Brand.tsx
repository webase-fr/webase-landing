import Image from "next/image";
import Link from "next/link";
export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="Webase — accueil">
      <Image
        src={inverse ? "/logo-inverse.svg" : "/logo-webase.svg"}
        width={1844}
        height={358}
        alt="Webase"
      />
    </Link>
  );
}
