import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
/** Shared social card, same identity as the site: white, ink, raspberry. */
export function renderOgImage({
  label,
  title,
  accent,
  footer,
}: {
  label: string;
  title: string;
  accent: string;
  footer: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#fff",
        padding: "65px 72px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#111111",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <svg width="208" height="41" viewBox="0 0 1844 358">
          <path
            fill="#EB2E67"
            transform="translate(0 29) scale(1) translate(0 -254)"
            d="M0 454H116V570Z M132 254L296 581H132Z M243.5 440L317 368L394 386.5L309 570.6Z M330.5 355L387.5 299L446 383Z"
          />
          <g
            id="webase"
            fill="#111111"
            fillRule="evenodd"
            transform="translate(533 0) scale(1) translate(-533 -225)"
          >
            <path d="M533 373H570.5L628.5 506L689.7 358L751 506L809 373H847L750.5 583L689.7 438L629 583Z" />
            <path d="M1037 478H883C883.6 515.5 909.8 543.5 946 543.5C974.4 543.5 992 528 1005 503L1034 519.5C1015 555.5 984.2 574.5 944 574.5C886 574.5 848.3 530 848.3 472.5C848.3 414 884.5 367.5 943 367.5C1005 367.5 1038.7 417.1 1037 478Z M884.8 449.4H1001C996.8 420 973 398.5 944.2 398.5C915 398.5 889 421 884.8 449.4Z" />
            <path d="M1066 225H1099.7V401.2C1116 379.2 1140.5 367.5 1168 367.5C1226.3 367.5 1262 415.7 1262 471.5C1262 526 1226 574.5 1168.5 574.5C1140.8 574.5 1116.2 562.6 1099.7 541.6V569H1066Z M1162.7 398.5C1121 398.5 1098 432.3 1098 470C1098 509.5 1120.2 543.5 1163 543.5C1204 543.5 1227.5 508 1227.5 470C1227.5 431.5 1203 398.5 1162.7 398.5Z" />
            <path d="M1473.4 373V569H1439.7V541.6C1422.8 562.6 1399.3 574.5 1371.3 574.5C1313.6 574.5 1277.3 526.8 1277.3 471C1277.3 415 1312.9 367.5 1371.3 367.5C1398.2 367.5 1423.5 379 1439.7 401.2V373Z M1376.3 398.5C1335.3 398.5 1311.8 431.5 1311.8 470C1311.8 509.5 1334.2 543.5 1376.8 543.5C1418.1 543.5 1441.2 508.6 1441.2 470C1441.2 431.5 1417 398.5 1376.3 398.5Z" />
            <path d="M1628.6 403L1599.5 418.8C1594.7 408.1 1584.4 398.5 1571.7 398.5C1559.7 398.5 1548.4 407.6 1548.4 420C1548.4 437.3 1570.7 444 1593.5 453.7C1616.6 463.4 1639.6 477.5 1639.6 510.7C1639.6 548.2 1609 574.5 1573.1 574.5C1540.3 574.5 1515.3 555.6 1504.5 524.6L1534.1 512C1542.6 530.5 1552.2 543.5 1573.8 543.5C1591.6 543.5 1605.2 531.5 1605.2 513.7C1605.2 470.3 1516.9 485.3 1516.9 423C1516.9 389.5 1543.8 367.5 1574.5 367.5C1597.2 367.5 1618.4 383.1 1628.6 403Z" />
            <path
              transform="translate(807 0)"
              d="M1037 478H883C883.6 515.5 909.8 543.5 946 543.5C974.4 543.5 992 528 1005 503L1034 519.5C1015 555.5 984.2 574.5 944 574.5C886 574.5 848.3 530 848.3 472.5C848.3 414 884.5 367.5 943 367.5C1005 367.5 1038.7 417.1 1037 478Z M884.8 449.4H1001C996.8 420 973 398.5 944.2 398.5C915 398.5 889 421 884.8 449.4Z"
            />
          </g>
        </svg>

        <span style={{ fontSize: 15, letterSpacing: 3, color: "#555" }}>{label}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: title.length > 26 ? 72 : 84,
          lineHeight: 1.05,
          letterSpacing: -4,
        }}
      >
        <span>{title}</span>
        <span style={{ color: "#c92858" }}>{accent}</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #dcded4",
          paddingTop: 28,
          fontSize: 19,
          color: "#555",
        }}
      >
        <span>{footer}</span>
        <span style={{ color: "#c92858", fontSize: 28 }}>↗</span>
      </div>
    </div>,
    ogSize,
  );
}
