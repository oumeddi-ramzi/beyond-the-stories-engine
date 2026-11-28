import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {AnimatedCaptions} from "../components/AnimatedCaptions";
import {parseSubtitlesToCues} from "../utils/parseSubtitles";
import {DiagramNode, FlowArrow, SectionLabel} from "../components/MotionComponents";

const colors = {
  background: "#0D1117",
  yellow: "#F7DF1E",
  white: "#F0F6FC",
  muted: "#8B949E",
};

export const TechExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const titleProgress = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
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
      <div style={{opacity: titleProgress, transform: `translateY(${(1 - titleProgress) * 24}px)`}}>
        <SectionLabel>BEYOND THE STORIES</SectionLabel>
        <div style={{fontSize: 76, lineHeight: 1.05, fontWeight: 800, marginTop: 22}}>
          How data moves
          <br />
          through a network
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 22,
          marginTop: 100,
        }}
      >
        <DiagramNode label="YOUR DEVICE" detail="Request created" delay={28} />
        <FlowArrow label="DATA PACKETS" delay={42} />
        <DiagramNode label="ROUTER" detail="Traffic directed" accent="yellow" delay={58} />
        <FlowArrow label="ROUTED TRAFFIC" delay={72} />
        <DiagramNode label="SERVER" detail="Request received" accent="blue" delay={88} />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 38,
          left: 110,
          color: colors.muted,
          fontSize: 18,
          letterSpacing: 2,
        }}
      >
        TECHNOLOGY EXPLAINED
      </div>

      <AnimatedCaptions
        bottom={92}
        fontSize={31}
        cues={parseSubtitlesToCues(
          `WEBVTT

00:00:03.166 --> 00:00:05.666
Your device breaks data into packets.

00:00:06.000 --> 00:00:08.666
A router forwards them toward the server.`,
          30,
          "vtt",
        )}
      />
    </div>
  );
};
