import { c as createComponent } from './astro-component_CwprKKVs.mjs';
import { o as renderHead, p as renderSlot, r as renderTemplate, q as renderComponent } from './server_Dbxdsnw2.mjs';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { useRef, useEffect, useState, useCallback } from 'react';
import rough from 'roughjs';
import { jsPDF } from 'jspdf';
import JSZip from 'jszip';

const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Layout;
  const { title } = Astro2.props;
  return renderTemplate`<html lang="en" class="dark h-full"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title>${renderHead()}</head> <body class="min-h-full flex flex-col bg-gray-950 text-gray-100 font-sans antialiased"> ${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "/Users/chinmay/code/agency/carousel-maker/src/layouts/Layout.astro", void 0);

const SLIDE = {
  width: 1080,
  height: 1350
};
const SAFE_ZONE = {
  top: 80,
  left: 60,
  right: 60};
const COLORS = {
  bg: {
    primary: "#1a1a2e"},
  accent: {
    teal: "#00d9ff",
    orange: "#ff6b35",
    purple: "#a855f7",
    green: "#22c55e",
    pink: "#ec4899",
    yellow: "#fbbf24",
    blue: "#3b82f6"
  },
  fill: {
    teal: "#0e4d64",
    orange: "#5c2d0e",
    purple: "#3b1d6e",
    green: "#14532d",
    pink: "#5c1341",
    yellow: "#5c4813",
    blue: "#1e3a5f"
  },
  text: {
    primary: "#ffffff",
    secondary: "#a0aec0",
    muted: "#64748b"
  },
  slideNumber: "#64748b",
  progressDot: "#4a5568",
  progressDotActive: "#00d9ff"
};
const TYPOGRAPHY = {
  fontFamily: {
    handDrawn: "Caveat, cursive"},
  size: {
    heroTitle: 96,
    slideTitle: 64,
    subtitle: 48,
    body: 40,
    caption: 32,
    small: 28,
    iconLabel: 24
  },
  weight: {
    regular: "400",
    semibold: "600",
    bold: "700"
  },
  lineHeight: {
    normal: 1.4}
};
const ROUGH = {
  roughness: 0.8,
  bowing: 1,
  seed: 42,
  strokeWidth: {
    subtle: 0.5,
    default: 1.5,
    emphasis: 2.5,
    major: 3.5
  },
  fillWeight: 1.5,
  hachureAngle: -41,
  hachureGap: 6
};
const ARROW = {
  headLength: 16,
  headAngle: Math.PI / 6,
  strokeWidth: 2.5
};
const ICON = {
  small: 40,
  medium: 60,
  large: 80,
  strokeWidth: 2.5,
  roughness: 0.6
};
const FURNITURE = {
  slideNumber: {
    x: SLIDE.width - SAFE_ZONE.right,
    y: 50,
    fontSize: TYPOGRAPHY.size.small
  },
  progressDots: {
    y: SLIDE.height - 50,
    dotRadius: 6,
    dotGap: 20
  },
  titleBar: {
    y: SAFE_ZONE.top + 10,
    underlineGap: 8,
    underlineWidth: 120
  }
};

function wrapText(ctx, text, maxWidth, fontSize, fontFamily = TYPOGRAPHY.fontFamily.handDrawn, fontWeight = TYPOGRAPHY.weight.regular) {
  ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  const words = text.split(" ");
  const lines = [];
  let currentLine = "";
  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

const ICON_REGISTRY = {
  // === CONTAINER & ORCHESTRATION ===
  kubernetes: {
    name: "kubernetes",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Outer circle
      "M 50 5 A 45 45 0 1 1 49.99 5 Z",
      // 7-spoke helm wheel
      "M 50 5 L 50 25",
      "M 88 27 L 72 40",
      "M 97 62 L 75 58",
      "M 77 93 L 65 73",
      "M 23 93 L 35 73",
      "M 3 62 L 25 58",
      "M 12 27 L 28 40",
      // Inner circle
      "M 50 30 A 20 20 0 1 1 49.99 30 Z"
    ]
  },
  docker: {
    name: "docker",
    viewBox: { width: 100, height: 80 },
    paths: [
      // Whale body
      "M 15 45 Q 5 45 5 55 Q 5 70 25 70 L 80 70 Q 95 70 95 55 Q 95 45 85 42",
      // Whale tail
      "M 15 45 Q 10 35 5 30 Q 3 25 10 28 Q 15 30 15 45",
      // Container boxes on whale
      "M 25 30 L 40 30 L 40 45 L 25 45 Z",
      "M 42 30 L 57 30 L 57 45 L 42 45 Z",
      "M 59 30 L 74 30 L 74 45 L 59 45 Z",
      "M 34 15 L 49 15 L 49 28 L 34 28 Z",
      "M 51 15 L 66 15 L 66 28 L 51 28 Z",
      // Whale eye
      "M 82 52 A 3 3 0 1 1 81.99 52 Z"
    ]
  },
  helm: {
    name: "helm",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Ship's wheel
      "M 50 10 A 40 40 0 1 1 49.99 10 Z",
      "M 50 20 A 30 30 0 1 1 49.99 20 Z",
      // Spokes
      "M 50 10 L 50 20",
      "M 84 30 L 74 37",
      "M 90 50 L 80 50",
      "M 84 70 L 74 63",
      "M 50 90 L 50 80",
      "M 16 70 L 26 63",
      "M 10 50 L 20 50",
      "M 16 30 L 26 37"
    ]
  },
  // === AWS SERVICES ===
  "aws-lambda": {
    name: "aws-lambda",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Lambda symbol (triangle with λ)
      "M 50 10 L 90 85 L 10 85 Z",
      // Lambda letter
      "M 40 70 L 50 40 L 60 70",
      "M 35 55 L 55 55"
    ]
  },
  "aws-s3": {
    name: "aws-s3",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Bucket shape
      "M 20 20 L 80 20 L 75 85 L 25 85 Z",
      // Bucket bands
      "M 22 40 L 78 40",
      "M 23 60 L 77 60",
      // Handle
      "M 35 20 Q 35 8 50 8 Q 65 8 65 20"
    ]
  },
  "aws-ec2": {
    name: "aws-ec2",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Server box
      "M 15 15 L 85 15 L 85 85 L 15 85 Z",
      // Screen area
      "M 25 25 L 75 25 L 75 60 L 25 60 Z",
      // Status light
      "M 35 72 A 5 5 0 1 1 34.99 72 Z",
      // Power indicator
      "M 55 72 L 70 72"
    ]
  },
  "aws-ecs": {
    name: "aws-ecs",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Grid of containers
      "M 10 10 L 45 10 L 45 45 L 10 45 Z",
      "M 55 10 L 90 10 L 90 45 L 55 45 Z",
      "M 10 55 L 45 55 L 45 90 L 10 90 Z",
      "M 55 55 L 90 55 L 90 90 L 55 90 Z",
      // Container lines
      "M 15 28 L 40 28",
      "M 60 28 L 85 28",
      "M 15 73 L 40 73",
      "M 60 73 L 85 73"
    ]
  },
  "aws-cloudfront": {
    name: "aws-cloudfront",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Globe
      "M 50 10 A 40 40 0 1 1 49.99 10 Z",
      // Equator
      "M 10 50 Q 30 35 50 35 Q 70 35 90 50",
      "M 10 50 Q 30 65 50 65 Q 70 65 90 50",
      // Meridian
      "M 50 10 Q 35 30 35 50 Q 35 70 50 90",
      "M 50 10 Q 65 30 65 50 Q 65 70 50 90",
      // Radiating dots (edge locations)
      "M 15 25 A 3 3 0 1 1 14.99 25 Z",
      "M 85 25 A 3 3 0 1 1 84.99 25 Z",
      "M 85 75 A 3 3 0 1 1 84.99 75 Z",
      "M 15 75 A 3 3 0 1 1 14.99 75 Z"
    ]
  },
  "aws-api-gateway": {
    name: "aws-api-gateway",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Gate columns
      "M 25 15 L 25 85",
      "M 75 15 L 75 85",
      // Gate arch
      "M 25 15 Q 50 0 75 15",
      // Horizontal bars
      "M 25 40 L 75 40",
      "M 25 60 L 75 60",
      // Arrow through
      "M 5 50 L 95 50",
      "M 85 42 L 95 50 L 85 58"
    ]
  },
  "aws-dynamodb": {
    name: "aws-dynamodb",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Database cylinder
      "M 20 25 Q 20 15 50 15 Q 80 15 80 25",
      "M 20 25 L 20 75",
      "M 80 25 L 80 75",
      "M 20 75 Q 20 85 50 85 Q 80 85 80 75",
      // Top ellipse
      "M 20 25 Q 20 35 50 35 Q 80 35 80 25",
      // Middle line
      "M 20 50 Q 20 60 50 60 Q 80 60 80 50"
    ]
  },
  "aws-rds": {
    name: "aws-rds",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Database cylinder
      "M 20 25 Q 20 15 50 15 Q 80 15 80 25",
      "M 20 25 L 20 75",
      "M 80 25 L 80 75",
      "M 20 75 Q 20 85 50 85 Q 80 85 80 75",
      "M 20 25 Q 20 35 50 35 Q 80 35 80 25",
      // Sync arrow
      "M 85 40 Q 95 50 85 60",
      "M 83 55 L 85 60 L 90 58"
    ]
  },
  "aws-sqs": {
    name: "aws-sqs",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Stacked messages/envelopes
      "M 15 25 L 85 25 L 85 55 L 15 55 Z",
      "M 15 25 L 50 42 L 85 25",
      // Second envelope behind
      "M 20 15 L 80 15 L 80 20",
      "M 20 15 L 20 20",
      // Queue arrow
      "M 30 70 L 70 70",
      "M 62 63 L 70 70 L 62 77"
    ]
  },
  "aws-sns": {
    name: "aws-sns",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Megaphone body
      "M 15 35 L 15 65 L 35 65 L 70 80 L 70 20 L 35 35 Z",
      // Sound waves
      "M 78 35 Q 88 50 78 65",
      "M 85 25 Q 98 50 85 75"
    ]
  },
  "aws-iam": {
    name: "aws-iam",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Person head
      "M 50 30 A 15 15 0 1 1 49.99 30 Z",
      // Person body
      "M 25 90 Q 25 60 50 55 Q 75 60 75 90",
      // Shield overlay
      "M 60 45 L 85 55 L 85 75 Q 85 90 72 95 Q 60 100 60 95 L 60 45",
      // Check on shield
      "M 67 65 L 73 73 L 82 60"
    ]
  },
  "aws-vpc": {
    name: "aws-vpc",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Dashed boundary rectangle (outer)
      "M 10 10 L 45 10",
      "M 55 10 L 90 10",
      "M 90 10 L 90 45",
      "M 90 55 L 90 90",
      "M 90 90 L 55 90",
      "M 45 90 L 10 90",
      "M 10 90 L 10 55",
      "M 10 45 L 10 10",
      // Cloud inside
      "M 35 55 Q 30 40 45 38 Q 50 30 60 35 Q 70 32 72 45 Q 78 48 72 55 Z"
    ]
  },
  // === CI/CD TOOLS ===
  "github-actions": {
    name: "github-actions",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Play button circle
      "M 50 10 A 40 40 0 1 1 49.99 10 Z",
      // Play triangle
      "M 38 30 L 72 50 L 38 70 Z",
      // Gear teeth around (simplified)
      "M 50 2 L 53 10 L 47 10 Z",
      "M 50 98 L 53 90 L 47 90 Z",
      "M 2 50 L 10 53 L 10 47 Z",
      "M 98 50 L 90 53 L 90 47 Z"
    ]
  },
  argocd: {
    name: "argocd",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Bullseye target
      "M 65 50 A 25 25 0 1 1 64.99 50 Z",
      "M 55 50 A 15 15 0 1 1 54.99 50 Z",
      "M 47 50 A 7 7 0 1 1 46.99 50 Z",
      // Arrow hitting target
      "M 5 10 L 43 48",
      "M 5 10 L 15 12",
      "M 5 10 L 7 20"
    ]
  },
  terraform: {
    name: "terraform",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Three parallelograms forming T-shape
      "M 38 5 L 62 18 L 62 48 L 38 35 Z",
      "M 38 40 L 62 53 L 62 83 L 38 70 Z",
      "M 65 18 L 89 31 L 89 61 L 65 48 Z"
    ]
  },
  // === MONITORING ===
  prometheus: {
    name: "prometheus",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Flame/torch shape
      "M 50 8 Q 60 25 55 35 Q 65 30 60 45 Q 70 40 65 55 L 55 55 Q 55 45 50 40 Q 45 45 45 55 L 35 55 Q 30 40 40 45 Q 35 30 45 35 Q 40 25 50 8",
      // Base
      "M 30 60 L 70 60 L 70 70 L 30 70 Z",
      "M 25 72 L 75 72 L 75 82 L 25 82 Z",
      "M 30 84 L 70 84 L 70 94 L 30 94 Z"
    ]
  },
  grafana: {
    name: "grafana",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Dashboard frame
      "M 10 10 L 90 10 L 90 90 L 10 90 Z",
      // Chart line
      "M 20 65 L 35 45 L 50 55 L 65 30 L 80 40",
      // Grid lines
      "M 10 35 L 90 35",
      "M 10 60 L 90 60",
      "M 35 10 L 35 90",
      "M 60 10 L 60 90"
    ]
  },
  // === DATABASES & INFRA ===
  redis: {
    name: "redis",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Diamond shape
      "M 50 10 L 90 50 L 50 90 L 10 50 Z",
      // Lightning bolt inside
      "M 55 28 L 42 50 L 55 50 L 45 72"
    ]
  },
  postgresql: {
    name: "postgresql",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Elephant head (simplified)
      "M 50 15 Q 75 15 80 35 Q 85 55 70 65 L 70 85",
      "M 50 15 Q 25 15 20 35 Q 15 55 30 65 L 30 85",
      // Trunk
      "M 30 85 Q 50 95 70 85",
      // Ear
      "M 75 30 Q 85 25 80 35",
      // Eye
      "M 55 35 A 4 4 0 1 1 54.99 35 Z",
      // Tusk
      "M 38 55 Q 35 65 40 70"
    ]
  },
  mongodb: {
    name: "mongodb",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Leaf shape
      "M 50 8 Q 30 30 30 55 Q 30 80 50 92 Q 70 80 70 55 Q 70 30 50 8",
      // Leaf vein
      "M 50 20 L 50 85"
    ]
  },
  kafka: {
    name: "kafka",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Stream lines (parallel flowing)
      "M 10 25 Q 30 15 50 25 Q 70 35 90 25",
      "M 10 45 Q 30 35 50 45 Q 70 55 90 45",
      "M 10 65 Q 30 55 50 65 Q 70 75 90 65",
      // Arrow heads
      "M 82 20 L 90 25 L 82 30",
      "M 82 40 L 90 45 L 82 50",
      "M 82 60 L 90 65 L 82 70"
    ]
  },
  nginx: {
    name: "nginx",
    viewBox: { width: 100, height: 100 },
    paths: [
      // N shape
      "M 20 80 L 20 20 L 80 80 L 80 20",
      // Box around it
      "M 10 10 L 90 10 L 90 90 L 10 90 Z"
    ]
  },
  // === AI/ML ===
  "neural-network": {
    name: "neural-network",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Layer 1 nodes
      "M 15 25 A 8 8 0 1 1 14.99 25 Z",
      "M 15 50 A 8 8 0 1 1 14.99 50 Z",
      "M 15 75 A 8 8 0 1 1 14.99 75 Z",
      // Layer 2 nodes
      "M 50 20 A 8 8 0 1 1 49.99 20 Z",
      "M 50 50 A 8 8 0 1 1 49.99 50 Z",
      "M 50 80 A 8 8 0 1 1 49.99 80 Z",
      // Layer 3 nodes
      "M 85 35 A 8 8 0 1 1 84.99 35 Z",
      "M 85 65 A 8 8 0 1 1 84.99 65 Z",
      // Connections L1->L2
      "M 23 25 L 42 20",
      "M 23 25 L 42 50",
      "M 23 25 L 42 80",
      "M 23 50 L 42 20",
      "M 23 50 L 42 50",
      "M 23 50 L 42 80",
      "M 23 75 L 42 20",
      "M 23 75 L 42 50",
      "M 23 75 L 42 80",
      // Connections L2->L3
      "M 58 20 L 77 35",
      "M 58 20 L 77 65",
      "M 58 50 L 77 35",
      "M 58 50 L 77 65",
      "M 58 80 L 77 35",
      "M 58 80 L 77 65"
    ]
  },
  llm: {
    name: "llm",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Brain/core circle
      "M 50 25 A 25 25 0 1 1 49.99 25 Z",
      // Radiating connections
      "M 50 25 L 50 5",
      "M 73 35 L 90 20",
      "M 75 50 L 95 50",
      "M 73 65 L 90 80",
      "M 50 75 L 50 95",
      "M 27 65 L 10 80",
      "M 25 50 L 5 50",
      "M 27 35 L 10 20",
      // Small endpoint dots
      "M 50 5 A 3 3 0 1 1 49.99 5 Z",
      "M 90 20 A 3 3 0 1 1 89.99 20 Z",
      "M 95 50 A 3 3 0 1 1 94.99 50 Z",
      "M 90 80 A 3 3 0 1 1 89.99 80 Z",
      "M 50 95 A 3 3 0 1 1 49.99 95 Z",
      "M 10 80 A 3 3 0 1 1 9.99 80 Z",
      "M 5 50 A 3 3 0 1 1 4.99 50 Z",
      "M 10 20 A 3 3 0 1 1 9.99 20 Z"
    ]
  },
  agent: {
    name: "agent",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Robot head
      "M 25 25 L 75 25 L 75 55 L 25 55 Z",
      // Antenna
      "M 50 25 L 50 10",
      "M 50 10 A 5 5 0 1 1 49.99 10 Z",
      // Eyes
      "M 38 38 A 5 5 0 1 1 37.99 38 Z",
      "M 62 38 A 5 5 0 1 1 61.99 38 Z",
      // Mouth
      "M 38 48 L 62 48",
      // Body
      "M 30 58 L 70 58 L 70 85 L 30 85 Z",
      // Arms
      "M 30 65 L 15 75",
      "M 70 65 L 85 75"
    ]
  },
  // === GENERIC ===
  cloud: {
    name: "cloud",
    viewBox: { width: 100, height: 80 },
    paths: [
      "M 20 55 Q 5 55 5 42 Q 5 30 18 28 Q 20 15 35 12 Q 50 8 58 18 Q 65 10 78 15 Q 90 20 90 35 Q 95 38 95 45 Q 95 55 82 55 Z"
    ]
  },
  server: {
    name: "server",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Rack
      "M 20 10 L 80 10 L 80 90 L 20 90 Z",
      // Shelves
      "M 20 35 L 80 35",
      "M 20 60 L 80 60",
      // LEDs
      "M 30 22 A 3 3 0 1 1 29.99 22 Z",
      "M 30 47 A 3 3 0 1 1 29.99 47 Z",
      "M 30 72 A 3 3 0 1 1 29.99 72 Z",
      // Drive slots
      "M 45 17 L 70 17 L 70 28 L 45 28 Z",
      "M 45 42 L 70 42 L 70 53 L 45 53 Z"
    ]
  },
  database: {
    name: "database",
    viewBox: { width: 100, height: 100 },
    paths: [
      "M 20 25 Q 20 15 50 15 Q 80 15 80 25",
      "M 20 25 L 20 75",
      "M 80 25 L 80 75",
      "M 20 75 Q 20 85 50 85 Q 80 85 80 75",
      "M 20 25 Q 20 35 50 35 Q 80 35 80 25"
    ]
  },
  container: {
    name: "container",
    viewBox: { width: 100, height: 100 },
    paths: [
      "M 15 15 L 85 15 L 85 85 L 15 85 Z",
      "M 15 35 L 85 35",
      "M 15 55 L 85 55",
      "M 15 75 L 85 75"
    ]
  },
  lock: {
    name: "lock",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Lock body
      "M 20 45 L 80 45 L 80 90 L 20 90 Z",
      // Shackle
      "M 30 45 L 30 30 Q 30 10 50 10 Q 70 10 70 30 L 70 45",
      // Keyhole
      "M 50 62 A 7 7 0 1 1 49.99 62 Z",
      "M 47 68 L 53 68 L 52 80 L 48 80 Z"
    ]
  },
  check: {
    name: "check",
    viewBox: { width: 100, height: 100 },
    paths: [
      "M 50 10 A 40 40 0 1 1 49.99 10 Z",
      "M 28 50 L 43 65 L 72 35"
    ]
  },
  "arrow-right": {
    name: "arrow-right",
    viewBox: { width: 100, height: 60 },
    paths: [
      "M 10 30 L 75 30",
      "M 65 15 L 85 30 L 65 45"
    ]
  },
  "arrow-down": {
    name: "arrow-down",
    viewBox: { width: 60, height: 100 },
    paths: [
      "M 30 10 L 30 75",
      "M 15 65 L 30 85 L 45 65"
    ]
  },
  user: {
    name: "user",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Head
      "M 50 35 A 15 15 0 1 1 49.99 35 Z",
      // Body
      "M 20 90 Q 20 60 50 55 Q 80 60 80 90"
    ]
  },
  globe: {
    name: "globe",
    viewBox: { width: 100, height: 100 },
    paths: [
      "M 50 10 A 40 40 0 1 1 49.99 10 Z",
      // Horizontal line
      "M 10 50 L 90 50",
      // Vertical meridian
      "M 50 10 Q 30 30 30 50 Q 30 70 50 90",
      "M 50 10 Q 70 30 70 50 Q 70 70 50 90"
    ]
  },
  gear: {
    name: "gear",
    viewBox: { width: 100, height: 100 },
    paths: [
      // Inner circle
      "M 50 30 A 20 20 0 1 1 49.99 30 Z",
      // Gear teeth
      "M 46 10 L 54 10 L 56 20 L 44 20 Z",
      "M 46 90 L 54 90 L 56 80 L 44 80 Z",
      "M 10 46 L 10 54 L 20 56 L 20 44 Z",
      "M 90 46 L 90 54 L 80 56 L 80 44 Z",
      "M 22 18 L 28 24 L 20 32 L 14 26 Z",
      "M 78 18 L 72 24 L 80 32 L 86 26 Z",
      "M 22 82 L 28 76 L 20 68 L 14 74 Z",
      "M 78 82 L 72 76 L 80 68 L 86 74 Z"
    ]
  },
  lightning: {
    name: "lightning",
    viewBox: { width: 100, height: 100 },
    paths: [
      "M 55 5 L 25 50 L 48 50 L 40 95 L 75 45 L 52 45 Z"
    ]
  }
};

function transformSvgPath(path, tx, ty, sx, sy) {
  return path.replace(
    /([MLQCAZ])\s*([\d\s.,e+-]*)/gi,
    (_, cmd, coords) => {
      const upper = cmd.toUpperCase();
      if (upper === "Z") return "Z";
      const nums = coords.trim().split(/[\s,]+/).map(Number);
      if (upper === "A") {
        const transformed2 = [];
        for (let i = 0; i < nums.length; i += 7) {
          transformed2.push(
            nums[i] * sx,
            // rx
            nums[i + 1] * sy,
            // ry
            nums[i + 2],
            // x-rotation (unchanged)
            nums[i + 3],
            // large-arc-flag
            nums[i + 4],
            // sweep-flag
            nums[i + 5] * sx + tx,
            // x
            nums[i + 6] * sy + ty
            // y
          );
        }
        return `${cmd} ${transformed2.join(" ")}`;
      }
      const transformed = [];
      for (let i = 0; i < nums.length; i += 2) {
        transformed.push(nums[i] * sx + tx, nums[i + 1] * sy + ty);
      }
      return `${cmd} ${transformed.join(" ")}`;
    }
  );
}
function renderIcon(rc, ctx, element) {
  const def = ICON_REGISTRY[element.name];
  if (!def) {
    rc.circle(element.x + 30, element.y + 30, 60, {
      stroke: COLORS.text.muted,
      strokeWidth: ICON.strokeWidth,
      roughness: ICON.roughness,
      fill: "none"
    });
    ctx.font = `${TYPOGRAPHY.weight.bold} 32px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", element.x + 30, element.y + 30);
    return;
  }
  const size = ICON[element.size || "medium"];
  const sx = size / def.viewBox.width;
  const sy = size / def.viewBox.height;
  const accentColor = element.accentColor || "teal";
  for (const pathStr of def.paths) {
    const transformed = transformSvgPath(pathStr, element.x, element.y, sx, sy);
    rc.path(transformed, {
      stroke: COLORS.accent[accentColor],
      strokeWidth: ICON.strokeWidth,
      roughness: ICON.roughness,
      fill: "none",
      seed: ROUGH.seed
    });
  }
  if (element.label) {
    ctx.font = `${TYPOGRAPHY.weight.regular} ${TYPOGRAPHY.size.iconLabel}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.secondary;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(element.label, element.x + size / 2, element.y + size + 8);
  }
}

function getStrokeColor(accentColor) {
  return COLORS.accent[accentColor || "teal"] || COLORS.accent.teal;
}
function getFillColor(accentColor) {
  return COLORS.fill[accentColor || "teal"] || COLORS.fill.teal;
}
function getRoughFillStyle(fillStyle) {
  if (!fillStyle || fillStyle === "none") return "solid";
  return fillStyle;
}
function renderBox(rc, ctx, el) {
  const stroke = getStrokeColor(el.accentColor);
  const fill = getFillColor(el.accentColor);
  const options = {
    stroke,
    strokeWidth: ROUGH.strokeWidth.emphasis,
    roughness: ROUGH.roughness,
    bowing: ROUGH.bowing,
    seed: ROUGH.seed
  };
  if (el.fillStyle && el.fillStyle !== "none") {
    options.fill = fill;
    options.fillStyle = getRoughFillStyle(el.fillStyle);
    options.fillWeight = ROUGH.fillWeight;
    options.hachureAngle = ROUGH.hachureAngle;
    options.hachureGap = ROUGH.hachureGap;
  }
  if (el.dashed) {
    options.strokeLineDash = [8, 6];
  }
  rc.rectangle(el.x, el.y, el.width, el.height, options);
  if (el.label) {
    const fontSize = el.height > 80 ? TYPOGRAPHY.size.body : TYPOGRAPHY.size.caption;
    const lines = wrapText(ctx, el.label, el.width - 20, fontSize);
    ctx.font = `${TYPOGRAPHY.weight.semibold} ${fontSize}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.primary;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lineHeight = fontSize * TYPOGRAPHY.lineHeight.normal;
    const totalHeight = lines.length * lineHeight;
    const startY = el.y + (el.height - totalHeight) / 2 + lineHeight / 2;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], el.x + el.width / 2, startY + i * lineHeight);
    }
  }
  if (el.sublabel) {
    const fontSize = TYPOGRAPHY.size.caption;
    ctx.font = `${TYPOGRAPHY.weight.regular} ${fontSize}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.secondary;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(el.sublabel, el.x + el.width / 2, el.y + el.height + 4);
  }
}
function renderCircle(rc, ctx, el) {
  const stroke = getStrokeColor(el.accentColor);
  const fill = getFillColor(el.accentColor);
  const options = {
    stroke,
    strokeWidth: ROUGH.strokeWidth.emphasis,
    roughness: ROUGH.roughness,
    bowing: ROUGH.bowing,
    seed: ROUGH.seed
  };
  if (el.fillStyle && el.fillStyle !== "none") {
    options.fill = fill;
    options.fillStyle = getRoughFillStyle(el.fillStyle);
    options.fillWeight = ROUGH.fillWeight;
    options.hachureAngle = ROUGH.hachureAngle;
    options.hachureGap = ROUGH.hachureGap;
  }
  const cx = el.x + el.diameter / 2;
  const cy = el.y + el.diameter / 2;
  rc.circle(cx, cy, el.diameter, options);
  if (el.label) {
    const fontSize = el.diameter > 80 ? TYPOGRAPHY.size.body : TYPOGRAPHY.size.caption;
    ctx.font = `${TYPOGRAPHY.weight.semibold} ${fontSize}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.primary;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(el.label, cx, cy);
  }
}
function renderText(ctx, el) {
  const fontSize = TYPOGRAPHY.size[el.fontSize || "body"];
  const weight = el.bold ? TYPOGRAPHY.weight.bold : TYPOGRAPHY.weight.regular;
  ctx.font = `${weight} ${fontSize}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
  ctx.fillStyle = el.color || COLORS.text.primary;
  ctx.textAlign = el.align || "left";
  ctx.textBaseline = "top";
  const maxWidth = el.maxWidth || 900;
  const lines = wrapText(ctx, el.content, maxWidth, fontSize, TYPOGRAPHY.fontFamily.handDrawn, weight);
  const lineHeight = fontSize * TYPOGRAPHY.lineHeight.normal;
  for (let i = 0; i < lines.length; i++) {
    let drawX = el.x;
    if (el.align === "center") drawX = el.x + maxWidth / 2;
    else if (el.align === "right") drawX = el.x + maxWidth;
    ctx.fillText(lines[i], drawX, el.y + i * lineHeight);
  }
}
function renderArrow(rc, ctx, el) {
  const stroke = getStrokeColor(el.accentColor);
  const options = {
    stroke,
    strokeWidth: ARROW.strokeWidth,
    roughness: ROUGH.roughness,
    bowing: ROUGH.bowing,
    seed: ROUGH.seed
  };
  if (el.dashed) {
    options.strokeLineDash = [8, 6];
  }
  if (el.curved) {
    const mx = (el.x + el.toX) / 2;
    const my = (el.y + el.toY) / 2;
    const dx = el.toX - el.x;
    const dy = el.toY - el.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const offset = len * 0.2;
    const cpX = mx - dy / len * offset;
    const cpY = my + dx / len * offset;
    rc.curve(
      [[el.x, el.y], [cpX, cpY], [el.toX, el.toY]],
      options
    );
  } else {
    rc.line(el.x, el.y, el.toX, el.toY, options);
  }
  const angle = Math.atan2(el.toY - el.y, el.toX - el.x);
  const hl = ARROW.headLength;
  const ha = ARROW.headAngle;
  rc.polygon(
    [
      [el.toX, el.toY],
      [el.toX - hl * Math.cos(angle - ha), el.toY - hl * Math.sin(angle - ha)],
      [el.toX - hl * Math.cos(angle + ha), el.toY - hl * Math.sin(angle + ha)]
    ],
    { stroke, fill: stroke, fillStyle: "solid", strokeWidth: 1.5, roughness: 0.3, seed: ROUGH.seed }
  );
  if (el.bidirectional) {
    const rAngle = angle + Math.PI;
    rc.polygon(
      [
        [el.x, el.y],
        [el.x - hl * Math.cos(rAngle - ha), el.y - hl * Math.sin(rAngle - ha)],
        [el.x - hl * Math.cos(rAngle + ha), el.y - hl * Math.sin(rAngle + ha)]
      ],
      { stroke, fill: stroke, fillStyle: "solid", strokeWidth: 1.5, roughness: 0.3, seed: ROUGH.seed }
    );
  }
  if (el.label) {
    const mx = (el.x + el.toX) / 2;
    const my = (el.y + el.toY) / 2;
    ctx.font = `${TYPOGRAPHY.weight.regular} ${TYPOGRAPHY.size.caption}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.secondary;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(el.label, mx, my - 8);
  }
}
function renderLine(rc, el) {
  const stroke = getStrokeColor(el.accentColor);
  const options = {
    stroke,
    strokeWidth: ROUGH.strokeWidth.default,
    roughness: ROUGH.roughness,
    seed: ROUGH.seed
  };
  if (el.dashed) {
    options.strokeLineDash = [8, 6];
  }
  rc.line(el.x, el.y, el.toX, el.toY, options);
}
function renderGroup(rc, ctx, el) {
  rc.rectangle(el.x, el.y, el.width, el.height, {
    stroke: getStrokeColor(el.accentColor),
    strokeWidth: ROUGH.strokeWidth.subtle,
    roughness: ROUGH.roughness,
    fill: "none",
    strokeLineDash: el.dashed !== false ? [8, 6] : void 0,
    seed: ROUGH.seed
  });
  if (el.label) {
    ctx.font = `${TYPOGRAPHY.weight.semibold} ${TYPOGRAPHY.size.caption}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
    ctx.fillStyle = COLORS.text.secondary;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(el.label, el.x + 10, el.y - 4);
  }
  for (const child of el.children) {
    renderElement(rc, ctx, child);
  }
}
function renderBulletList(rc, ctx, el) {
  const spacing = el.spacing || 56;
  const bulletSize = 10;
  for (let i = 0; i < el.items.length; i++) {
    const item = el.items[i];
    const itemY = el.y + i * spacing;
    const color = getStrokeColor(item.accentColor);
    if (item.icon) {
      renderIcon(rc, ctx, {
        id: `${el.id}-bullet-${i}`,
        name: item.icon,
        x: el.x,
        y: itemY - ICON.small / 2 + 10,
        size: "small",
        accentColor: item.accentColor
      });
      ctx.font = `${TYPOGRAPHY.weight.regular} ${TYPOGRAPHY.size.body}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
      ctx.fillStyle = COLORS.text.primary;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(item.text, el.x + ICON.small + 16, itemY + 10);
    } else if (item.checked !== void 0) {
      rc.rectangle(el.x, itemY, 28, 28, {
        stroke: color,
        strokeWidth: 2,
        roughness: ROUGH.roughness,
        fill: item.checked ? color : "none",
        fillStyle: "solid",
        seed: ROUGH.seed + i
      });
      if (item.checked) {
        rc.line(el.x + 5, itemY + 14, el.x + 11, itemY + 22, {
          stroke: COLORS.text.primary,
          strokeWidth: 2.5,
          roughness: 0.4,
          seed: ROUGH.seed
        });
        rc.line(el.x + 11, itemY + 22, el.x + 23, itemY + 6, {
          stroke: COLORS.text.primary,
          strokeWidth: 2.5,
          roughness: 0.4,
          seed: ROUGH.seed
        });
      }
      ctx.font = `${TYPOGRAPHY.weight.regular} ${TYPOGRAPHY.size.body}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
      ctx.fillStyle = COLORS.text.primary;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(item.text, el.x + 44, itemY + 14);
    } else {
      rc.circle(el.x + bulletSize / 2, itemY + 12, bulletSize, {
        stroke: color,
        fill: color,
        fillStyle: "solid",
        strokeWidth: 1,
        roughness: 0.5,
        seed: ROUGH.seed + i
      });
      ctx.font = `${TYPOGRAPHY.weight.regular} ${TYPOGRAPHY.size.body}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
      ctx.fillStyle = COLORS.text.primary;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(item.text, el.x + bulletSize + 16, itemY + 12);
    }
  }
}
function renderMetric(rc, ctx, el) {
  const color = getStrokeColor(el.accentColor);
  ctx.font = `${TYPOGRAPHY.weight.bold} ${TYPOGRAPHY.size.heroTitle}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(el.value, el.x, el.y);
  ctx.font = `${TYPOGRAPHY.weight.regular} ${TYPOGRAPHY.size.body}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
  ctx.fillStyle = COLORS.text.secondary;
  ctx.textBaseline = "top";
  ctx.fillText(el.label, el.x, el.y + 50);
}
function renderDivider(rc, el) {
  const stroke = getStrokeColor(el.accentColor);
  const options = {
    stroke,
    strokeWidth: ROUGH.strokeWidth.subtle,
    roughness: ROUGH.roughness,
    seed: ROUGH.seed
  };
  if (el.style === "dashed") {
    options.strokeLineDash = [12, 8];
  } else if (el.style === "dotted") {
    options.strokeLineDash = [3, 6];
  }
  rc.line(el.x, el.y, el.x + el.width, el.y, options);
}
function renderElement(rc, ctx, element) {
  switch (element.type) {
    case "box":
      renderBox(rc, ctx, element);
      break;
    case "circle":
      renderCircle(rc, ctx, element);
      break;
    case "text":
      renderText(ctx, element);
      break;
    case "arrow":
      renderArrow(rc, ctx, element);
      break;
    case "line":
      renderLine(rc, element);
      break;
    case "icon":
      renderIcon(rc, ctx, element);
      break;
    case "group":
      renderGroup(rc, ctx, element);
      break;
    case "bulletList":
      renderBulletList(rc, ctx, element);
      break;
    case "metric":
      renderMetric(rc, ctx, element);
      break;
    case "divider":
      renderDivider(rc, element);
      break;
  }
}

