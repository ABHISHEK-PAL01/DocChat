package com.DocChat_Backend.Entity;

import jakarta.persistence.*;
import lombok.*;


import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name="document_metadata")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@RequiredArgsConstructor
@Builder


public class Document_Metadata {
    @Id
    @GeneratedValue(strategy= GenerationType.UUID)
    private UUID id;
    @Column(unique=false)
    private String filename;
    @Column(nullable = false)
    private String contentType;
    private long fileSize;
    private Integer totalPages;
    private Integer totalChunks;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DocumentStatus status;
    @Column(length = 1000)
    private String errorMessage;
    @Column(nullable=false,updatable = false)
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;



}
