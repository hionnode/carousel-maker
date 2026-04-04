import type { IconDefinition, IconName } from './types';

// Each icon is drawn within a 100x100 viewBox.
// Paths are simplified hand-drawn approximations, not official logos.
// Rendered via rough.js rc.path() for sketchy aesthetic.

export const ICON_REGISTRY: Record<IconName, IconDefinition> = {
  // === CONTAINER & ORCHESTRATION ===

  kubernetes: {
    name: 'kubernetes',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Outer circle
      'M 50 5 A 45 45 0 1 1 49.99 5 Z',
      // 7-spoke helm wheel
      'M 50 5 L 50 25',
      'M 88 27 L 72 40',
      'M 97 62 L 75 58',
      'M 77 93 L 65 73',
      'M 23 93 L 35 73',
      'M 3 62 L 25 58',
      'M 12 27 L 28 40',
      // Inner circle
      'M 50 30 A 20 20 0 1 1 49.99 30 Z',
    ],
  },

  docker: {
    name: 'docker',
    viewBox: { width: 100, height: 80 },
    paths: [
      // Whale body
      'M 15 45 Q 5 45 5 55 Q 5 70 25 70 L 80 70 Q 95 70 95 55 Q 95 45 85 42',
      // Whale tail
      'M 15 45 Q 10 35 5 30 Q 3 25 10 28 Q 15 30 15 45',
      // Container boxes on whale
      'M 25 30 L 40 30 L 40 45 L 25 45 Z',
      'M 42 30 L 57 30 L 57 45 L 42 45 Z',
      'M 59 30 L 74 30 L 74 45 L 59 45 Z',
      'M 34 15 L 49 15 L 49 28 L 34 28 Z',
      'M 51 15 L 66 15 L 66 28 L 51 28 Z',
      // Whale eye
      'M 82 52 A 3 3 0 1 1 81.99 52 Z',
    ],
  },

  helm: {
    name: 'helm',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Ship's wheel
      'M 50 10 A 40 40 0 1 1 49.99 10 Z',
      'M 50 20 A 30 30 0 1 1 49.99 20 Z',
      // Spokes
      'M 50 10 L 50 20',
      'M 84 30 L 74 37',
      'M 90 50 L 80 50',
      'M 84 70 L 74 63',
      'M 50 90 L 50 80',
      'M 16 70 L 26 63',
      'M 10 50 L 20 50',
      'M 16 30 L 26 37',
    ],
  },

  // === AWS SERVICES ===

  'aws-lambda': {
    name: 'aws-lambda',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Lambda symbol (triangle with λ)
      'M 50 10 L 90 85 L 10 85 Z',
      // Lambda letter
      'M 40 70 L 50 40 L 60 70',
      'M 35 55 L 55 55',
    ],
  },

  'aws-s3': {
    name: 'aws-s3',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Bucket shape
      'M 20 20 L 80 20 L 75 85 L 25 85 Z',
      // Bucket bands
      'M 22 40 L 78 40',
      'M 23 60 L 77 60',
      // Handle
      'M 35 20 Q 35 8 50 8 Q 65 8 65 20',
    ],
  },

  'aws-ec2': {
    name: 'aws-ec2',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Server box
      'M 15 15 L 85 15 L 85 85 L 15 85 Z',
      // Screen area
      'M 25 25 L 75 25 L 75 60 L 25 60 Z',
      // Status light
      'M 35 72 A 5 5 0 1 1 34.99 72 Z',
      // Power indicator
      'M 55 72 L 70 72',
    ],
  },

  'aws-ecs': {
    name: 'aws-ecs',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Grid of containers
      'M 10 10 L 45 10 L 45 45 L 10 45 Z',
      'M 55 10 L 90 10 L 90 45 L 55 45 Z',
      'M 10 55 L 45 55 L 45 90 L 10 90 Z',
      'M 55 55 L 90 55 L 90 90 L 55 90 Z',
      // Container lines
      'M 15 28 L 40 28',
      'M 60 28 L 85 28',
      'M 15 73 L 40 73',
      'M 60 73 L 85 73',
    ],
  },

  'aws-cloudfront': {
    name: 'aws-cloudfront',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Globe
      'M 50 10 A 40 40 0 1 1 49.99 10 Z',
      // Equator
      'M 10 50 Q 30 35 50 35 Q 70 35 90 50',
      'M 10 50 Q 30 65 50 65 Q 70 65 90 50',
      // Meridian
      'M 50 10 Q 35 30 35 50 Q 35 70 50 90',
      'M 50 10 Q 65 30 65 50 Q 65 70 50 90',
      // Radiating dots (edge locations)
      'M 15 25 A 3 3 0 1 1 14.99 25 Z',
      'M 85 25 A 3 3 0 1 1 84.99 25 Z',
      'M 85 75 A 3 3 0 1 1 84.99 75 Z',
      'M 15 75 A 3 3 0 1 1 14.99 75 Z',
    ],
  },

  'aws-api-gateway': {
    name: 'aws-api-gateway',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Gate columns
      'M 25 15 L 25 85',
      'M 75 15 L 75 85',
      // Gate arch
      'M 25 15 Q 50 0 75 15',
      // Horizontal bars
      'M 25 40 L 75 40',
      'M 25 60 L 75 60',
      // Arrow through
      'M 5 50 L 95 50',
      'M 85 42 L 95 50 L 85 58',
    ],
  },

  'aws-dynamodb': {
    name: 'aws-dynamodb',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Database cylinder
      'M 20 25 Q 20 15 50 15 Q 80 15 80 25',
      'M 20 25 L 20 75',
      'M 80 25 L 80 75',
      'M 20 75 Q 20 85 50 85 Q 80 85 80 75',
      // Top ellipse
      'M 20 25 Q 20 35 50 35 Q 80 35 80 25',
      // Middle line
      'M 20 50 Q 20 60 50 60 Q 80 60 80 50',
    ],
  },

  'aws-rds': {
    name: 'aws-rds',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Database cylinder
      'M 20 25 Q 20 15 50 15 Q 80 15 80 25',
      'M 20 25 L 20 75',
      'M 80 25 L 80 75',
      'M 20 75 Q 20 85 50 85 Q 80 85 80 75',
      'M 20 25 Q 20 35 50 35 Q 80 35 80 25',
      // Sync arrow
      'M 85 40 Q 95 50 85 60',
      'M 83 55 L 85 60 L 90 58',
    ],
  },

  'aws-sqs': {
    name: 'aws-sqs',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Stacked messages/envelopes
      'M 15 25 L 85 25 L 85 55 L 15 55 Z',
      'M 15 25 L 50 42 L 85 25',
      // Second envelope behind
      'M 20 15 L 80 15 L 80 20',
      'M 20 15 L 20 20',
      // Queue arrow
      'M 30 70 L 70 70',
      'M 62 63 L 70 70 L 62 77',
    ],
  },

  'aws-sns': {
    name: 'aws-sns',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Megaphone body
      'M 15 35 L 15 65 L 35 65 L 70 80 L 70 20 L 35 35 Z',
      // Sound waves
      'M 78 35 Q 88 50 78 65',
      'M 85 25 Q 98 50 85 75',
    ],
  },

  'aws-iam': {
    name: 'aws-iam',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Person head
      'M 50 30 A 15 15 0 1 1 49.99 30 Z',
      // Person body
      'M 25 90 Q 25 60 50 55 Q 75 60 75 90',
      // Shield overlay
      'M 60 45 L 85 55 L 85 75 Q 85 90 72 95 Q 60 100 60 95 L 60 45',
      // Check on shield
      'M 67 65 L 73 73 L 82 60',
    ],
  },

  'aws-vpc': {
    name: 'aws-vpc',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Dashed boundary rectangle (outer)
      'M 10 10 L 45 10',
      'M 55 10 L 90 10',
      'M 90 10 L 90 45',
      'M 90 55 L 90 90',
      'M 90 90 L 55 90',
      'M 45 90 L 10 90',
      'M 10 90 L 10 55',
      'M 10 45 L 10 10',
      // Cloud inside
      'M 35 55 Q 30 40 45 38 Q 50 30 60 35 Q 70 32 72 45 Q 78 48 72 55 Z',
    ],
  },

  // === CI/CD TOOLS ===

  'github-actions': {
    name: 'github-actions',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Play button circle
      'M 50 10 A 40 40 0 1 1 49.99 10 Z',
      // Play triangle
      'M 38 30 L 72 50 L 38 70 Z',
      // Gear teeth around (simplified)
      'M 50 2 L 53 10 L 47 10 Z',
      'M 50 98 L 53 90 L 47 90 Z',
      'M 2 50 L 10 53 L 10 47 Z',
      'M 98 50 L 90 53 L 90 47 Z',
    ],
  },

  argocd: {
    name: 'argocd',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Bullseye target
      'M 65 50 A 25 25 0 1 1 64.99 50 Z',
      'M 55 50 A 15 15 0 1 1 54.99 50 Z',
      'M 47 50 A 7 7 0 1 1 46.99 50 Z',
      // Arrow hitting target
      'M 5 10 L 43 48',
      'M 5 10 L 15 12',
      'M 5 10 L 7 20',
    ],
  },

  terraform: {
    name: 'terraform',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Three parallelograms forming T-shape
      'M 38 5 L 62 18 L 62 48 L 38 35 Z',
      'M 38 40 L 62 53 L 62 83 L 38 70 Z',
      'M 65 18 L 89 31 L 89 61 L 65 48 Z',
    ],
  },

  // === MONITORING ===

  prometheus: {
    name: 'prometheus',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Flame/torch shape
      'M 50 8 Q 60 25 55 35 Q 65 30 60 45 Q 70 40 65 55 L 55 55 Q 55 45 50 40 Q 45 45 45 55 L 35 55 Q 30 40 40 45 Q 35 30 45 35 Q 40 25 50 8',
      // Base
      'M 30 60 L 70 60 L 70 70 L 30 70 Z',
      'M 25 72 L 75 72 L 75 82 L 25 82 Z',
      'M 30 84 L 70 84 L 70 94 L 30 94 Z',
    ],
  },

  grafana: {
    name: 'grafana',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Dashboard frame
      'M 10 10 L 90 10 L 90 90 L 10 90 Z',
      // Chart line
      'M 20 65 L 35 45 L 50 55 L 65 30 L 80 40',
      // Grid lines
      'M 10 35 L 90 35',
      'M 10 60 L 90 60',
      'M 35 10 L 35 90',
      'M 60 10 L 60 90',
    ],
  },

  // === DATABASES & INFRA ===

  redis: {
    name: 'redis',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Diamond shape
      'M 50 10 L 90 50 L 50 90 L 10 50 Z',
      // Lightning bolt inside
      'M 55 28 L 42 50 L 55 50 L 45 72',
    ],
  },

  postgresql: {
    name: 'postgresql',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Elephant head (simplified)
      'M 50 15 Q 75 15 80 35 Q 85 55 70 65 L 70 85',
      'M 50 15 Q 25 15 20 35 Q 15 55 30 65 L 30 85',
      // Trunk
      'M 30 85 Q 50 95 70 85',
      // Ear
      'M 75 30 Q 85 25 80 35',
      // Eye
      'M 55 35 A 4 4 0 1 1 54.99 35 Z',
      // Tusk
      'M 38 55 Q 35 65 40 70',
    ],
  },

  mongodb: {
    name: 'mongodb',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Leaf shape
      'M 50 8 Q 30 30 30 55 Q 30 80 50 92 Q 70 80 70 55 Q 70 30 50 8',
      // Leaf vein
      'M 50 20 L 50 85',
    ],
  },

  kafka: {
    name: 'kafka',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Stream lines (parallel flowing)
      'M 10 25 Q 30 15 50 25 Q 70 35 90 25',
      'M 10 45 Q 30 35 50 45 Q 70 55 90 45',
      'M 10 65 Q 30 55 50 65 Q 70 75 90 65',
      // Arrow heads
      'M 82 20 L 90 25 L 82 30',
      'M 82 40 L 90 45 L 82 50',
      'M 82 60 L 90 65 L 82 70',
    ],
  },

  nginx: {
    name: 'nginx',
    viewBox: { width: 100, height: 100 },
    paths: [
      // N shape
      'M 20 80 L 20 20 L 80 80 L 80 20',
      // Box around it
      'M 10 10 L 90 10 L 90 90 L 10 90 Z',
    ],
  },

  // === AI/ML ===

  'neural-network': {
    name: 'neural-network',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Layer 1 nodes
      'M 15 25 A 8 8 0 1 1 14.99 25 Z',
      'M 15 50 A 8 8 0 1 1 14.99 50 Z',
      'M 15 75 A 8 8 0 1 1 14.99 75 Z',
      // Layer 2 nodes
      'M 50 20 A 8 8 0 1 1 49.99 20 Z',
      'M 50 50 A 8 8 0 1 1 49.99 50 Z',
      'M 50 80 A 8 8 0 1 1 49.99 80 Z',
      // Layer 3 nodes
      'M 85 35 A 8 8 0 1 1 84.99 35 Z',
      'M 85 65 A 8 8 0 1 1 84.99 65 Z',
      // Connections L1->L2
      'M 23 25 L 42 20', 'M 23 25 L 42 50', 'M 23 25 L 42 80',
      'M 23 50 L 42 20', 'M 23 50 L 42 50', 'M 23 50 L 42 80',
      'M 23 75 L 42 20', 'M 23 75 L 42 50', 'M 23 75 L 42 80',
      // Connections L2->L3
      'M 58 20 L 77 35', 'M 58 20 L 77 65',
      'M 58 50 L 77 35', 'M 58 50 L 77 65',
      'M 58 80 L 77 35', 'M 58 80 L 77 65',
    ],
  },

  llm: {
    name: 'llm',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Brain/core circle
      'M 50 25 A 25 25 0 1 1 49.99 25 Z',
      // Radiating connections
      'M 50 25 L 50 5',
      'M 73 35 L 90 20',
      'M 75 50 L 95 50',
      'M 73 65 L 90 80',
      'M 50 75 L 50 95',
      'M 27 65 L 10 80',
      'M 25 50 L 5 50',
      'M 27 35 L 10 20',
      // Small endpoint dots
      'M 50 5 A 3 3 0 1 1 49.99 5 Z',
      'M 90 20 A 3 3 0 1 1 89.99 20 Z',
      'M 95 50 A 3 3 0 1 1 94.99 50 Z',
      'M 90 80 A 3 3 0 1 1 89.99 80 Z',
      'M 50 95 A 3 3 0 1 1 49.99 95 Z',
      'M 10 80 A 3 3 0 1 1 9.99 80 Z',
      'M 5 50 A 3 3 0 1 1 4.99 50 Z',
      'M 10 20 A 3 3 0 1 1 9.99 20 Z',
    ],
  },

  agent: {
    name: 'agent',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Robot head
      'M 25 25 L 75 25 L 75 55 L 25 55 Z',
      // Antenna
      'M 50 25 L 50 10',
      'M 50 10 A 5 5 0 1 1 49.99 10 Z',
      // Eyes
      'M 38 38 A 5 5 0 1 1 37.99 38 Z',
      'M 62 38 A 5 5 0 1 1 61.99 38 Z',
      // Mouth
      'M 38 48 L 62 48',
      // Body
      'M 30 58 L 70 58 L 70 85 L 30 85 Z',
      // Arms
      'M 30 65 L 15 75',
      'M 70 65 L 85 75',
    ],
  },

  // === GENERIC ===

  cloud: {
    name: 'cloud',
    viewBox: { width: 100, height: 80 },
    paths: [
      'M 20 55 Q 5 55 5 42 Q 5 30 18 28 Q 20 15 35 12 Q 50 8 58 18 Q 65 10 78 15 Q 90 20 90 35 Q 95 38 95 45 Q 95 55 82 55 Z',
    ],
  },

  server: {
    name: 'server',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Rack
      'M 20 10 L 80 10 L 80 90 L 20 90 Z',
      // Shelves
      'M 20 35 L 80 35',
      'M 20 60 L 80 60',
      // LEDs
      'M 30 22 A 3 3 0 1 1 29.99 22 Z',
      'M 30 47 A 3 3 0 1 1 29.99 47 Z',
      'M 30 72 A 3 3 0 1 1 29.99 72 Z',
      // Drive slots
      'M 45 17 L 70 17 L 70 28 L 45 28 Z',
      'M 45 42 L 70 42 L 70 53 L 45 53 Z',
    ],
  },

  database: {
    name: 'database',
    viewBox: { width: 100, height: 100 },
    paths: [
      'M 20 25 Q 20 15 50 15 Q 80 15 80 25',
      'M 20 25 L 20 75',
      'M 80 25 L 80 75',
      'M 20 75 Q 20 85 50 85 Q 80 85 80 75',
      'M 20 25 Q 20 35 50 35 Q 80 35 80 25',
    ],
  },

  container: {
    name: 'container',
    viewBox: { width: 100, height: 100 },
    paths: [
      'M 15 15 L 85 15 L 85 85 L 15 85 Z',
      'M 15 35 L 85 35',
      'M 15 55 L 85 55',
      'M 15 75 L 85 75',
    ],
  },

  lock: {
    name: 'lock',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Lock body
      'M 20 45 L 80 45 L 80 90 L 20 90 Z',
      // Shackle
      'M 30 45 L 30 30 Q 30 10 50 10 Q 70 10 70 30 L 70 45',
      // Keyhole
      'M 50 62 A 7 7 0 1 1 49.99 62 Z',
      'M 47 68 L 53 68 L 52 80 L 48 80 Z',
    ],
  },

  check: {
    name: 'check',
    viewBox: { width: 100, height: 100 },
    paths: [
      'M 50 10 A 40 40 0 1 1 49.99 10 Z',
      'M 28 50 L 43 65 L 72 35',
    ],
  },

  'arrow-right': {
    name: 'arrow-right',
    viewBox: { width: 100, height: 60 },
    paths: [
      'M 10 30 L 75 30',
      'M 65 15 L 85 30 L 65 45',
    ],
  },

  'arrow-down': {
    name: 'arrow-down',
    viewBox: { width: 60, height: 100 },
    paths: [
      'M 30 10 L 30 75',
      'M 15 65 L 30 85 L 45 65',
    ],
  },

  user: {
    name: 'user',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Head
      'M 50 35 A 15 15 0 1 1 49.99 35 Z',
      // Body
      'M 20 90 Q 20 60 50 55 Q 80 60 80 90',
    ],
  },

  globe: {
    name: 'globe',
    viewBox: { width: 100, height: 100 },
    paths: [
      'M 50 10 A 40 40 0 1 1 49.99 10 Z',
      // Horizontal line
      'M 10 50 L 90 50',
      // Vertical meridian
      'M 50 10 Q 30 30 30 50 Q 30 70 50 90',
      'M 50 10 Q 70 30 70 50 Q 70 70 50 90',
    ],
  },

  gear: {
    name: 'gear',
    viewBox: { width: 100, height: 100 },
    paths: [
      // Inner circle
      'M 50 30 A 20 20 0 1 1 49.99 30 Z',
      // Gear teeth
      'M 46 10 L 54 10 L 56 20 L 44 20 Z',
      'M 46 90 L 54 90 L 56 80 L 44 80 Z',
      'M 10 46 L 10 54 L 20 56 L 20 44 Z',
      'M 90 46 L 90 54 L 80 56 L 80 44 Z',
      'M 22 18 L 28 24 L 20 32 L 14 26 Z',
      'M 78 18 L 72 24 L 80 32 L 86 26 Z',
      'M 22 82 L 28 76 L 20 68 L 14 74 Z',
      'M 78 82 L 72 76 L 80 68 L 86 74 Z',
    ],
  },

  lightning: {
    name: 'lightning',
    viewBox: { width: 100, height: 100 },
    paths: [
      'M 55 5 L 25 50 L 48 50 L 40 95 L 75 45 L 52 45 Z',
    ],
  },
};
