import type { CanvasPosition, WorkflowNodeDefinition } from "./types";

const COLUMN_WIDTH = 310;
const ROW_HEIGHT = 178;
const ORIGIN_X = 80;
const ORIGIN_Y = 360;

export function getNodePosition(definition: WorkflowNodeDefinition): CanvasPosition {
  return {
    x: ORIGIN_X + definition.column * COLUMN_WIDTH,
    y: ORIGIN_Y + definition.row * ROW_HEIGHT
  };
}

export function getChildNodePosition(parent: CanvasPosition, siblingIndex: number): CanvasPosition {
  return {
    x: parent.x + COLUMN_WIDTH,
    y: parent.y + siblingIndex * 132
  };
}
