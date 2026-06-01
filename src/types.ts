/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CapabilityCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  techStack: string[];
}

export interface ProjectCard {
  id: string;
  title: string;
  category: string;
  challenge: string;
  solution: string;
  impact: string;
  description: string;
  metrics: {
    label: string;
    value: string;
  }[];
  imageUrl: string;
  techStack: string[];
}

export interface MetricState {
  efficiency: number;
  latency: number;
  securityScore: string;
  activeDeployments: number;
  uptimeSla: string;
}

export interface InteractiveRequest {
  challengeDomain: string;
  infrastructureScale: string;
  cloudProvider: 'aws' | 'gcp' | 'azure' | 'hybrid';
  needsCompliance: boolean;
  budgetRange: string;
}
