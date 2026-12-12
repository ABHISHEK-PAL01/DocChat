package com.DocChat_Backend.Controller;

import com.DocChat_Backend.DTO.ApiResponse;
import com.DocChat_Backend.DTO.DocumentMetadataDto;
import com.DocChat_Backend.DTO.DocumentResponseDto;
import com.DocChat_Backend.Service.Documents.DocumentMetadataService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import static java.util.stream.DoubleStream.builder;


@RestController
@RequestMapping("/api/v1/documents")
@Tag(
        name="Document Management",
        description = "Endpoints for uploading, listing and managing documents and their vectors embeddings."
)
@RequiredArgsConstructor
public class DocumentController {
    private final DocumentMetadataService documentService;

    @PostMapping(value = "/upload",consumes= MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(
            summary = "Upload and Index a document(PDF, DOCX, TEXT, MD, CSV)",
            description = "This API is used to upload and index documents files"
    )
    public ResponseEntity<ApiResponse<DocumentResponseDto>> uploadDocument(@RequestParam("file") MultipartFile file){
        //Process the Files
        DocumentResponseDto documentResponseDto = this.documentService.uploadAndProcess(file);


        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.<DocumentResponseDto>builder()
                        .success(true)
                        .data(documentResponseDto)
                        .timestamp(LocalDateTime.now())
                        .message("Document Uploaded Successfully")
                        .build());
    }


    @PostMapping(value="/uploadMultiple",consumes= MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(
            summary = "Upload and Index multiple documents simultaneously",
            description = "This API is used to upload and index multiple documents."
    )
    public ResponseEntity<ApiResponse<List<DocumentResponseDto>>> uploadMultiple(
            @RequestParam("files")
            List<MultipartFile> files
    ){
        List<DocumentResponseDto> responseDtos = documentService.uploadMultipleDocuments(files);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(
                        ApiResponse.<List<DocumentResponseDto>>
                                builder()
                                .message("Document uploaded successfully")
                                .success(true)
                                .timestamp(LocalDateTime.now())
                                .data(responseDtos)
                                .build()
                );

    }

    //List All Uploaded Documents
    @GetMapping
    @Operation(summary = "List all uploaded documents and their indexing staus")
    public ResponseEntity<ApiResponse<List<DocumentMetadataDto>>> getAllDocuments(){
        List<DocumentMetadataDto> documents = documentService.getAllDocuments();

        return ResponseEntity.ok(
                ApiResponse.<List<DocumentMetadataDto>>
                        builder()
                        .message("Document Uploaded Successfully")
                        .success(true)
                        .timestamp(LocalDateTime.now())
                        .data(documents)
                        .build()
        );
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get metadata of a specific document by ID")
    public ResponseEntity<ApiResponse<DocumentMetadataDto>> getDocumentById(@PathVariable UUID id){
        DocumentMetadataDto document = documentService.getDocumentId(id);
        return ResponseEntity.ok(
                ApiResponse.<DocumentMetadataDto>
                        builder()
                        .message("Document Uploaded Successfully")
                        .success(true)
                        .timestamp(LocalDateTime.now())
                        .data(document)
                        .build()

        );
    }
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete metadata of a specific document by Id",
            description = "This API is used to Delete Document by Id"

    )
    public ResponseEntity<ApiResponse<Void>> deleteDocument(@PathVariable UUID id){
        documentService.deleteDocument(id);
        return ResponseEntity.ok(
                ApiResponse.<Void>
                        builder()
                        .message("Document Deleted successfully")
                        .success(true)
                        .timestamp(LocalDateTime.now())
                        .data(null)
                        .build()

        );
    }


}
