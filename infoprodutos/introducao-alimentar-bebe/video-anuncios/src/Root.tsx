import React from "react";
import { Composition } from "remotion";
import { FPS, H, W } from "./tema";
import { duracoes, VideoKit, VideoPanela, VideoSeguranca } from "./videos";

export const Root: React.FC = () => (
  <>
    <Composition id="Kit" component={VideoKit} durationInFrames={Math.ceil(duracoes.kit * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Panela" component={VideoPanela} durationInFrames={Math.ceil(duracoes.panela * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Seguranca" component={VideoSeguranca} durationInFrames={Math.ceil(duracoes.seguranca * FPS)} fps={FPS} width={W} height={H} />
  </>
);
