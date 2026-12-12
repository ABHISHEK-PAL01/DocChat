package com.DocChat_Backend.Service.RAG;

import com.DocChat_Backend.DTO.*;
import jakarta.validation.constraints.NotBlank;
import org.springframework.ai.document.Document;
import reactor.core.publisher.Flux;

import java.util.List;
import java.util.UUID;

public interface RAGService {

    public SearchResultDto searchSimilarChunks(SearchRequestDto request);
    public ChatResponseDto askQuestion(ChatRequestDto request);
    public Flux<String> streamQuestionAnswer(ChatRequestDto requestDto);
    
}
