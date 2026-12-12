package com.DocChat_Backend.Service.Documents;

import com.DocChat_Backend.DTO.DocumentMetadataDto;
import com.DocChat_Backend.DTO.DocumentResponseDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface DocumentMetadataService {
    DocumentResponseDto uploadAndProcess(MultipartFile file);

    List<DocumentResponseDto> uploadMultipleDocuments(List<MultipartFile> files);

    List<DocumentMetadataDto> getAllDocuments();

    DocumentMetadataDto getDocumentId(UUID id);

    void deleteDocument(UUID id);
}
