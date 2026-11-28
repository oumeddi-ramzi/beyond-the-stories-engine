import React from "react";
import {Composition} from "remotion";
import {TechExplainer} from "./compositions/TechExplainer";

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
    </>
  );
};
