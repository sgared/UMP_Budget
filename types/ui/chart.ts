/**
 * Chart and visualization types for data representation
 * Includes chart configurations, data structures, and styling options
 */

import { ReactNode } from 'react';

/**
 * Base chart props
 */
export interface BaseChartProps {
  /** Chart data */
  data: ChartData;
  /** Chart width */
  width?: number | string;
  /** Chart height */
  height?: number | string;
  /** Chart theme */
  theme?: ChartTheme;
  /** Chart title */
  title?: string;
  /** Chart subtitle */
  subtitle?: string;
  /** Animation configuration */
  animation?: AnimationConfig;
  /** Loading state */
  loading?: boolean;
  /** Error state */
  error?: string;
  /** Responsive behavior */
  responsive?: boolean;
}

/**
 * Chart data structure
 */
export interface ChartData {
  /** Data labels */
  labels: string[];
  /** Data series */
  datasets: ChartDataset[];
}

/**
 * Chart dataset
 */
export interface ChartDataset {
  /** Dataset label */
  label: string;
  /** Dataset data points */
  data: number[];
  /** Dataset colors */
  backgroundColor?: string | string[];
  /** Border colors */
  borderColor?: string | string[];
  /** Border width */
  borderWidth?: number;
  /** Fill area under line */
  fill?: boolean;
  /** Line tension (for line charts) */
  tension?: number;
  /** Point styles */
  pointStyle?: PointStyle;
  /** Hidden dataset */
  hidden?: boolean;
}

/**
 * Bar chart props
 */
export interface BarChartProps extends BaseChartProps {
  /** Chart orientation */
  orientation?: 'vertical' | 'horizontal';
  /** Bar thickness */
  barThickness?: number;
  /** Max bar thickness */
  maxBarThickness?: number;
  /** Bar percentage */
  barPercentage?: number;
  /** Category percentage */
  categoryPercentage?: number;
  /** Stacked bars */
  stacked?: boolean;
}

/**
 * Line chart props
 */
export interface LineChartProps extends BaseChartProps {
  /** Show points */
  showPoints?: boolean;
  /** Show line */
  showLine?: boolean;
  /** Smooth lines */
  smooth?: boolean;
  /** Area chart */
  area?: boolean;
  /** Stepped line */
  stepped?: boolean | 'before' | 'after' | 'middle';
}

/**
 * Pie chart props
 */
export interface PieChartProps extends BaseChartProps {
  /** Show legend */
  showLegend?: boolean;
  /** Legend position */
  legendPosition?: LegendPosition;
  /** Show values */
  showValues?: boolean;
  /** Value format */
  valueFormat?: ValueFormat;
  /** Cutout percentage (for doughnut) */
  cutout?: number;
  /** Start angle */
  startAngle?: number;
}

/**
 * Scatter chart props
 */
export interface ScatterChartProps extends BaseChartProps {
  /** Point size */
  pointSize?: number;
  /** Show trend line */
  showTrendLine?: boolean;
  /** X-axis configuration */
  xAxis?: AxisConfig;
  /** Y-axis configuration */
  yAxis?: AxisConfig;
}

/**
 * Bubble chart props
 */
export interface BubbleChartProps extends BaseChartProps {
  /** Bubble data points */
  bubbleData: BubbleDataPoint[];
  /** Min bubble size */
  minBubbleSize?: number;
  /** Max bubble size */
  maxBubbleSize?: number;
  /** Size field */
  sizeField?: string;
}

/**
 * Bubble data point
 */
export interface BubbleDataPoint {
  /** X coordinate */
  x: number;
  /** Y coordinate */
  y: number;
  /** Bubble size */
  r: number;
  /** Data label */
  label?: string;
}

/**
 * Heatmap chart props
 */
export interface HeatmapProps extends BaseChartProps {
  /** Heatmap data matrix */
  matrix: HeatmapData[][];
  /** Color scale */
  colorScale?: ColorScale;
  /** Cell size */
  cellSize?: number;
  /** Cell gap */
  cellGap?: number;
  /** Show values in cells */
  showValues?: boolean;
}

/**
 * Heatmap data point
 */
export interface HeatmapData {
  /** Row index */
  row: number;
  /** Column index */
  col: number;
  /** Data value */
  value: number;
  /** Cell label */
  label?: string;
}

/**
 * Treemap chart props
 */
export interface TreemapProps extends BaseChartProps {
  /** Treemap data */
  treeData: TreemapData[];
  /** Color scheme */
  colorScheme?: string[];
  /** Show labels */
  showLabels?: boolean;
  /** Tile method */
  tileMethod?: TileMethod;
}

/**
 * Treemap data structure
 */
