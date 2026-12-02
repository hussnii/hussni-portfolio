import SpareFlowScene from "./SpareFlowScene";
import GoodHandsScene from "./GoodHandsScene";
import ZikirScene from "./ZikirScene";
import FoundBridgeScene from "./FoundBridgeScene";

/**
 * One identity per project, shared by the index preview, the expanded panel and
 * the case-study hero — so a project never looks like two different things.
 *
 * `note` is the honesty line shown with the plate: these are concept
 * compositions, never application screenshots.
 */
export const projectScenes = {
  spareflow: {
    Component: SpareFlowScene,
    name: "Stockroom at depth",
    note: "Illustrative 3D composition — not an application screenshot.",
  },
  "good-hands": {
    Component: GoodHandsScene,
    name: "Network of care",
    note: "Illustrative 3D composition — not an application screenshot.",
  },
  "zikir-counter": {
    Component: ZikirScene,
    name: "The centre",
    note: "Illustrative 3D composition — not a screenshot of the live app.",
  },
  foundbridge: {
    Component: FoundBridgeScene,
    name: "The globe",
    note: "Conceptual visualization — FoundBridge is in development. AI-assisted matching is planned, not implemented.",
  },
};

export function getProjectScene(id) {
  return projectScenes[id] ?? null;
}
