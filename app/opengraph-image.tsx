import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Open Idea Foundry — I create, you build.";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#242724", color: "#f5f1e8", borderTop: "16px solid #b64b2d", fontFamily: "sans-serif" }}><div style={{ fontSize: 28 }}>{siteConfig.name}</div><div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 1.05 }}><span>I create,</span><span style={{ color: "#ed9775" }}>you build.</span></div><div style={{ fontSize: 24 }}>{siteConfig.domain}</div></div>, size);
}
