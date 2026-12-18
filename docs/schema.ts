// Formal TypeScript schema reference for Bank Soal Trigonometri SMA (300 Soal)
// Runtime data files live in data/batch1.js .. data/batch5.js as:
//   window.TRIG_BANK_BATCHES = window.TRIG_BANK_BATCHES || {};
//   window.TRIG_BANK_BATCHES.batch1 = [ ... ];

export type CognitiveLevel = 'L1' | 'L2' | 'L3';
export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type GradeLevel = 'Kelas 10' | 'Kelas 11';
export type DiagramColor = 'indigo' | 'teal' | 'rose' | 'amber' | 'slate';

export interface RightTriangleDiagram {
  type: 'right-triangle';
  caption: string;
  vertices: [string, string, string]; // [rightAngleVertex, baseEndVertex, topVertex]
  rightAt: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  baseLength: number;
  heightLength: number;
  labels: { base?: string; height?: string; hypotenuse?: string };
  angles?: { atBaseEnd?: string; atTop?: string };
  altitude?: { footLabel?: string; lengthLabel?: string };
}

export interface GeneralTriangleDiagram {
  type: 'general-triangle';
  caption: string;
  vertices: [string, string, string]; // [bottomLeft (A), bottomRight (B), top (C)]
  sidesRatio: [number, number, number]; // [AB (c), BC (a), AC (b)] - must satisfy triangle inequality
  sideLabels: { AB?: string; BC?: string; AC?: string };
  angleLabels?: { A?: string; B?: string; C?: string };
  rightAngleAt?: 'A' | 'B' | 'C';
  altitudeFromC?: { footLabel?: string; lengthLabel?: string; showRightAngle?: boolean };
  circumcircle?: boolean;
  circumradiusLabel?: string;
  fill?: boolean;
}

export interface UnitCircleDiagram {
  type: 'unit-circle';
  caption: string;
  radiusLabel?: string;
  angles: Array<{
    deg: number;
    label: string;
    pointLabel?: string;
    color?: DiagramColor;
    showProjections?: boolean;
    xProjLabel?: string;
    yProjLabel?: string;
    showRightTriangle?: boolean;
  }>;
  showQuadrants?: boolean;
}

export interface TrigGraphDiagram {
  type: 'trig-graph';
  caption: string;
  xMin: number;
  xMax: number;
  xStep: number;
  xUnit: 'deg' | 'rad';
  yMin: number;
  yMax: number;
  yStep?: number;
  xAxisLabel?: string;
  yAxisLabel?: string;
  curves: Array<{
    fn: 'sin' | 'cos' | 'tan' | 'line';
    a: number;
    b: number;
    c: number;
    d: number;
    label?: string;
    color?: DiagramColor;
    dashed?: boolean;
  }>;
  highlights?: Array<{
    xDeg: number;
    y: number;
    label: string;
    labelPos?: 'top' | 'bottom' | 'left' | 'right' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  }>;
  midline?: number;
}

export interface ElevationDiagram {
  type: 'elevation';
  caption: string;
  scene:
    | 'tower-single'
    | 'tower-two-same-side'
    | 'tower-two-opposite'
    | 'flagpole-on-building'
    | 'cliff-ship-depression'
    | 'cliff-two-ships'
    | 'ladder-wall'
    | 'kite-balloon'
    | 'two-buildings'
    | 'plane-ground';
  observerHeight?: string;
  heightLabel?: string;
  upperHeightLabel?: string;
  distanceLabel?: string;
  distanceLabel2?: string;
  hypotenuseLabel?: string;
  angle1: string;
  angle2?: string;
  angle1Deg?: number;
  angle2Deg?: number;
  subjectLabel?: string;
  observerLabel?: string;
  observer2Label?: string;
}

export interface BearingDiagram {
  type: 'bearing';
  caption: string;
  points: Array<{ id: string; label?: string; x: number; y: number; showNorth?: boolean }>;
  segments: Array<{ from: string; to: string; label?: string; dashed?: boolean; color?: DiagramColor }>;
  bearings?: Array<{ at: string; to: string; angleLabel: string }>;
  angles?: Array<{ vertex: string; from: string; to: string; label: string }>;
}

export interface GeometryCanvasDiagram {
  type: 'geometry';
  caption: string;
  points: Array<{ id: string; x: number; y: number; label?: string; labelOffset?: [number, number]; dot?: boolean }>;
  polygons?: Array<{ points: string[]; fill?: string; stroke?: string; strokeWidth?: number }>;
  segments: Array<{
    from: string;
    to: string;
    label?: string;
    labelOffset?: [number, number];
    dashed?: boolean;
    color?: DiagramColor;
    arrow?: boolean;
  }>;
  circles?: Array<{ center: string; radius: number; dashed?: boolean; fill?: string; stroke?: string }>;
  arcs?: Array<{ center: string; radius: number; startDeg: number; endDeg: number; fill?: string; stroke?: string; sector?: boolean }>;
  angles?: Array<{ vertex: string; from: string; to: string; label?: string; radius?: number; rightAngle?: boolean; color?: DiagramColor }>;
  texts?: Array<{ x: number; y: number; text: string; color?: DiagramColor; size?: number; bold?: boolean }>;
}

export type DiagramSpec =
  | RightTriangleDiagram
  | GeneralTriangleDiagram
  | UnitCircleDiagram
  | TrigGraphDiagram
  | ElevationDiagram
  | BearingDiagram
  | GeometryCanvasDiagram;

export interface TrigQuestion {
  id: number;
  code: string;
  level: CognitiveLevel;
  cognitiveTag: string;
  topicId: number;
  topic: string;
  subtopic: string;
  grade: GradeLevel;
  indicator: string;
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
  hasDiagram: boolean;
  diagram?: DiagramSpec;
}
