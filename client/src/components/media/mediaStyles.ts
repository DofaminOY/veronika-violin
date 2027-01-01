import { type CSSProperties } from "react";
import {
  mediaDevices,
  framingFor,
  type MediaItem,
} from "../../../../shared/contentModel";

export function mediaStyles(item: MediaItem): CSSProperties {
  const vars: Record<string, string> = {};
  for (const device of mediaDevices) {
    const f = framingFor(item, device);
    vars["--media-fit-" + device] = f.fit;
    vars["--media-pos-" + device] = f.x + "% " + f.y + "%";
  }
  return vars as CSSProperties;
}
