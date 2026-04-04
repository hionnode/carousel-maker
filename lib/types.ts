// ===== CORE ELEMENT TYPES =====

export type AccentColor =
  | 'teal'
  | 'orange'
  | 'purple'
  | 'green'
  | 'pink'
  | 'yellow'
  | 'blue';

export type FillStyle =
  | 'solid'
  | 'hachure'
  | 'cross-hatch'
  | 'dots'
  | 'dashed'
  | 'zigzag'
  | 'none';

export type IconName =
  | 'kubernetes'
  | 'docker'
  | 'aws-lambda'
  | 'aws-s3'
  | 'aws-ec2'
  | 'aws-ecs'
  | 'aws-cloudfront'
  | 'aws-api-gateway'
  | 'aws-dynamodb'
  | 'aws-rds'
  | 'aws-sqs'
  | 'aws-sns'
  | 'aws-iam'
  | 'aws-vpc'
  | 'github-actions'
  | 'argocd'
  | 'terraform'
  | 'prometheus'
  | 'grafana'
  | 'redis'
  | 'postgresql'
  | 'mongodb'
  | 'kafka'
  | 'neural-network'
  | 'llm'
  | 'agent'
  | 'cloud'
  | 'server'
  | 'database'
  | 'container'
  | 'lock'
  | 'check'
  | 'arrow-right'
  | 'arrow-down'
  | 'user'
  | 'globe'
  | 'gear'
  | 'lightning'
  | 'nginx'
  | 'helm';

export type FontSizeKey =
  | 'heroTitle'
  | 'slideTitle'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'small'
  | 'iconLabel';

// ===== PRIMITIVE ELEMENTS =====

export interface BaseElement {
  id: string;
  x: number;
  y: number;
}

export interface BoxElement extends BaseElement {
  type: 'box';
  width: number;
  height: number;
  label?: string;
  sublabel?: string;
  accentColor?: AccentColor;
  fillStyle?: FillStyle;
  cornerRadius?: number;
  dashed?: boolean;
}

export interface CircleElement extends BaseElement {
  type: 'circle';
  diameter: number;
  label?: string;
  accentColor?: AccentColor;
  fillStyle?: FillStyle;
}

export interface TextElement extends BaseElement {
  type: 'text';
  content: string;
  fontSize?: FontSizeKey;
  color?: string;
  align?: 'left' | 'center' | 'right';
  maxWidth?: number;
  bold?: boolean;
}

export interface ArrowElement extends BaseElement {
  type: 'arrow';
  toX: number;
  toY: number;
  label?: string;
  accentColor?: AccentColor;
  curved?: boolean;
  dashed?: boolean;
  bidirectional?: boolean;
}

export interface LineElement extends BaseElement {
  type: 'line';
  toX: number;
  toY: number;
  accentColor?: AccentColor;
  dashed?: boolean;
}

export interface IconElement extends BaseElement {
  type: 'icon';
  name: IconName;
  size?: 'small' | 'medium' | 'large';
  label?: string;
  accentColor?: AccentColor;
}

export interface GroupElement extends BaseElement {
  type: 'group';
  width: number;
  height: number;
  label?: string;
  accentColor?: AccentColor;
  dashed?: boolean;
  children: DiagramElement[];
}

export interface BulletListElement extends BaseElement {
  type: 'bulletList';
  items: Array<{
    text: string;
    icon?: IconName;
    accentColor?: AccentColor;
    checked?: boolean;
  }>;
  spacing?: number;
}

export interface MetricElement extends BaseElement {
  type: 'metric';
  value: string;
  label: string;
  accentColor?: AccentColor;
}

export interface DividerElement extends BaseElement {
  type: 'divider';
  width: number;
  style?: 'solid' | 'dashed' | 'dotted';
  accentColor?: AccentColor;
}

export type DiagramElement =
  | BoxElement
  | CircleElement
  | TextElement
  | ArrowElement
  | LineElement
  | IconElement
  | GroupElement
  | BulletListElement
  | MetricElement
  | DividerElement;

// ===== VISUALIZATION TYPES =====

export type VisualizationType =
  | 'title'
  | 'flow'
  | 'architecture'
  | 'sequence'
  | 'comparison'
  | 'hierarchy'
  | 'timeline'
  | 'list'
  | 'metrics'
  | 'conceptMap'
  | 'layers'
  | 'matrix'
  | 'cta';

// ===== SLIDE =====

export interface Slide {
  slideNumber: number;
  title: string;
  vizType: VisualizationType;
  elements: DiagramElement[];
  notes?: string;
  accentColor?: AccentColor;
}

// ===== FULL CAROUSEL DATA (API response) =====

export interface CarouselData {
  topic: string;
  slides: Slide[];
  linkedinPost: string;
  hashtags: string[];
  metadata: {
    slideCount: number;
    generatedAt: string;
    model: string;
  };
}

// ===== API REQUEST =====

export interface GenerateRequest {
  topic: string;
  slideCount?: number;
  style?: 'technical' | 'conceptual' | 'tutorial' | 'comparison';
  audience?: string;
}

// ===== ICON DEFINITION =====

export interface IconDefinition {
  name: IconName;
  paths: string[];
  viewBox: { width: number; height: number };
}
