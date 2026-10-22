package com.DocChat_Backend.Service.Documents;

import com.DocChat_Backend.DTO.DocumentResponseDto;
import com.DocChat_Backend.Entity.DocumentStatus;
import com.DocChat_Backend.Entity.Document_Metadata;
import com.DocChat_Backend.Repository.DocumentMetadataRepo;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.document.Document;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;




@Service
@RequiredArgsConstructor
public class DocumentMetadataServiceImpl implements DocumentMetadataService {

    private static final Logger logger = LoggerFactory.getLogger(DocumentMetadataService.class);
    private final DocumentMetadataRepo documentMetadataRepo;
    private final JdbcTemplate jdbcTemplate;
    private final DocumentParserService parserService;
    private final DocumentIngestionService ingestionService;

    //Method to Upload and Parse documents.
    @Override
    public DocumentResponseDto uploadAndProcess(MultipartFile file) {
        String fileName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "document";
        String contentType = file.getContentType() != null ? file.getContentType() : "application/octat-stream";

        //Document meta-data create
       Document_Metadata document_Metadata = Document_Metadata
               .builder()
               .filename(fileName)
               .contentType(contentType)
               .status(DocumentStatus.UPLOADING)
               .fileSize(file.getSize())
               .createdAt(LocalDateTime.now())
               .build();

       //Save the document Metadata
        document_Metadata = this.documentMetadataRepo.save(document_Metadata);
      //Parse the file
        List<Document> parsedDocs = parserService.parse(file);

        //Ingest service
        int chunksCreated =  ingestionService.ingest(document_Metadata,parsedDocs);

       return DocumentResponseDto.builder()
               .id(document_Metadata.getId())
               .fileName(document_Metadata.getFilename())
               .fileSize(document_Metadata.getFileSize())
               .chunksCreated(chunksCreated)
               .status(document_Metadata.getStatus())
               .message("Document successfully processed and indexed.")
               .build();


    }
}