function renderSlide(slide, canvas, totalSlides) {
  canvas.width = SLIDE.width;
  canvas.height = SLIDE.height;
  const ctx = canvas.getContext("2d");
  const rc = rough.canvas(canvas);
  ctx.fillStyle = COLORS.bg.primary;
  ctx.fillRect(0, 0, SLIDE.width, SLIDE.height);
  if (slide.vizType !== "title") {
    drawSlideNumber(ctx, slide.slideNumber, totalSlides);
  }
  if (slide.vizType !== "title") {
    drawProgressDots(rc, ctx, slide.slideNumber, totalSlides);
  }
  if (slide.title && slide.vizType !== "title" && slide.vizType !== "cta") {
    drawTitleBar(rc, ctx, slide.title, slide.accentColor || "teal");
  }
  for (const element of slide.elements) {
    renderElement(rc, ctx, element);
  }
}
function drawSlideNumber(ctx, current, total) {
  ctx.font = `${TYPOGRAPHY.weight.regular} ${FURNITURE.slideNumber.fontSize}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
  ctx.fillStyle = COLORS.slideNumber;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(
    `${current}/${total}`,
    FURNITURE.slideNumber.x,
    FURNITURE.slideNumber.y
  );
}
function drawProgressDots(rc, _ctx, current, total) {
  const { y, dotRadius, dotGap } = FURNITURE.progressDots;
  const totalWidth = total * dotRadius * 2 + (total - 1) * dotGap;
  const startX = (SLIDE.width - totalWidth) / 2;
  for (let i = 1; i <= total; i++) {
    const cx = startX + (i - 1) * (dotRadius * 2 + dotGap) + dotRadius;
    const isActive = i === current;
    rc.circle(cx, y, dotRadius * 2, {
      stroke: isActive ? COLORS.progressDotActive : COLORS.progressDot,
      fill: isActive ? COLORS.progressDotActive : COLORS.progressDot,
      fillStyle: "solid",
      strokeWidth: 1,
      roughness: 0.3,
      seed: ROUGH.seed + i
    });
  }
}
function drawTitleBar(rc, ctx, title, accentColor) {
  const { y, underlineGap, underlineWidth } = FURNITURE.titleBar;
  const fontSize = TYPOGRAPHY.size.slideTitle;
  ctx.font = `${TYPOGRAPHY.weight.bold} ${fontSize}px ${TYPOGRAPHY.fontFamily.handDrawn}`;
  ctx.fillStyle = COLORS.text.primary;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(title, SAFE_ZONE.left, y);
  const stroke = COLORS.accent[accentColor] || COLORS.accent.teal;
  rc.line(
    SAFE_ZONE.left,
    y + fontSize + underlineGap,
    SAFE_ZONE.left + underlineWidth,
    y + fontSize + underlineGap,
    {
      stroke,
      strokeWidth: ROUGH.strokeWidth.major,
      roughness: 0.6,
      seed: ROUGH.seed
    }
  );
}

let fontsLoaded = false;
let fontsPromise = null;
function loadFonts() {
  if (fontsLoaded) return Promise.resolve();
  if (fontsPromise) return fontsPromise;
  fontsPromise = Promise.race([
    (async () => {
      const font = new FontFace("Caveat", "url(/fonts/Caveat.woff2)", {
        weight: "400 700",
        style: "normal",
        display: "swap"
      });
      const loaded = await font.load();
      document.fonts.add(loaded);
      fontsLoaded = true;
    })(),
    new Promise(
      (resolve) => setTimeout(() => {
        if (!fontsLoaded) {
          console.warn("Font loading timed out after 3s, proceeding without Caveat");
          fontsLoaded = true;
        }
        resolve();
      }, 3e3)
    )
  ]);
  return fontsPromise;
}

function SlideCanvas({
  slide,
  totalSlides,
  className = "",
  onCanvasReady
}) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    loadFonts().then(() => {
      try {
        renderSlide(slide, canvas, totalSlides);
        onCanvasReady?.(canvas);
      } catch (err) {
        console.error("SlideCanvas render failed:", err);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#1a1a2e";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = "#ef4444";
          ctx.font = "32px sans-serif";
          ctx.fillText("Render error — check console", 60, 100);
        }
      }
    }).catch((err) => console.error("Font loading failed:", err));
  }, [slide, totalSlides, onCanvasReady]);
  return /* @__PURE__ */ jsx(
    "canvas",
    {
      ref: canvasRef,
      width: SLIDE.width,
      height: SLIDE.height,
      className,
      style: {
        width: "100%",
        height: "auto",
        aspectRatio: `${SLIDE.width} / ${SLIDE.height}`
      }
    }
  );
}

function SlidePreview({ slides, onCanvasesReady }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const canvasesRef = useRef([]);
  const thumbnailCanvasesRef = useRef([]);
  const slidesLenRef = useRef(slides.length);
  slidesLenRef.current = slides.length;
  const currentSlideRef = useRef(currentSlide);
  currentSlideRef.current = currentSlide;
  const handleCanvasReady = useCallback(
    (canvas, index) => {
      canvasesRef.current[index] = canvas;
      const thumb = thumbnailCanvasesRef.current[index];
      if (thumb) {
        const thumbCtx = thumb.getContext("2d");
        if (thumbCtx) {
          thumbCtx.clearRect(0, 0, thumb.width, thumb.height);
          thumbCtx.drawImage(canvas, 0, 0, thumb.width, thumb.height);
        }
      }
      const allReady = canvasesRef.current.filter(Boolean).length === slides.length;
      if (allReady && onCanvasesReady) {
        onCanvasesReady(canvasesRef.current.filter(Boolean));
      }
    },
    [slides.length, onCanvasesReady]
  );
  const stableOnCanvasReady = useCallback(
    (canvas) => {
      handleCanvasReady(canvas, currentSlideRef.current);
    },
    [handleCanvasReady]
  );
  useEffect(() => {
    canvasesRef.current = new Array(slides.length).fill(null);
    loadFonts().then(() => {
      slides.forEach((slide, idx) => {
        try {
          const offscreen = document.createElement("canvas");
          offscreen.width = SLIDE.width;
          offscreen.height = SLIDE.height;
          renderSlide(slide, offscreen, slides.length);
          canvasesRef.current[idx] = offscreen;
          const thumb = thumbnailCanvasesRef.current[idx];
          if (thumb) {
            const thumbCtx = thumb.getContext("2d");
            if (thumbCtx) {
              thumbCtx.clearRect(0, 0, thumb.width, thumb.height);
              thumbCtx.drawImage(offscreen, 0, 0, thumb.width, thumb.height);
            }
          }
        } catch (err) {
          console.error(`Failed to render slide ${idx + 1}:`, err);
        }
      });
      if (onCanvasesReady) {
        onCanvasesReady(canvasesRef.current.filter(Boolean));
      }
    }).catch((err) => console.error("Font loading failed in SlidePreview:", err));
  }, [slides, onCanvasesReady]);
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") setCurrentSlide((p) => Math.max(0, p - 1));
      else if (e.key === "ArrowRight") setCurrentSlide((p) => Math.min(slidesLenRef.current - 1, p + 1));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  useEffect(() => {
    setCurrentSlide(0);
  }, [slides]);
  if (slides.length === 0) return null;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative rounded-lg overflow-hidden border border-gray-800 bg-gray-900", children: [
      /* @__PURE__ */ jsx(
        SlideCanvas,
        {
          slide: slides[currentSlide],
          totalSlides: slides.length,
          onCanvasReady: stableOnCanvasReady
        }
      ),
      currentSlide > 0 && /* @__PURE__ */ jsx("button", { onClick: () => setCurrentSlide((p) => p - 1), className: "absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors cursor-pointer", children: /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M12 4L6 10L12 16", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
      currentSlide < slides.length - 1 && /* @__PURE__ */ jsx("button", { onClick: () => setCurrentSlide((p) => p + 1), className: "absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors cursor-pointer", children: /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M8 4L14 10L8 16", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "text-center text-sm text-gray-400", children: [
      currentSlide + 1,
      " / ",
      slides.length
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex gap-2 overflow-x-auto pb-2 justify-center", children: slides.map((_, idx) => /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setCurrentSlide(idx),
        className: `flex-shrink-0 rounded border-2 transition-colors overflow-hidden cursor-pointer ${idx === currentSlide ? "border-cyan-400" : "border-gray-700 hover:border-gray-500"}`,
        children: /* @__PURE__ */ jsx("canvas", { ref: (el) => {
          thumbnailCanvasesRef.current[idx] = el;
        }, width: 80, height: 100, style: { width: 80, height: 100 }, className: "bg-gray-900" })
      },
      idx
    )) })
  ] });
}

function PostPreview({ post, hashtags }) {
  const [copied, setCopied] = useState(false);
  const fullText = `${post}

${hashtags.map((h) => h.startsWith("#") ? h : `#${h}`).join(" ")}`;
  const charCount = fullText.length;
  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-sm font-medium text-gray-300", children: "LinkedIn Post" }),
      /* @__PURE__ */ jsxs("span", { className: `text-xs px-2 py-0.5 rounded ${charCount > 3e3 ? "bg-red-900 text-red-300" : "bg-gray-800 text-gray-400"}`, children: [
        charCount,
        " chars"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-gray-900 border border-gray-800 rounded-lg p-4 text-sm whitespace-pre-wrap text-gray-200 max-h-80 overflow-y-auto leading-relaxed", children: [
      post,
      hashtags.length > 0 && /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-1.5", children: hashtags.map((tag, i) => /* @__PURE__ */ jsx("span", { className: "text-cyan-400 text-xs", children: tag.startsWith("#") ? tag : `#${tag}` }, i)) })
    ] }),
    /* @__PURE__ */ jsx("button", { onClick: handleCopy, className: "w-full py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer bg-gray-800 hover:bg-gray-700 text-gray-200", children: copied ? "Copied!" : "Copy Post Text" })
  ] });
}

