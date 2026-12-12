export type DocumentStatus = 'PENDING' | 'PROCESSING' | 'INDEXED' | 'FAILED';

export interface ApiResponse<T> {
  success: boolean;
  message?: string | null;
  data: T;
  timestamp: string;
}

export interface DocumentMetadata {
  id: string;
  filename: string;
  contentType?: string;
  fileSize: number;
  totalPages?: number;
  totalChunks?: number;
  status: DocumentStatus;
  errorMessage?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface DocumentResponseDto {
  id: string;
  fileName: string;
  fileSize: number;
  status: DocumentStatus;
  chunksCreated: number;
  message: string;
}

export interface Citation {
  documentId?: string;
  fileName: string;
  chunkIndex?: number;
  pageNumber?: number;
  snippet: string;
  similarityScore?: number;
  metadata?: Record<string, unknown>;
}

export interface ChatRequestDto {
  question: string;
  documentId?: string | null;
  topK?: number;
  minSimilarity?: number;
  conversationId?: string;
}

export interface ChatResponseDto {
  answer: string;
  conversationId: string;
  citations: Citation[];
  responseTimeMs: number;
}

export interface SearchRequestDto {
  query: string;
  documentId?: string | null;
  topK?: number;
  similaritySearch?: number;
}

export interface SearchResultDto {
  query: string;
  totalMatches: number;
  matches: Citation[];
}

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  responseTimeMs?: number;
  timestamp: string;
  isStreaming?: boolean;
  error?: string;
}

export interface FileUploadItem {
  id: string;
  file: File;
  name: string;
  size: number;
  progress: number;
  status: 'queued' | 'uploading' | 'processing' | 'indexed' | 'error';
  errorMessage?: string;
  documentResponse?: DocumentResponseDto;
}
