package com.DocChat_Backend.DTO;

import com.DocChat_Backend.Entity.DocumentStatus;
import lombok.*;

import java.util.UUID;
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DocumentResponseDto {

    private UUID id;
    private String fileName;
    private long fileSize;
    private DocumentStatus status;
    private Integer chunksCreated;
    private String message;
}
