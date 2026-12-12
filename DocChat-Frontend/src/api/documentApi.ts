import apiClient from './client';
import { ApiResponse, DocumentMetadata, DocumentResponseDto } from '../types';

export const documentApi = {
  // Fetch all documents
  async getAllDocuments(): Promise<DocumentMetadata[]> {
    const response = await apiClient.get<ApiResponse<DocumentMetadata[]>>('/api/v1/documents');
    return response.data.data || [];
  },

  // Fetch document metadata by ID
  async getDocumentById(id: string): Promise<DocumentMetadata> {
    const response = await apiClient.get<ApiResponse<DocumentMetadata>>(`/api/v1/documents/${id}`);
    return response.data.data;
  },

  // Upload single document with progress tracking
  async uploadDocument(
    file: File,
    onProgress?: (progressEvent: { loaded: number; total?: number; percent: number }) => void
  ): Promise<DocumentResponseDto> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<ApiResponse<DocumentResponseDto>>(
      '/api/v1/documents/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (event) => {
          if (onProgress) {
            const percent = event.total ? Math.round((event.loaded * 100) / event.total) : 50;
            onProgress({ loaded: event.loaded, total: event.total, percent });
          }
        },
      }
    );

    return response.data.data;
  },

  // Upload multiple documents simultaneously
  async uploadMultipleDocuments(
    files: File[],
    onProgress?: (progressEvent: { loaded: number; total?: number; percent: number }) => void
  ): Promise<DocumentResponseDto[]> {
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));

    const response = await apiClient.post<ApiResponse<DocumentResponseDto[]>>(
      '/api/v1/documents/uploadMultiple',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (event) => {
          if (onProgress) {
            const percent = event.total ? Math.round((event.loaded * 100) / event.total) : 50;
            onProgress({ loaded: event.loaded, total: event.total, percent });
          }
        },
      }
    );

    return response.data.data;
  },

  // Delete document by ID
  async deleteDocument(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/documents/${id}`);
  },
};
