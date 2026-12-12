package com.DocChat_Backend.Service.Documents;

import com.DocChat_Backend.DTO.DocumentMetadataDto;
import com.DocChat_Backend.DTO.DocumentResponseDto;
import com.DocChat_Backend.Entity.DocumentStatus;
import com.DocChat_Backend.Entity.Document_Metadata;
import com.DocChat_Backend.Exception.DocumentProcessingException;
import com.DocChat_Backend.Exception.ResourceNotFoundException;
import com.DocChat_Backend.Repository.DocumentMetadataRepo;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.document.Document;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;


@Service
@RequiredArgsConstructor
public class DocumentMetadataServiceImpl implements DocumentMetadataService {

    private static final Logger logger = LoggerFactory.getLogger(DocumentMetadataService.class);
    private final DocumentMetadataRepo documentMetadataRepo;
    private final JdbcTemplate jdbcTemplate;
    private final DocumentParserService parserService;
    private final DocumentIngestionService ingestionService;
    private final ModelMapper modelMapper;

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
     List<Document> parsedDocs = null;
     int chunksCreated = 0;

     try{
         //parse the file
         parsedDocs = parserService.parse(file);
         //ingest service
         chunksCreated = ingestionService.ingest(document_Metadata, parsedDocs);
     }catch(DocumentProcessingException e){
         documentMetadataRepo.delete(document_Metadata);
         throw e;
     }

       return DocumentResponseDto.builder()
               .id(document_Metadata.getId())
               .fileName(document_Metadata.getFilename())
               .fileSize(document_Metadata.getFileSize())
               .chunksCreated(chunksCreated)
               .status(document_Metadata.getStatus())
               .message("Document successfully processed and indexed.")
               .build();


    }

    @Override
    public List<DocumentResponseDto> uploadMultipleDocuments(List<MultipartFile> files) {

        List<DocumentResponseDto> responseDtos = new ArrayList<>();

        for(MultipartFile file:files){
            DocumentResponseDto result = this.uploadAndProcess(file);
            responseDtos.add(result);
        }

        return responseDtos;
    }

    @Override
    public List<DocumentMetadataDto> getAllDocuments() {
      List<Document_Metadata> allDocuments =  documentMetadataRepo.findAllByOrderByCreatedAtDesc();

      return allDocuments.stream()
              .map(documentMetadata->modelMapper.map(documentMetadata, DocumentMetadataDto.class))
              .toList();

    }

    @Override
    public DocumentMetadataDto getDocumentId(UUID id) {
        Document_Metadata documentMetadata = documentMetadataRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Document Not Found with given Id"));
        return modelMapper.map(documentMetadata,DocumentMetadataDto.class);

    }

    @Override
    public void deleteDocument(UUID id) {
        Document_Metadata documentMetadata = documentMetadataRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Document Not Found with given Id"));

        //Delete The Vector Entries
        try{
            String deleteVectorSql = "DELETE FROM vector_store WHERE metadata ->>'documentId' = ?";
            int deletedCount = jdbcTemplate.update(deleteVectorSql, id.toString());
        logger.info("Deleted {} vector chunks for document id {}",deletedCount,id);

        }catch(Exception e){
            logger.warn("Cloud not delete vectors from vector store directly {}",e.getMessage());
        }

    }
}
