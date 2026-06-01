/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CapabilityCard, ProjectCard } from './types';

export const SYSTEM_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJYlM6y6ZOaWfIbPyL6Vq1YDus633aIYYzyZYaMmB9pXf5AsAWrPjDPaOfe4QkdRdl08nZOuBee9GQNnibhb7oCZ43F2AxQUgk4MAsYfjxVLCTTbVr9FHDAfwet2mxXEZvf9V83u_4k3AeUT-kezUUxLJM8wphl0NKZc8WtNi96xjtABzkjBNEs4O5BkAN7ElO0BVQN8YSs3IQ9UJqrzana69EC-xpk-typoommaHKpzA3OUlbBgJyIjZLGvNLTJCWz73zN5N0qAQ';
export const HERO_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2nhHQkqTzGP2NkEpsN0zkE5aBq5y8h9knjiarMzTo28lkGA2naMpUwiDTJa1XQ8aJmeCCcDZ1GfAT7LJLUxNUJTK6bXzmRRVkyMz-iSOp4LdpQ8im0f-iScFlGji7mXk5AVtnWKzAqMDC8vRS3oOdEyIzfatWvg8cxbum4SDWUkmme-nQoiQrjbLzix0UsBWzjnV_LRNtFFYQGPMIPobco7yMTn5hALzkQGFMuAeMyQlwCexpBlcznYcwx4kztnaSmIwAIQz5VhQ';
export const ABSTRACT_SHARDS = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5GXJfCE7Ngxh2ZY6fMQCISJhCBOEUa8W82JxZvNEeSyw_sVXpuljfrJsWvKmpno_MgKDMgFpCkQnRPBoOL_PQi4lN7ZXowBun8ZVpPyCi33LqFXinJqeRpZgJYVuaR0n9dTnOmZTFu-RXRkf8dPlOOn9a-FJLEXXgBMEUrRM9AOQ6Rdimaaa3jNtCYD3edBwVAvhfhKhyU8Y3TeWDVI7Y6r-5OP1AVck6eHiJNGhUtZ0WgjDsQbACoortqdSJRa-3c89PcMcgjQ0';
export const ADVANTAGE_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5lZGZbft7lg4oZS5cZFjLXqnjmBxW7x6ijWEZgo-1kjMOR-qbBnhTuPSA0WnopL0CPar4zxhFLLVJvBRWIRCikiIOV_7bzQ2Oo5LB0CE11QBHEVWFgLcoXt3wXGT2BqytWZN1-4vbGIM_0531b3IJSOXZJjc4C6B6LfvQd7F_x49sexG9lTAIz4Cwt4cwWNziN8sm2QH15G_QYYiV_nh8Kd_TWXhBMsKL4-8drAP2wfGPmUDJbOtRx2odTv0PeUDMvaTBeZCnOXM';
export const FOOTER_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuABU1-mmu_53-w6tq1qmaojH_3uTwxi5qS_r_GaJ2_NPn3nPJf_CDiovzgyk8-7dJYy8O8Y3Qag6PIvocNouesayD9764ZvG7ckWIfXDrOIPMjbdt94_tLUdBp9bRpfsUeCrTxHE0IsGy_-zmh6qcXGYRXHqFNzErXn2Tt_eQPPX5dEetRAKDrip3bkXdI6kCFz5FLeGGLazn_HWSVhWB_r0qDP_hLHCp6VfuFLFTvL6hZkri9EzVRLGpJXPm6yM8sQRnOe99XxD0E';