async function exportAsPdf(canvases, filename = "carousel.pdf") {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "px",
    format: [SLIDE.width, SLIDE.height],
    hotfixes: ["px_scaling"]
  });
  for (let i = 0; i < canvases.length; i++) {
    if (i > 0) pdf.addPage([SLIDE.width, SLIDE.height], "portrait");
    const imgData = canvases[i].toDataURL("image/png", 1);
    pdf.addImage(imgData, "PNG", 0, 0, SLIDE.width, SLIDE.height);
  }
  pdf.save(filename);
}
async function exportAsPngZip(canvases, topic) {
  const zip = new JSZip();
  for (let i = 0; i < canvases.length; i++) {
    const dataUrl = canvases[i].toDataURL("image/png", 1);
    const base64 = dataUrl.split(",")[1];
    zip.file(`slide-${String(i + 1).padStart(2, "0")}.png`, base64, {
      base64: true
    });
  }
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${topic.replace(/\s+/g, "-").toLowerCase()}-carousel.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

function ExportControls({ canvases, topic }) {
  const [exporting, setExporting] = useState(null);
  const handlePdfExport = async () => {
    setExporting("pdf");
    try {
      await exportAsPdf(canvases, `${topic.replace(/\s+/g, "-").toLowerCase()}-carousel.pdf`);
    } finally {
      setExporting(null);
    }
  };
  const handlePngExport = async () => {
    setExporting("png");
    try {
      await exportAsPngZip(canvases, topic);
    } finally {
      setExporting(null);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
    /* @__PURE__ */ jsx("button", { onClick: handlePdfExport, disabled: canvases.length === 0 || exporting !== null, className: "flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed bg-cyan-600 hover:bg-cyan-500 text-white", children: exporting === "pdf" ? "Exporting..." : "Export PDF" }),
    /* @__PURE__ */ jsx("button", { onClick: handlePngExport, disabled: canvases.length === 0 || exporting !== null, className: "flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed bg-gray-700 hover:bg-gray-600 text-gray-200", children: exporting === "png" ? "Exporting..." : "Export PNGs" })
  ] });
}

