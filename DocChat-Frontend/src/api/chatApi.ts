import apiClient from './client';
import { ApiResponse, ChatRequestDto, ChatResponseDto, SearchRequestDto, SearchResultDto } from '../types';

export const chatApi = {
  // Standard Q&A with citations
  async askQuestion(request: ChatRequestDto): Promise<ChatResponseDto> {
    const response = await apiClient.post<ApiResponse<ChatResponseDto>>('/chat/query', request);
    return response.data.data;
  },

  // Real-time token streaming via Flux<String>
  async streamQuestion(
    request: ChatRequestDto,
    onToken: (token: string) => void,
    signal?: AbortSignal
  ): Promise<void> {
    const baseURL = import.meta.env.VITE_API_URL || '';
    const url = `${baseURL}/chat/stream`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Stream request failed with status: ${response.status}`);
    }

    if (!response.body) {
      throw new Error('ReadableStream not supported on response body.');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      if (chunk) {
        onToken(chunk);
      }
    }
  },

  // Semantic Vector Similarity Search
  async searchSimilarity(request: SearchRequestDto): Promise<SearchResultDto> {
    const response = await apiClient.post<ApiResponse<SearchResultDto>>('/chat/search/similarity', request);
    return response.data.data;
  },
};
