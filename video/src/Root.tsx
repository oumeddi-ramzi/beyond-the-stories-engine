import React from "react";
import {Composition} from "remotion";
import {TechExplainer} from "./compositions/TechExplainer";
import {SceneEngine, getSceneEngineDuration} from "./engine/SceneEngine";
import {sampleScenes} from "./data/sampleScenes";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TechExplainer"
        component={TechExplainer}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SceneEngineDemo"
        component={SceneEngine}
        durationInFrames={getSceneEngineDuration(sampleScenes)}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{scenes: sampleScenes}}
      />
    </>
  );
};