export interface TreemapData {
  /** Node name */
  name: string;
  /** Node value */
  value: number;
  /** Node children */
  children?: TreemapData[];
  /** Node color */
  color?: string;
}

/**
 * Sankey diagram props
 */
export interface SankeyProps extends BaseChartProps {
  /** Sankey data */
  sankeyData: SankeyData;
  /** Node width */
  nodeWidth?: number;
  /** Node padding */
  nodePadding?: number;
  /** Link opacity */
  linkOpacity?: number;
}

/**
 * Sankey data structure
 */
export interface SankeyData {
  /** Nodes */
  nodes: SankeyNode[];
  /** Links */
  links: SankeyLink[];
}

/**
 * Sankey node
 */
export interface SankeyNode {
  /** Node ID */
  id: string;
  /** Node name */
  name: string;
  /** Node group */
  group?: string;
  /** Node color */
  color?: string;
}

/**
 * Sankey link
 */
export interface SankeyLink {
  /** Source node */
  source: string;
  /** Target node */
  target: string;
  /** Link value */
  value: number;
  /** Link color */
  color?: string;
}

/**
 * Chart configuration options
 */
export interface ChartConfig {
  /** Chart scales */
  scales?: ChartScales;
  /** Chart legend */
  legend?: LegendConfig;
  /** Chart tooltip */
  tooltip?: TooltipConfig;
  /** Chart plugins */
  plugins?: PluginConfig;
  /** Interaction options */
  interaction?: InteractionConfig;
}

/**
 * Chart scales configuration
 */
export interface ChartScales {
  /** X-axis scale */
  x?: AxisConfig;
  /** Y-axis scale */
  y?: AxisConfig;
  /** Additional scales */
  [key: string]: AxisConfig | undefined;
}

/**
 * Axis configuration
 */
export interface AxisConfig {
  /** Axis type */
  type?: AxisType;
  /** Axis position */
  position?: AxisPosition;
  /** Axis title */
  title?: AxisTitle;
  /** Tick configuration */
  ticks?: TickConfig;
  /** Grid configuration */
  grid?: GridConfig;
  /** Axis minimum value */
  min?: number;
  /** Axis maximum value */
  max?: number;
  /** Axis step size */
  stepSize?: number;
  /** Axis display */
  display?: boolean;
}

/**
 * Axis title configuration
 */
export interface AxisTitle {
  /** Title display */
  display: boolean;
  /** Title text */
  text: string;
  /** Title color */
  color?: string;
  /** Title font */
  font?: FontConfig;
}

/**
 * Tick configuration
 */
export interface TickConfig {
  /** Tick display */
  display?: boolean;
  /** Tick color */
  color?: string;
  /** Tick font */
  font?: FontConfig;
  /** Tick format callback */
  callback?: (value: any, index: number, values: any[]) => string;
  /** Max tick rotation */
  maxRotation?: number;
  /** Min tick rotation */
  minRotation?: number;
}

/**
 * Grid configuration
 */
export interface GridConfig {
  /** Grid display */
  display?: boolean;
  /** Grid color */
  color?: string;
  /** Grid line width */
  lineWidth?: number;
  /** Grid border dash */
  borderDash?: number[];
}

/**
 * Legend configuration
 */
export interface LegendConfig {
  /** Legend display */
  display?: boolean;
  /** Legend position */
  position?: LegendPosition;
  /** Legend align */
  align?: LegendAlign;
  /** Legend labels */
  labels?: LegendLabels;
  /** Legend click handler */
  onClick?: (event: any, legendItem: any) => void;
}

/**
 * Legend labels configuration
 */
export interface LegendLabels {
  /** Labels color */
  color?: string;
  /** Labels font */
  font?: FontConfig;
  /** Box width */
  boxWidth?: number;
  /** Box height */
  boxHeight?: number;
  /** Use point style */
  usePointStyle?: boolean;
}

/**
 * Tooltip configuration
 */
export interface TooltipConfig {
  /** Tooltip enabled */
  enabled?: boolean;
  /** Tooltip mode */
  mode?: TooltipMode;
  /** Tooltip intersect */
  intersect?: boolean;
  /** Tooltip position */
  position?: TooltipPosition;
  /** Tooltip callbacks */
  callbacks?: TooltipCallbacks;
  /** Tooltip appearance */
  appearance?: TooltipAppearance;
}

/**
 * Tooltip callbacks
 */
export interface TooltipCallbacks {
  /** Title callback */
  title?: (tooltipItems: any[]) => string | string[];
  /** Label callback */
  label?: (tooltipItem: any) => string | string[];
  /** Footer callback */
  footer?: (tooltipItems: any[]) => string | string[];
}

/**
 * Tooltip appearance
 */
