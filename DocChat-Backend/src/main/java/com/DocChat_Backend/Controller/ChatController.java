package com.DocChat_Backend.Controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/chat")
@Tag(
        name="Document Management",
        description = "Endpoints for uploading, listing and managing documents and their vectors embeddings."
)
public class ChatController {
    @PostMapping("/ai")
    @Operation(
            summary = "Upload and Index a document(PDF, DOCX, TEXT, MD, CSV)",
            description = "This API is used to upload and index documents files"
    )
    public ResponseEntity<String> uploadDocuments(){
        return ResponseEntity.ok("uploaded");
    }
}
