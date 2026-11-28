import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

const palette = {
  panel: "#161B22",
  border: "#30363D",
  yellow: "#F7DF1E",
  white: "#F0F6FC",
  muted: "#8B949E",
  blue: "#58A6FF",
};

type DiagramNodeProps = {
  label: string;
  detail?: string;
  accent?: "yellow" | "blue" | "neutral";
  delay?: number;
  width?: number;
};

export const DiagramNode: React.FC<DiagramNodeProps> = ({
  label,
  detail,
  accent = "neutral",
  delay = 0,
  width = 250,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - delay, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accentColor =
    accent === "yellow" ? palette.yellow :
    accent === "blue" ? palette.blue : palette.border;

  return (
    <div
      style={{
        width,
        padding: "24px 28px",
        boxSizing: "border-box",
        borderRadius: 20,
        border: `2px solid ${accentColor}`,
        background: palette.panel,
        color: palette.white,
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 22}px) scale(${0.96 + progress * 0.04})`,
        boxShadow: accent === "yellow" ? "0 0 28px rgba(247,223,30,.10)" : "0 16px 42px rgba(0,0,0,.20)",
      }}
    >
      <div style={{fontSize: 25, fontWeight: 800, letterSpacing: 1}}>{label}</div>
      {detail ? (
        <div style={{fontSize: 16, color: palette.muted, marginTop: 9}}>{detail}</div>
      ) : null}
    </div>
  );
};

type FlowArrowProps = {
  label?: string;
  color?: string;
  width?: number;
  delay?: number;
};

export const FlowArrow: React.FC<FlowArrowProps> = ({
  label,
  color = palette.blue,
  width = 170,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - delay, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.92 + Math.sin((frame / 18) * Math.PI * 2) * 0.08;

  return (
    <div style={{width, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: progress}}>
      {label ? (
        <div style={{fontSize: 15, fontWeight: 800, color, letterSpacing: 1, whiteSpace: "nowrap"}}>{label}</div>
      ) : null}
      <svg width={width} height={28} viewBox={`0 0 ${width} 28`} role="img" aria-label={label || "Flow arrow"}>
        <path d={`M 2 14 H ${width - 16}`} stroke={color} strokeWidth="4" strokeLinecap="round" strokeDasharray={width} strokeDashoffset={width * (1 - progress)} fill="none" />
        <path d={`M ${width - 27} 4 L ${width - 12} 14 L ${width - 27} 24`} stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={progress} />
      </svg>
      <div style={{height: 3, width: width * 0.55, borderRadius: 8, background: color, opacity: 0.25 * pulse}} />
    </div>
  );
};

export const SectionLabel: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 0}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{color: palette.yellow, fontSize: 18, fontWeight: 800, letterSpacing: 4, opacity}}>
      {children}
    </div>
  );
};
