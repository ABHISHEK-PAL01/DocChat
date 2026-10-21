package com.DocChat_Backend.Repository;

import com.DocChat_Backend.Entity.Document_Metadata;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DocumentMetadataRepo extends JpaRepository<Document_Metadata, UUID> {


}
