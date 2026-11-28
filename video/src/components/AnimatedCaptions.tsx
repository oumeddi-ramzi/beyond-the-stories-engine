import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

export type CaptionWord = {
  text: string;
  startFrame: number;
  endFrame: number;
  emphasis?: boolean;
};

export type CaptionCue = {
  startFrame: number;
  endFrame: number;
  words: CaptionWord[];
};

type AnimatedCaptionsProps = {
  cues: CaptionCue[];
  bottom?: number;
  maxWidth?: number;
  fontSize?: number;
};

export const AnimatedCaptions: React.FC<AnimatedCaptionsProps> = ({
  cues,
  bottom = 72,
  maxWidth = 1500,
  fontSize = 34,
}) => {
  const frame = useCurrentFrame();
  const cue = cues.find((item) => frame >= item.startFrame && frame <= item.endFrame);

  if (!cue) return null;

  const cueProgress = interpolate(
    frame,
    [cue.startFrame, cue.startFrame + 8, cue.endFrame - 5, cue.endFrame],
    [0, 1, 1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom,
        transform: `translateX(-50%) translateY(${(1 - cueProgress) * 14}px)`,
        width: "max-content",
        maxWidth,
        padding: "15px 25px",
        borderRadius: 14,
        background: "rgba(13,17,23,.92)",
        border: "1px solid rgba(139,148,158,.35)",
        color: "#F0F6FC",
        fontFamily: "Arial, sans-serif",
        fontSize,
        fontWeight: 700,
        lineHeight: 1.35,
        textAlign: "center",
        opacity: cueProgress,
        boxShadow: "0 12px 36px rgba(0,0,0,.28)",
      }}
    >
      {cue.words.map((word, index) => {
        const active = frame >= word.startFrame && frame <= word.endFrame;
        return (
          <React.Fragment key={`${word.text}-${index}`}>
            <span
              style={{
                color: active || word.emphasis ? "#F7DF1E" : "#F0F6FC",
                textShadow: active ? "0 0 18px rgba(247,223,30,.28)" : "none",
                transform: active ? "translateY(-2px)" : "none",
                display: "inline-block",
              }}
            >
              {word.text}
            </span>
            {index < cue.words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </div>
  );
};