export const CAPABILITIES: CapabilityCard[] = [
  {
    id: 'cloud',
    icon: 'cloud',
    title: 'Cloud Solutions',
    description: 'Infrastructure as code, serverless deployments, and multi-cloud orchestration for 99.9% uptime and global scale.',
    longDescription: 'Our Cloud Solutions practice transforms modern operational architectures. We transition standard server footprints into declarative, highly optimized environments controlled strictly via GitOps pipelines. By engineering around zero-trust networks and fully automated geo-redundant distribution, we provide military-grade resilience without high administrative overhead.',
    features: [
      'Multi-region high-availability failover architectures',
      'Infrastructure as Code (Terraform, Pulumi) for modular system definitions',
      'Container orchestration (Kubernetes, Cloud Run) optimized for resource utilization',
      'Automated disaster recovery drills and immutable backup vaults',
      'FinOps cloud spending analysis with real-time budget gating'
    ],
    techStack: ['Terraform', 'Kubernetes', 'Google Cloud (GCP)', 'AWS', 'Docker', 'Prometheus']
  },
  {
    id: 'dev',
    icon: 'code',
    title: 'Custom Dev',
    description: 'Bespoke software engineering tailored to your business logic, emphasizing security, modularity, and rapid performance.',
    longDescription: 'We craft high-performance software systems designed to solve bottlenecks at scale. Unlike off-the-shelf software, we write custom React frontends, robust Go/Rust/TypeScript backends, and customized event-driven brokers designed to minimize cold startup limits, optimize throughput, and eliminate technical debt systematically over decades of development.',
    features: [
      'Reactive microservice fabrics with high concurrency tolerance',
      'Native mobile applications for iOS & Android with local background sync',
      'Extremely polished frontend systems crafted with React & robust state managers',
      'Declarative schema design and automatic multi-tenant storage partition engines',
      'Ultra-strict linting, unit checks, and high coverage testing pipelines'
    ],
    techStack: ['TypeScript', 'React', 'Go', 'Rust', 'PostgreSQL', 'Redis', 'gRPC']
  },
  {
    id: 'ai',
    icon: 'psychology',
    title: 'AI Strategy',
    description: 'Operationalizing machine learning and LLMs to automate high-value workflows and unlock proprietary data insights.',
    longDescription: 'We cross the bridge between experimental artificial intelligence and production-ready enterprise execution. We design LLM solutions using secure retrieval models (RAG), vector index systems, fine-tuned embedding classifiers, and localized model hosting pipelines to ensure corporate knowledge is guarded while unlocking incredible efficiencies.',
    features: [
      'Retrieval-Augmented Generation (RAG) with precision reference mapping',
      'Offline Vector Database integration & local secure caching systems',
      'Intelligent process automation for compliance, audit, and risk analysis',
      'Localized fine-tuning of open-source models (Llama, Gemma) for custom domains',
      'Real-time semantic routing controllers preventing query toxicity and hallucination'
    ],
    techStack: ['Gemini API', 'PyTorch', 'Weaviate', 'LangChain', 'Python', 'FastAPI', 'Hugging Face']
  }
];

