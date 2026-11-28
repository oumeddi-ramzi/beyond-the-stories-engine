import type {CaptionCue} from "../components/AnimatedCaptions";

export type SceneNode = {
  id: string;
  label: string;
  detail?: string;
  accent?: "yellow" | "blue" | "neutral";
};

export type SceneConnector = {
  from: string;
  to: string;
  label?: string;
  color?: string;
};

export type SceneDefinition = {
  id: string;
  title: string;
  eyebrow?: string;
  durationInFrames: number;
  visual: {
    kind: "flow-diagram";
    nodes: SceneNode[];
    connectors: SceneConnector[];
  };
  captions?: CaptionCue[];
  footer?: string;
};
