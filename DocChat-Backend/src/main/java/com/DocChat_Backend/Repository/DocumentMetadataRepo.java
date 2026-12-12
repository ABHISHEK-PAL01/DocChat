package com.DocChat_Backend.Repository;

import com.DocChat_Backend.Entity.DocumentStatus;
import com.DocChat_Backend.Entity.Document_Metadata;
import org.springframework.ai.document.DocumentMetadata;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DocumentMetadataRepo extends JpaRepository<Document_Metadata, UUID> {

    List<DocumentMetadata> findByStatus(DocumentStatus status);

    List<Document_Metadata> findAllByOrderByCreatedAtDesc();
}
