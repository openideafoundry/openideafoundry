import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Open Idea Foundry — I create, you build.";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#0b1219", color: "#edf3f6", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 24, borderBottom: "1px solid #293d4c", fontSize: 24 }}>
        <span>{siteConfig.name}</span><span style={{ color: "#95cce5", fontSize: 16, letterSpacing: 3 }}>OPEN BY DESIGN</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 1.05, letterSpacing: -5 }}>
          <span>I create,</span><span style={{ color: "#95cce5" }}>you build.</span>
        </div>
        <svg width="360" height="300" viewBox="0 0 360 300" fill="none">
          <path d="M180 10v280M20 58l320 184M20 242 340 58" stroke="#293d4c" strokeDasharray="5 7" />
          <path d="m60 180 120-70 120 70-120 70-120-70Zm0 0v24l120 70 120-70v-24M180 250v24" stroke="#95cce5" strokeWidth="2" />
          <path d="m60 90 120-70 120 70-120 70L60 90Zm0 0v12l120 70 120-70V90M180 160v12m-50-82 50-29 50 29-50 29-50-29Z" stroke="#f1ac72" strokeWidth="2" />
          <path d="M60 102v78m240-78v78M180 172v78" stroke="#293d4c" strokeDasharray="5 7" />
        </svg>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 24, borderTop: "1px solid #293d4c", fontSize: 18, color: "#a0b2bf" }}>
        <span>{siteConfig.domain}</span><span>Ideas shared freely for others to build.</span>
      </div>
    </div>,
    size,
  );
}
