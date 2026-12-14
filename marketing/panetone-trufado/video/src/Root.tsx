import React from "react";
import { Composition } from "remotion";
import { Anuncio } from "./Anuncio";
import { FPS, W, H, TOTAL } from "./tema";

export const Root: React.FC = () => (
  <Composition id="PanetoneTrufado" component={Anuncio} durationInFrames={TOTAL * FPS} fps={FPS} width={W} height={H} />
);
