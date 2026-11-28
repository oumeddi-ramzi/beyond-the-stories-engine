import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const colors = {
  background: "#0D1117",
  panel: "#161B22",
  yellow: "#F7DF1E",
  white: "#F0F6FC",
  muted: "#8B949E",
  blue: "#58A6FF",
};

export const TechExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleProgress = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const nodeProgress = interpolate(frame, [30, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 2) * 0.035;

  const card: React.CSSProperties = {
    background: colors.panel,
    border: "1px solid #30363D",
    borderRadius: 24,
    padding: "28px 36px",
    minWidth: 260,
    textAlign: "center",
    color: colors.white,
    fontFamily: "Arial, sans-serif",
    fontSize: 30,
    fontWeight: 700,
    boxShadow: "0 18px 55px rgba(0,0,0,.24)",
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: colors.background,
        color: colors.white,
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 110,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          color: colors.yellow,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 5,
          opacity: titleProgress,
          transform: `translateY(${(1 - titleProgress) * 24}px)`,
        }}
      >
        BEYOND THE STORIES
      </div>
      <div
        style={{
          fontSize: 76,
          lineHeight: 1.05,
          fontWeight: 800,
          marginTop: 22,
          opacity: titleProgress,
          transform: `translateY(${(1 - titleProgress) * 30}px)`,
        }}
      >
        How data moves
        <br />
        through a network
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 100,
          opacity: nodeProgress,
          transform: `scale(${0.94 + nodeProgress * 0.06})`,
        }}
      >
        <div style={card}>YOUR DEVICE</div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 12}}>
          <div style={{width: 190, height: 5, background: colors.blue, borderRadius: 8}} />
          <div style={{color: colors.blue, fontSize: 20, fontWeight: 700}}>DATA PACKETS</div>
          <div style={{fontSize: 44, color: colors.yellow, transform: `scale(${pulse})`}}>➜</div>
        </div>
        <div style={{...card, borderColor: colors.yellow}}>ROUTER</div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 12}}>
          <div style={{width: 190, height: 5, background: colors.blue, borderRadius: 8}} />
          <div style={{color: colors.blue, fontSize: 20, fontWeight: 700}}>ROUTED TRAFFIC</div>
          <div style={{fontSize: 44, color: colors.yellow, transform: `scale(${pulse})`}}>➜</div>
        </div>
        <div style={card}>SERVER</div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 54,
          left: 110,
          color: colors.muted,
          fontSize: 20,
          letterSpacing: 2,
        }}
      >
        TECHNOLOGY EXPLAINED
      </div>
    </div>
  );
};
