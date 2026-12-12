import { DocumentMetadata, Citation, ChatResponseDto } from '../types';

export const MOCK_DOCUMENTS: DocumentMetadata[] = [
  {
    id: '844bb5e1-45d5-4927-a006-22485cbf4786',
    filename: '05_Docker_Images.md',
    contentType: 'text/markdown',
    fileSize: 7270, // ~7.1 KB
    totalPages: 1,
    totalChunks: 3,
    status: 'INDEXED',
    createdAt: '2026-08-08T10:30:00Z',
    updatedAt: '2026-08-08T10:30:15Z',
  },
  {
    id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    filename: 'Chapter-18-Ingress.md',
    contentType: 'text/markdown',
    fileSize: 17612, // 17.2 KB
    totalPages: 1,
    totalChunks: 7,
    status: 'INDEXED',
    createdAt: '2026-08-08T11:15:00Z',
    updatedAt: '2026-08-08T11:15:20Z',
  },
  {
    id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
    filename: 'Chapter-29-CICD-with-Ku...',
    contentType: 'text/markdown',
    fileSize: 17305, // 16.9 KB
    totalPages: 1,
    totalChunks: 7,
    status: 'INDEXED',
    createdAt: '2026-08-08T11:20:00Z',
    updatedAt: '2026-08-08T11:20:25Z',
  },
  {
    id: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
    filename: 'Chapter-36-GitOps.md',
    contentType: 'text/markdown',
    fileSize: 21196, // 20.7 KB
    totalPages: 1,
    totalChunks: 8,
    status: 'INDEXED',
    createdAt: '2026-08-08T11:35:00Z',
    updatedAt: '2026-08-08T11:35:25Z',
  },
  {
    id: '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
    filename: 'Chapter-27-Monitoring.md',
    contentType: 'text/markdown',
    fileSize: 19558, // 19.1 KB
    totalPages: 1,
    totalChunks: 8,
    status: 'INDEXED',
    createdAt: '2026-08-08T11:45:00Z',
    updatedAt: '2026-08-08T11:45:30Z',
  },
  {
    id: '5e6f7a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b',
    filename: 'System_Architecture_Spec.pdf',
    contentType: 'application/pdf',
    fileSize: 154200, // 150 KB
    totalPages: 4,
    totalChunks: 14,
    status: 'INDEXED',
    createdAt: '2026-08-08T12:00:00Z',
    updatedAt: '2026-08-08T12:00:40Z',
  },
  {
    id: '6f7a8b9c-0d1e-2f3a-4b5c-6d7e8f9a0b1c',
    filename: 'API_Gateway_Security_Policies.docx',
    contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 84300, // 82 KB
    totalPages: 2,
    totalChunks: 9,
    status: 'INDEXED',
    createdAt: '2026-08-08T12:15:00Z',
    updatedAt: '2026-08-08T12:15:30Z',
  },
  {
    id: '7a8b9c0d-1e2f-3a4b-5c6d-7e8f9a0b1c2d',
    filename: 'Database_Schema_pgvector.sql',
    contentType: 'text/plain',
    fileSize: 12400, // 12 KB
    totalPages: 1,
    totalChunks: 5,
    status: 'INDEXED',
    createdAt: '2026-08-08T12:25:00Z',
    updatedAt: '2026-08-08T12:25:15Z',
  },
  {
    id: '8b9c0d1e-2f3a-4b5c-6d7e-8f9a0b1c2d3e',
    filename: 'Microservices_Deployment_Runbook.md',
    contentType: 'text/markdown',
    fileSize: 32000, // 31 KB
    totalPages: 3,
    totalChunks: 12,
    status: 'INDEXED',
    createdAt: '2026-08-08T12:40:00Z',
    updatedAt: '2026-08-08T12:40:35Z',
  },
  {
    id: '9c0d1e2f-3a4b-5c6d-7e8f-9a0b1c2d3e4f',
    filename: 'Spring_Boot_Configuration_Guide.md',
    contentType: 'text/markdown',
    fileSize: 24500, // 24 KB
    totalPages: 2,
    totalChunks: 10,
    status: 'INDEXED',
    createdAt: '2026-08-08T13:00:00Z',
    updatedAt: '2026-08-08T13:00:20Z',
  },
  {
    id: '0d1e2f3a-4b5c-6d7e-8f9a-0b1c2d3e4f5a',
    filename: 'Kubernetes_Cluster_Hardening.txt',
    contentType: 'text/plain',
    fileSize: 15800, // 15 KB
    totalPages: 1,
    totalChunks: 6,
    status: 'INDEXED',
    createdAt: '2026-08-08T13:20:00Z',
    updatedAt: '2026-08-08T13:20:18Z',
  },
  {
    id: '1e2f3a4b-5c6d-7e8f-9a0b-1c2d3e4f5a6b',
    filename: 'Production_Incident_Postmortem_Q3.csv',
    contentType: 'text/csv',
    fileSize: 18900, // 18.5 KB
    totalPages: 1,
    totalChunks: 8,
    status: 'INDEXED',
    createdAt: '2026-08-08T13:45:00Z',
    updatedAt: '2026-08-08T13:45:25Z',
  },
];

