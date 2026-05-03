"use client";

import { buildSparkline } from "@/data/metrics";

type Props = {
  values: number[];
  trend: "up" | "down";
  width?: number;
  height?: number;
};

export default function Sparkline({
  values,
  trend,
  width = 120,
  height = 36,
}: Props) {
  const path = buildSparkline(values, width, height);
  const stroke = trend === "up" ? "#16a34a" : "#dc2626";
  const fill =
    trend === "up" ? "rgba(22,163,74,0.10)" : "rgba(220,38,38,0.08)";

  // Build a closed area path
  const areaPath = `${path} L${width},${height} L0,${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <path d={areaPath} fill={fill} />
      <path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* end-point dot */}
      <circle
        cx={width}
        cy={height - ((values[values.length - 1] - Math.min(...values)) /
          Math.max(1, Math.max(...values) - Math.min(...values))) * height}
        r={2.4}
        fill={stroke}
      />
    </svg>
  );
}
