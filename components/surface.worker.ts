import { createSurface, surfaceClock } from "./planetSurface";

type Message = { canvas: OffscreenCanvas; size: number; moon?: string } | { running: boolean };

let running = true;
let clock: ReturnType<typeof surfaceClock> | undefined;

self.onmessage = async ({ data }: MessageEvent<Message>) => {
  if ("running" in data) {
    running = data.running;
    clock?.(running);
    return;
  }
  try {
    const render = await createSurface(data.canvas, data.size, data.moon);
    if (!render) throw new Error("Missing surface context");
    render(0);
    clock = surfaceClock(render);
    self.postMessage("ready");
    clock?.(running);
  } catch {
    self.postMessage("fallback");
  }
};
