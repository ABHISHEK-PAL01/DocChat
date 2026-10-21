package com.DocChat_Backend.Service.Documents;

import com.DocChat_Backend.DTO.DocumentResponseDto;
import org.springframework.web.multipart.MultipartFile;

public interface DocumentMetadataService {
    DocumentResponseDto uploadAndProcess(MultipartFile file);
}