function CarouselViewer() {
  const [carouselData, setCarouselData] = useState(null);
  const [carousels, setCarousels] = useState([]);
  const [canvases, setCanvases] = useState([]);
  const [activeSlug, setActiveSlug] = useState(null);
  const activeSlugRef = useRef(null);
  const lastModifiedRef = useRef(null);
  const loadCarousel = useCallback(async (slug) => {
    try {
      const res = await fetch(`/api/carousels/${slug}`);
      if (!res.ok) return;
      const data = await res.json();
      setCarouselData(data);
      setActiveSlug(slug);
      activeSlugRef.current = slug;
      setCanvases([]);
    } catch (err) {
      console.error("Failed to load carousel:", err);
    }
  }, []);
  useEffect(() => {
    let mounted = true;
    const poll = async () => {
      if (!mounted) return;
      try {
        const res = await fetch("/api/carousels");
        if (!res.ok || !mounted) return;
        const data = await res.json();
        if (!mounted) return;
        setCarousels((prev) => {
          if (prev.length === data.length && prev[0]?.modifiedAt === data[0]?.modifiedAt && prev[0]?.slug === data[0]?.slug) {
            return prev;
          }
          return data;
        });
        if (data.length === 0) return;
        const latest = data[0];
        if (!activeSlugRef.current || latest.modifiedAt !== lastModifiedRef.current) {
          lastModifiedRef.current = latest.modifiedAt;
          loadCarousel(latest.slug);
        }
      } catch {
      }
    };
    poll();
    const interval = setInterval(poll, 2e3);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [loadCarousel]);
  const handleCanvasesReady = useCallback((c) => {
    setCanvases(c);
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b border-gray-800 px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight", children: "LinkedIn Carousel Maker" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-500 mt-0.5", children: carouselData ? carouselData.topic : "Waiting for carousel data..." })
      ] }),
      carousels.length > 1 && /* @__PURE__ */ jsx(
        "select",
        {
          value: activeSlug || "",
          onChange: (e) => loadCarousel(e.target.value),
          className: "bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500",
          children: carousels.map((c) => /* @__PURE__ */ jsx("option", { value: c.slug, children: c.topic }, c.slug))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("main", { className: "flex-1 flex flex-col lg:flex-row gap-6 p-6", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:w-80 flex-shrink-0 flex flex-col gap-6", children: carouselData ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(PostPreview, { post: carouselData.linkedinPost, hashtags: carouselData.hashtags }),
        /* @__PURE__ */ jsx(ExportControls, { canvases, topic: carouselData.topic })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "text-sm text-gray-500 bg-gray-900 border border-gray-800 rounded-lg px-4 py-6 text-center leading-relaxed", children: [
        /* @__PURE__ */ jsx("p", { className: "text-gray-300 font-medium mb-2", children: "No carousel yet" }),
        /* @__PURE__ */ jsx("p", { children: "In Claude Code, ask:" }),
        /* @__PURE__ */ jsx("p", { className: "text-cyan-400 mt-1 font-mono text-xs", children: '"generate a carousel about Kubernetes networking"' }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-gray-600", children: "The preview will auto-load when the JSON is saved." })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "flex-1 flex flex-col gap-4 min-w-0", children: carouselData ? /* @__PURE__ */ jsx(SlidePreview, { slides: carouselData.slides, onCanvasesReady: handleCanvasesReady }) : /* @__PURE__ */ jsx("div", { className: "flex-1 flex items-center justify-center border border-dashed border-gray-800 rounded-lg min-h-[400px]", children: /* @__PURE__ */ jsxs("div", { className: "text-center text-gray-600", children: [
        /* @__PURE__ */ jsx("div", { className: "text-4xl mb-4 opacity-30", children: "✎" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg", children: "Slide preview" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm mt-1", children: "Will appear here when a carousel is generated" })
      ] }) }) })
    ] })
  ] });
}

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "LinkedIn Carousel Maker" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "CarouselViewer", CarouselViewer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "/Users/chinmay/code/agency/carousel-maker/src/components/CarouselViewer", "client:component-export": "default" })} ` })}`;
}, "/Users/chinmay/code/agency/carousel-maker/src/pages/index.astro", void 0);

const $$file = "/Users/chinmay/code/agency/carousel-maker/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
