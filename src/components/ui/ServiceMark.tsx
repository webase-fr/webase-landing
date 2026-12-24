import type { ServiceIcon } from "@/content/services";

const pink = "#f73870";
const light = "#ffb5ce";
const ink = "#21191d";

function Browser() {
  return (
    <>
      <rect x="14" y="24" width="82" height="60" rx="8" fill={ink} />
      <rect x="17" y="20" width="82" height="60" rx="8" fill="white" />
      <path d="M17 33H99M25 27h.5m6 0h.5m6 0h.5" />
    </>
  );
}

function ObjectArt({ icon }: { icon: ServiceIcon }) {
  switch (icon) {
    case "mobile":
      return (
        <>
          <rect x="30" y="7" width="47" height="82" rx="10" fill={ink} />
          <rect x="34" y="5" width="47" height="82" rx="10" fill="white" />
          <rect x="39" y="10" width="37" height="71" rx="6" fill={light} stroke="none" />
          <path d="M52 13h11M51 78h13M40 48l34-29v12L40 61Z" fill="white" stroke="none" />
          <path d="M52 13h11M51 78h13" />
          <g transform="rotate(13 78 54)">
            <path
              d="M57 37h35q6 0 6 6v16q0 6-6 6H76L64 74v-9h-7q-6 0-6-6V43q0-6 6-6Z"
              fill={pink}
            />
            <path d="m66 50 6 6 11-11" stroke="white" strokeWidth="4" />
          </g>
        </>
      );
    case "vitrine":
      return (
        <>
          <Browser />
          <rect x="25" y="41" width="30" height="30" rx="3" fill={light} />
          <path d="m25 64 10-10 7 6 6-4 7 7v5q0 3-3 3H28q-3 0-3-3Z" fill={pink} />
          <circle cx="46" cy="49" r="3" stroke="none" fill="white" />
          <path d="M63 44h27M63 51h20M63 58h12" />
          <path d="m70 59 5 29 7-9 7 11 7-5-8-10 11-2Z" fill={pink} />
        </>
      );
    case "boutique":
      return (
        <>
          <path d="M20 34h70v48H20Z" fill={ink} />
          <path d="M24 32h69v47H24Z" fill="white" />
          <path d="M34 79V51h17v28m10-28h23v18H61Z" fill={light} />
          <path d="m66 61 6-6m0 9 7-7" stroke="white" />
          <path d="M25 18h66l8 18q-6 15-17 4-8 9-16 0-8 9-16 0-8 9-16 0-12 11-17-4Z" fill={pink} />
          <path d="m34 40 4-22h13l-1 22q-8 9-16 0Zm32 0-1-22h13l4 22q-8 9-16 0Z" fill="white" />
        </>
      );
    case "refonte":
      return (
        <>
          <Browser />
          <path d="M28 46h34m-34 9h20m-20 9h25" />
          <path d="m57 73 4-16 37-36q4-3 10 3t3 10L74 70Z" fill={pink} />
          <path d="m61 57 13 13-17 3Z" fill="white" />
          <path d="m92 27 13 13m-37 23 30-30" />
        </>
      );
    case "application":
      return (
        <>
          <Browser />
          <path d="M36 34v45M24 43h5m-5 8h5m-5 8h5" />
          <path d="M44 69V54h9v15Zm15 0V43h9v26Zm15 0V49h9v20Z" fill={light} />
          <rect x="62" y="55" width="44" height="32" rx="6" fill={pink} />
          <path d="m75 66-6 5 6 5m18-10 6 5-6 5m-6-13-6 16" stroke="white" />
        </>
      );
    case "saas":
      return (
        <>
          <path d="m15 65 40-19 41 19-41 22Z" fill={ink} />
          <path d="m15 60 40-19 41 19-41 22Z" fill="white" />
          <path d="m15 47 40-19 41 19-41 22Z" fill={light} />
          <path d="m15 33 40-19 41 19-41 21Z" fill={pink} />
          <path d="m45 32 10-5 10 5-10 6Z" fill="white" stroke="white" />
        </>
      );
    case "seo":
      return (
        <>
          <circle cx="49" cy="44" r="32" fill={ink} />
          <circle cx="52" cy="41" r="32" fill={pink} />
          <circle cx="52" cy="41" r="24" fill="white" />
          <path d="m35 49 12-11 8 6 13-13m-10 0h10v10" />
          <path d="m70 68 9-9 23 23q4 4-1 9t-9-1Z" fill={ink} />
          <path d="m76 74 9-9 14 14-9 9Z" fill={light} />
        </>
      );
    case "maintenance":
      return (
        <>
          <path d="M55 8Q39 20 20 20v27q0 26 35 44 35-18 35-44V20Q70 20 55 8Z" fill={ink} />
          <path d="M59 6Q43 18 24 18v27q0 26 35 44 35-18 35-44V18Q74 18 59 6Z" fill={pink} />
          <path d="M59 16Q46 25 32 25v20q0 20 27 35Z" fill={light} stroke="none" />
          <path d="m43 45 11 11 21-23" stroke="white" strokeWidth="7" />
        </>
      );
  }
}

export function ServiceMark({ icon }: { icon: ServiceIcon }) {
  return (
    <svg
      className="service-mark"
      aria-hidden="true"
      viewBox="0 0 120 104"
      width="120"
      height="104"
      fill="none"
      stroke={ink}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-7 60 50)">
        <ObjectArt icon={icon} />
      </g>
      <path
        d="M101 5q0 9 8 10-8 1-8 10-1-9-9-10 8-1 9-10M11 68q0 6 6 7-6 1-6 7-1-6-6-7 5-1 6-7"
        fill={pink}
        stroke="none"
      />
    </svg>
  );
}
