import type { MetabaseTheme } from "@metabase/embedding-sdk-react";

export const sdkTheme: MetabaseTheme = {
  colors: {
    brand: "#4D96FF",
    "brand-hover": "#EAF4FF",
    positive: "#36B37E",
    // Pies and multi-series charts need more than one color.
    charts: ["#4D96FF", "#F9A03F", "#36B37E", "#9B5DE5", "#EF6F6C", "#2EC4B6"],
    background: "white",
    "background-secondary": "white",
    "text-primary": "#1f2937",
    "text-secondary": "#4b5563",
    "text-tertiary": "#6b7280",
  },
  fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
};
