import { createSky, type SkyState } from "./starRenderer";

let sky: ReturnType<typeof createSky>;
self.onmessage = ({ data }: MessageEvent<{
  canvas?: OffscreenCanvas;
  state: SkyState;
  burst: boolean;
}>) => {
  if (data.canvas) sky = createSky(data.canvas);
  sky.update(data.state, data.burst);
};
