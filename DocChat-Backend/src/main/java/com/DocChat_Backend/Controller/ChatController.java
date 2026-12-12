package com.DocChat_Backend.Controller;

import com.DocChat_Backend.DTO.*;
import com.DocChat_Backend.Service.RAG.RAGService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/chat")
@Tag(
        name="Chat Management",
        description = "All Chat Related API goes here."
)
@RequiredArgsConstructor
public class ChatController {
   private final RAGService ragService;

   @PostMapping("/query")
   @Operation(summary="Ask a question against all documents or a specific document with citation")
   public ResponseEntity<ApiResponse<ChatResponseDto>> askQuestion(
           @Valid @RequestBody ChatRequestDto chatRequestDto
   ){
       ChatResponseDto chatResponseDto = ragService.askQuestion(chatRequestDto);
       return ResponseEntity.ok(
               ApiResponse.
                       <ChatResponseDto>
               builder()
                       .success(true)
                       .message(null)
                       .data(chatResponseDto)
                       .timestamp(LocalDateTime.now())
                       .build()
       );

   }

   @PostMapping("/stream")
    @Operation(summary="Stream Real-Time Q&A answer tokens via Server-Sent Events (SSE)")
    public Flux<String> streamQuestion(
            @Valid @RequestBody ChatRequestDto chatRequestDto
   ){
       return ragService.streamQuestionAnswer(chatRequestDto);

   }

   @PostMapping("/search/similarity")
    @Operation(summary = "Perform semantic similarity search on stored document vectors")
    public ResponseEntity<ApiResponse<SearchResultDto>> searchSimilarity(
            @Valid @RequestBody SearchRequestDto searchRequest
   ){
       SearchResultDto searchResult = ragService.searchSimilarChunks(searchRequest);
       return ResponseEntity.ok(ApiResponse.<SearchResultDto>builder()
               .success(true)
               .message(null)
               .data(searchResult)
               .timestamp(LocalDateTime.now())
               .build());

   }


}
