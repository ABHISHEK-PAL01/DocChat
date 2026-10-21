package com.DocChat_Backend.Service.Documents;

import com.DocChat_Backend.Entity.DocumentStatus;
import com.DocChat_Backend.Entity.Document_Metadata;
import com.DocChat_Backend.Repository.DocumentMetadataRepo;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.document.Document;
import org.springframework.ai.document.DocumentMetadata;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DocumentIngestionService {
    private static final Logger log = LoggerFactory.getLogger(DocumentIngestionService.class);
    private final VectorStore vectorStore;
    private final DocumentMetadataRepo documentMetadataRepo;
    private final AppProperties appProperties;

    public int ingest(Document_Metadata metadata, List<Document> parsedDocs){
        log.info("Ingesting document [id={}, name={}, pages={}]",metadata.getId(),metadata.getFilename(),metadata.getFileSize());

        try{
            metadata.setStatus(DocumentStatus.PROCESSING);
            metadata.setTotalPages(parsedDocs.size());

            //1. Text Chunking using TokenTextSplitter
            TokenTextSplitter tokenTextSplitter = TokenTextSplitter.builder()
                    .withChunkSize(appProperties.getRag().getChunkSize())
                    .withMinChunkSizeChars(appProperties.getRag().getMinChunkSizeChars())
                    .withMinChunkLengthToEmbed(appProperties.getRag().getMinChunkLengthToEmbed())
                    .withMaxNumChunks(appProperties.getRag().getMaxNumChunks())
                    .withKeepSeparator(true)
                    .build();

          List<Document> chunks =  tokenTextSplitter.apply(parsedDocs);
          if(chunks.isEmpty()){
              metadata.setStatus(DocumentStatus.FAILED);
              metadata.setErrorMessage("Documents appears to be empty or unscannable");
              documentMetadataRepo.save(metadata);
              return 0;
          }

        }catch(){

        }
        return 0;
    }


}