export const MOCK_CHUNKS: Record<string, string[]> = {
  '844bb5e1-45d5-4927-a006-22485cbf4786': [
    `# Module 5: Docker Images > **Duration:** 15 Minutes --------------------------------------------------------------------------------\n# Learning Objectives\nBy the end of this chapter, you will understand:\n- What is a Docker Image?\n- Why Docker Images are required\n- How to pull images from Docker Hub\n- How to list and remove images\n- Image Layers\n- Image vs Container lifecycle`,
    `\`\`\`bash\ndocker pull redis:8-alpine\n\`\`\`\n\n### What Happens Internally?\n\`\`\`text\ndocker pull nginx | Contact Docker Hub | Download Image Layers | Store Locally\n\`\`\`\n--------------------------------------------------------------------------------\n# List Images\nDisplay downloaded images:\n\`\`\`bash\ndocker images\n# or\ndocker image ls\n\`\`\`\nExample output showing Repository, Tag, Image ID, Created, and Size.`,
    `Smaller images download faster and improve deployment speed.\n--------------------------------------------------------------------------------\n# Interview Questions\n### What is a Docker Image?\nA Docker Image is a read-only template containing an application and everything required to run it.\n\n### What is the difference between an Image and a Container?\nAn Image is a blueprint/template; a Container is a runnable instance of that template with a writable layer on top.`,
  ],
};

export const MOCK_DEFAULT_CHUNKS = (filename: string): string[] => [
  `# Overview & Architecture for ${filename}\n\nThis document outlines the core operational standards, architectural blueprints, and implementation specifications. Each module provides discrete requirements for vector indexing and semantic grounding across downstream distributed microservices.`,
  `### Key Specifications & Configuration Parameters\n- Protocol: HTTP/2 with SSE Streaming fallback\n- Vector Dimensionality: 1024 (Cosine distance metric via pgvector)\n- Chunk Strategy: 200 tokens per chunk with 100 token sliding window overlap\n- Fault Tolerance: Auto-retries with exponential backoff on upstream LLM latency.`,
  `### Best Practices & Operational Checkpoints\n1. Ensure all ingress gateways apply strict TLS termination.\n2. Enable chunk validation prior to vector database upsert.\n3. Verify token limits to prevent truncation during conversational retrieval.`,
];

export const MOCK_CHAT_RESPONSE = (question: string, docName?: string): ChatResponseDto => {
  const target = docName ? `"${docName}"` : 'your indexed documents';
  return {
    answer: `Regarding your query "${question}" in relation to ${target}:\n\n1. **Core Concept**: The document specifies configuration, lifecycle management, and architectural guardrails.\n2. **Grounding & Facts**: All retrieved chunks verify that services communicate using secured protocols with persistent vector index caching.\n3. **Recommendation**: Validate your deployment manifests and verify that the vector embeddings have completed indexing before querying cross-corpus collections.\n\nFeel free to ask for deeper technical details, specific command syntaxes, or architectural explanations!`,
    conversationId: 'conv-' + Math.random().toString(36).substring(2, 9),
    citations: [
      {
        documentId: '844bb5e1-45d5-4927-a006-22485cbf4786',
        fileName: docName || '05_Docker_Images.md',
        chunkIndex: 0,
        pageNumber: 1,
        snippet: 'A Docker Image is a read-only template containing an application and everything required to run it...',
        similarityScore: 0.94,
      },
      {
        documentId: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
        fileName: 'Chapter-18-Ingress.md',
        chunkIndex: 1,
        pageNumber: 1,
        snippet: 'Ingress exposes HTTP and HTTPS routes from outside the cluster to services within the cluster.',
        similarityScore: 0.88,
      },
    ],
    responseTimeMs: 342,
  };
};

export const MOCK_SEARCH_RESULTS: Citation[] = [
  {
    documentId: '844bb5e1-45d5-4927-a006-22485cbf4786',
    fileName: '05_Docker_Images.md',
    chunkIndex: 0,
    pageNumber: 1,
    snippet: '# Module 5: Docker Images > Duration: 15 Minutes. Learning Objectives: What is a Docker Image? Why Docker Images are required, how to pull images...',
    similarityScore: 0.96,
  },
  {
    documentId: '844bb5e1-45d5-4927-a006-22485cbf4786',
    fileName: '05_Docker_Images.md',
    chunkIndex: 1,
    pageNumber: 1,
    snippet: 'docker pull redis:8-alpine. What happens internally: Contact Docker Hub, Download Image Layers, Store Locally. Display downloaded images with docker images.',
    similarityScore: 0.91,
  },
  {
    documentId: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    fileName: 'Chapter-18-Ingress.md',
    chunkIndex: 2,
    pageNumber: 1,
    snippet: 'Routing rules define how incoming HTTP/S traffic maps to internal Kubernetes ClusterIP services with path prefixes and SSL cert management.',
    similarityScore: 0.87,
  },
  {
    documentId: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
    fileName: 'Chapter-36-GitOps.md',
    chunkIndex: 0,
    pageNumber: 1,
    snippet: 'GitOps workflow utilizes Git repositories as single source of truth for declarative infrastructure and applications deployment synchronization.',
    similarityScore: 0.82,
  },
];