export const PROJECTS: ProjectCard[] = [
  {
    id: 'ledger',
    title: 'Omni-Channel Ledger Core',
    category: 'Fintech',
    challenge: 'A Tier 1 continental banking group possessed disconnected ledger systems, resulting in transaction reconciliation backlogs, occasional trace errors, and a high operating cost baseline under high-concurrency peak hours.',
    solution: 'We engineered an immutable, append-only custom transaction ledger core utilizing double-entry cryptography. Running over serverless autoscaling Kubernetes fabrics, the ledger caches states in low-latency Redis rings, feeding a highly durable, structured partitioned SQL backend sequentially through Kafka brokers.',
    impact: 'Reconciled 100% of multi-channel transactions in real time with zero anomalies, safely supporting up to 2.4 Million transactions per second (TPS) peak capacity.',
    description: 'Modernizing legacy infrastructure for a Tier 1 bank, handling 2.4M transactions per second.',
    metrics: [
      { label: 'Throughput', value: '2.4M TPS' },
      { label: 'Reconciliation', value: 'Instant' },
      { label: 'Infrastructure Savings', value: '42%' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQZQdMZaPffkj_zZT-cLFwgRYSBFLky4tG2S8DxQTaA8vlmYY0aW_U7Hl_BUvthovnRX2A8dwETLFeoY6YFTX32y6CanOM02SdhdM-5csvnA1mJTcx09bedz27-Y96dOpRvNm7wADhBFflrjVOw525T601EETWQRECAB309_SxF8_up_O3uRTg_bfrqcNUDlpG9cp6Oc3x1D9Ulzz_H8dpFkROftP1D-ulYRWvkHA2wl5d1aqy--Z9ulEwoiMKo_dHGAx7CG126KE',
    techStack: ['Kafka', 'Redis', 'Go', 'Kubernetes', 'PostgreSQL', 'gRPC']
  },
  {
    id: 'nexus',
    title: 'Nexus AI Core',
    category: 'Supply Chain',
    challenge: 'An automotive manufacturing giant faced continuous raw material shortages and overstock situations due to brittle global supply chains and legacy spreadsheets that couldn\'t anticipate sea freight delays.',
    solution: 'We integrated real-time logistics telemetry with a custom predictive intelligence system. The system evaluates shipping lane speeds, ports congestion indices, geopolitical sentiments, and weather arrays, simulating millions of outcomes to suggest optimal procurement schedules dynamically.',
    impact: 'Decreased factory line stops caused by missing components by 87% and reduced storage inventory overheads by 22% within 120 days.',
    description: 'Predictive supply chain modeling for automotive manufacturing.',
    metrics: [
      { label: 'Line Stop Reduction', value: '87%' },
      { label: 'Inventory Holding Cost', value: '-22%' },
      { label: 'Prediction Accuracy', value: '94.2%' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBarD2RglTHrmE2g4WjqCv68w-TtS0lzW_AfhHSuFU0iXmRVrtjnT72CH7QbYNQXGL7VKCxmRzgapRTh8lnCROweTpzuUxUDvXquSZyKGABOiyq0dIs-3jEHOsBP6bz3SynhqATm6BbJ_rQrBMgl34GdBuaEW2uLgK5Y00jxA1I1Rn7rHquYnCvJmDs8lQI3I81X-pudutwnR_uk-q7CnoxhbF4qSMvGg9usx3yit6eupMjXE52-DqAg01M_lIxgE7I878ULszl2ug',
    techStack: ['Python', 'PyTorch', 'TensorFlow', 'Apache Spark', 'GraphQL', 'React']
  },
  {
    id: 'sentinel',
    title: 'Cloud Sentinel',
    category: 'Cybersecurity',
    challenge: 'A national healthcare database holding millions of highly sensitive patient records was vulnerable to emerging insider threats and identity theft vulnerabilities.',
    solution: 'Implemented a Zero-Trust cybersecurity fabric with continuous request validation. Designed an active cryptographic mesh where patient data wraps inside rotating key structures, requiring granular ephemeral authorization tokens to decrypt on demand, backed by real-time behavioral anomaly detection.',
    impact: 'Protected 45 Million active patient profiles with zero unauthorized access occurrences during massive stress-testing audits.',
    description: 'Advanced cybersecurity mesh for healthcare data protection.',
    metrics: [
      { label: 'Profiles Protected', value: '45M+' },
      { label: 'Intrusion Detection Time', value: '<2ms' },
      { label: 'Standard Compliance', value: 'HIPAA/GDPR' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3IKiO6h_pZFhfi-I9Pc21RU-Xhg_wwgSv8C8VstNm0JxGQF4R3lzhCrG-0_CH7YJcT1daWHl5yBp_KQYhcCxR1mBSOluWXzDQNyihR-ZDE2Vg24I7cq1tg30k8x3WrFlDlxrMFBgLabNpLqyjGb2sKjg5X7w3_yHmkfRlJkEMtu6qxsCZNuckHRSwVo3ZeMzmGDVed3gtUvJF-FZG3-VFmhtuxLNZ8PLFl70vUsTOa-9TgGbTdQd7Iax6Tiq5w4_ThtHdxR0cn2w',
    techStack: ['Rust', 'WebAssembly', 'eBPF', 'Terraform', 'HashiCorp Vault', 'Docker']
  }
];

export const MOCK_SERVER_LOGS = [
  'SYSTEM: Initializing primary memory array matrix...',
  'CLUSTER: Mounting secure key-vault at root ephemeral storage',
  'HEALTH: Processing efficiency verified at 98.4%',
  'NETWORK: Node US-EAST-1 established secure handshake with proxy IP 10.15.2.148',
  'DATABASE: Primary replication query pool synchronized successfully',
  'MONITOR: Real-time traffic simulation at 122 TPS, mean latency 12ms',
  'TELEMETRY: Thread pool balanced dynamically (12 worker fibers active)',
  'SECURITY: Threat sensor activated. Zero suspicious behavior vectors detected.',
  'DEPLOYER: Canary build v4.812 deployment routing 100% stable SLA.',
  'INTEGRITY: Checksum validated. Code signature SHA-256 is match.'
];
