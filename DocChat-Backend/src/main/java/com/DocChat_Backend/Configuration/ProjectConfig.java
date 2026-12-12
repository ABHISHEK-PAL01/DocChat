package com.DocChat_Backend.Configuration;


import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.modelmapper.ModelMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ProjectConfig {
    @Bean
    public OpenAPI openAPI(){
     return new OpenAPI()
             .info(
                     new Info()
                             .title("DocChat- AI Document Intelligence & RAG backend")
                             .description("REST API for DocChat: Multi-format document ingestion, vector embeddings with PostgreSQL")
                             .version("1.0.0")
                             .contact(new Contact()
                                     .name("Abhishek Pal")
                                     .email("abhishekpal.tech@gmail.com")
                                     .url("https://github.com/ABHISHEK-PAL01")

                             )


             );
    }
    @Bean
    public ModelMapper modelMapper(){
        return new ModelMapper();
    }
}
