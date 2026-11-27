import { ImageResponse } from "next/og";

export const alt = "NEURALQORE — Intelligence • Reimagined";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background:
            "radial-gradient(circle at 82% 20%, rgba(34, 199, 214, 0.22) 0%, rgba(14, 132, 154, 0.1) 32%, rgba(6, 19, 34, 1) 70%), linear-gradient(135deg, #061322 0%, #0B2239 58%, #061322 100%)",
          color: "#EAF2F6",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Accent Line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #0B2239 0%, #0E849A 45%, #22C7D6 100%)",
          }}
        />

        {/* Top Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(34, 199, 214, 0.35)",
              background: "rgba(11, 34, 57, 0.78)",
              fontSize: "18px",
              letterSpacing: "0.18em",
              color: "#22C7D6",
            }}
          >
            ENTERPRISE AI &amp; SOFTWARE ENGINEERING
          </div>
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "0.14em",
              color: "#8BA7BA",
            }}
          >
            VARANASI • GLOBAL
          </div>
        </div>

        {/* Center Brand Lockup */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "44px",
          }}
        >
          {/* Official NEURALQORE Hexagonal Neural Lattice SVG */}
          <svg
            width="168"
            height="168"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="50,7 87.2,28.5 87.2,71.5 50,93 12.8,71.5 12.8,28.5"
              stroke="#EAF2F6"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="50,7 87.2,71.5 12.8,71.5"
              stroke="#EAF2F6"
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeOpacity="0.88"
            />
            <polygon
              points="87.2,28.5 50,93 12.8,28.5"
              stroke="#EAF2F6"
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeOpacity="0.88"
            />
            <polygon
              points="50,24 72.5,37 72.5,63 50,76 27.5,63 27.5,37"
              stroke="#22C7D6"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="7" r="4.1" fill="#EAF2F6" />
            <circle cx="87.2" cy="28.5" r="4.1" fill="#EAF2F6" />
            <circle cx="87.2" cy="71.5" r="4.1" fill="#EAF2F6" />
            <circle cx="50" cy="93" r="4.1" fill="#EAF2F6" />
            <circle cx="12.8" cy="71.5" r="4.1" fill="#EAF2F6" />
            <circle cx="12.8" cy="28.5" r="4.1" fill="#EAF2F6" />
            <circle cx="68.6" cy="17.75" r="3.5" fill="#EAF2F6" />
            <circle cx="87.2" cy="50" r="3.5" fill="#EAF2F6" />
            <circle cx="68.6" cy="82.25" r="3.5" fill="#EAF2F6" />
            <circle cx="31.4" cy="82.25" r="3.5" fill="#EAF2F6" />
            <circle cx="12.8" cy="50" r="3.5" fill="#EAF2F6" />
            <circle cx="31.4" cy="17.75" r="3.5" fill="#EAF2F6" />
            <circle cx="50" cy="24" r="3.5" fill="#22C7D6" />
            <circle cx="72.5" cy="37" r="3.5" fill="#22C7D6" />
            <circle cx="72.5" cy="63" r="3.5" fill="#22C7D6" />
            <circle cx="50" cy="76" r="3.5" fill="#22C7D6" />
            <circle cx="27.5" cy="63" r="3.5" fill="#22C7D6" />
            <circle cx="27.5" cy="37" r="3.5" fill="#22C7D6" />
          </svg>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: "78px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                lineHeight: 1.02,
                color: "#EAF2F6",
              }}
            >
              NEURALQORE
            </div>
            <div
              style={{
                marginTop: "14px",
                fontSize: "30px",
                fontWeight: 500,
                letterSpacing: "0.14em",
                color: "#22C7D6",
              }}
            >
              • Intelligence • Reimagined •
            </div>
          </div>
        </div>

        {/* Bottom Capabilities Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(34, 199, 214, 0.22)",
            fontSize: "20px",
            color: "#8BA7BA",
          }}
        >
          <div>Websites • Mobile Apps • CRM &amp; Software • AI &amp; Automation</div>
          <div style={{ color: "#EAF2F6" }}>Lily AI &amp; MedBridge</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
