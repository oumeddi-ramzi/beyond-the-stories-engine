import React from "react";
import {Sequence} from "remotion";
import {AnimatedCaptions} from "../components/AnimatedCaptions";
import {DiagramNode, FlowArrow, SectionLabel} from "../components/MotionComponents";
import type {SceneDefinition} from "../types/scene";

const COLORS = {
  background: "#0D1117",
  white: "#F0F6FC",
  muted: "#8B949E",
  yellow: "#F7DF1E",
};

type SceneEngineProps = {
  scenes: SceneDefinition[];
};

export function getSceneEngineDuration(scenes: SceneDefinition[]): number {
  return scenes.reduce((total, scene) => total + scene.durationInFrames, 0);
}

const FlowDiagram: React.FC<{scene: SceneDefinition}> = ({scene}) => {
  const nodes = scene.visual.nodes;
  const connectors = scene.visual.connectors;

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
      }}
    >
      {nodes.map((node, index) => (
        <React.Fragment key={node.id}>
          <DiagramNode
            label={node.label}
            detail={node.detail}
            accent={node.accent}
            delay={index * 12}
            width={250}
          />
          {index < nodes.length - 1 ? (
            <FlowArrow
              label={connectors[index]?.label}
              color={connectors[index]?.color ?? "#58A6FF"}
              width={150}
              delay={index * 12 + 8}
            />
          ) : null}
        </React.Fragment>
      ))}
    </div>
  );
};

const SceneFrame: React.FC<{scene: SceneDefinition; index: number}> = ({scene, index}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        padding: "105px 110px",
        background: COLORS.background,
        color: COLORS.white,
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div style={{position: "absolute", top: 72, left: 110}}>
        <SectionLabel>{scene.eyebrow ?? "BEYOND THE STORIES"}</SectionLabel>
      </div>

      <div
        style={{
          fontSize: 66,
          lineHeight: 1.08,
          fontWeight: 800,
          maxWidth: 1500,
          marginBottom: 92,
        }}
      >
        {scene.title}
      </div>

      {scene.visual.kind === "flow-diagram" ? <FlowDiagram scene={scene} /> : null}

      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: 110,
          color: COLORS.muted,
          fontSize: 17,
          letterSpacing: 2,
        }}
      >
        {scene.footer ?? "TECHNOLOGY EXPLAINED"}
      </div>

      <div
        style={{
          position: "absolute",
          top: 72,
          right: 110,
          color: COLORS.muted,
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      {scene.captions?.length ? (
        <AnimatedCaptions cues={scene.captions} bottom={92} fontSize={30} />
      ) : null}
    </div>
  );
};

export const SceneEngine: React.FC<SceneEngineProps> = ({scenes}) => {
  let from = 0;

  return (
    <>
      {scenes.map((scene, index) => {
        const startAt = from;
        from += scene.durationInFrames;

        return (
          <Sequence
            key={scene.id}
            from={startAt}
            durationInFrames={scene.durationInFrames}
            name={scene.title}
          >
            <SceneFrame scene={scene} index={index} />
          </Sequence>
        );
      })}
    </>
  );
};
