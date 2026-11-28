import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {AnimatedCaptions} from "../components/AnimatedCaptions";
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
        cues={[
          {
            startFrame: 95,
            endFrame: 170,
            words: [
              {text: "Your", startFrame: 95, endFrame: 105},
              {text: "device", startFrame: 106, endFrame: 118, emphasis: true},
              {text: "breaks", startFrame: 119, endFrame: 133},
              {text: "data", startFrame: 134, endFrame: 146, emphasis: true},
              {text: "into", startFrame: 147, endFrame: 155},
              {text: "packets.", startFrame: 156, endFrame: 170},
            ],
          },
          {
            startFrame: 180,
            endFrame: 260,
            words: [
              {text: "A", startFrame: 180, endFrame: 186},
              {text: "router", startFrame: 187, endFrame: 205, emphasis: true},
              {text: "forwards", startFrame: 206, endFrame: 228},
              {text: "them", startFrame: 229, endFrame: 242},
              {text: "toward", startFrame: 243, endFrame: 250},
              {text: "the", startFrame: 251, endFrame: 254},
              {text: "server.", startFrame: 255, endFrame: 260},
            ],
          },
        ]}
      />
    </div>
  );
};