export interface TooltipAppearance {
  /** Background color */
  backgroundColor?: string;
  /** Text color */
  titleColor?: string;
  /** Body color */
  bodyColor?: string;
  /** Border color */
  borderColor?: string;
  /** Border width */
  borderWidth?: number;
}

/**
 * Plugin configuration
 */
export interface PluginConfig {
  /** Title plugin */
  title?: TitlePlugin;
  /** Subtitle plugin */
  subtitle?: SubtitlePlugin;
  /** Datalabels plugin */
  datalabels?: DatalabelsPlugin;
}

/**
 * Title plugin configuration
 */
export interface TitlePlugin {
  /** Title display */
  display?: boolean;
  /** Title text */
  text?: string | string[];
  /** Title position */
  position?: 'top' | 'bottom';
  /** Title font */
  font?: FontConfig;
  /** Title color */
  color?: string;
}

/**
 * Subtitle plugin configuration
 */
export interface SubtitlePlugin {
  /** Subtitle display */
  display?: boolean;
  /** Subtitle text */
  text?: string | string[];
  /** Subtitle position */
  position?: 'top' | 'bottom';
  /** Subtitle font */
  font?: FontConfig;
  /** Subtitle color */
  color?: string;
}

/**
 * Datalabels plugin configuration
 */
export interface DatalabelsPlugin {
  /** Datalabels display */
  display?: boolean | ((context: any) => boolean);
  /** Label anchor */
  anchor?: DataLabelAnchor;
  /** Label align */
  align?: DataLabelAlign;
  /** Label color */
  color?: string;
  /** Label font */
  font?: FontConfig;
}

/**
 * Interaction configuration
 */
export interface InteractionConfig {
  /** Interaction mode */
  mode?: InteractionMode;
  /** Interaction intersect */
  intersect?: boolean;
  /** Interaction axis */
  axis?: 'x' | 'y' | 'xy';
}

/**
 * Animation configuration
 */
export interface AnimationConfig {
  /** Animation duration */
  duration?: number;
  /** Animation easing */
  easing?: AnimationEasing;
  /** Animation delay */
  delay?: number;
  /** Animation loop */
  loop?: boolean;
  /** Animation on complete callback */
  onComplete?: () => void;
}

/**
 * Font configuration
 */
export interface FontConfig {
  /** Font family */
  family?: string;
  /** Font size */
  size?: number;
  /** Font style */
  style?: FontStyle;
  /** Font weight */
  weight?: FontWeight;
  /** Line height */
  lineHeight?: number;
}

/**
 * Color scale configuration
 */
export interface ColorScale {
  /** Scale type */
  type: 'sequential' | 'diverging' | 'categorical';
  /** Scale colors */
  colors: string[];
  /** Scale domain */
  domain?: [number, number];
}

/**
 * Chart theme
 */
export interface ChartTheme {
  /** Primary color */
  primary?: string;
  /** Secondary color */
  secondary?: string;
  /** Background color */
  background?: string;
  /** Text color */
  text?: string;
  /** Grid color */
  grid?: string;
  /** Color palette */
  palette?: string[];
  /** Font family */
  fontFamily?: string;
}

/**
 * Type definitions for enums
 */

export type AxisType = 'linear' | 'logarithmic' | 'category' | 'time' | 'timeseries';

export type AxisPosition = 'top' | 'bottom' | 'left' | 'right' | 'center';

export type LegendPosition = 'top' | 'bottom' | 'left' | 'right' | 'chartArea';

export type LegendAlign = 'start' | 'center' | 'end';

export type TooltipMode = 'point' | 'nearest' | 'index' | 'dataset' | 'x' | 'y';

export type TooltipPosition = 'average' | 'nearest';

export type PointStyle = 'circle' | 'cross' | 'crossRot' | 'dash' | 'line' | 'rect' | 'rectRounded' | 'rectRot' | 'star' | 'triangle';

export type ValueFormat = 'percentage' | 'currency' | 'decimal' | 'integer';

export type TileMethod = 'binary' | 'squarify' | 'slice' | 'dice' | 'sliceDice';

export type DataLabelAnchor = 'center' | 'start' | 'end';

export type DataLabelAlign = 'center' | 'start' | 'end' | 'left' | 'right' | 'top' | 'bottom';

export type InteractionMode = 'point' | 'nearest' | 'index' | 'dataset' | 'x' | 'y';

export type AnimationEasing = 'linear' | 'easeInQuad' | 'easeOutQuad' | 'easeInOutQuad' | 'easeInCubic' | 'easeOutCubic' | 'easeInOutCubic' | 'easeInQuart' | 'easeOutQuart' | 'easeInOutQuart';

export type FontStyle = 'normal' | 'italic' | 'oblique';

export type FontWeight = 'normal' | 'bold' | 'lighter' | 'bolder' | number;