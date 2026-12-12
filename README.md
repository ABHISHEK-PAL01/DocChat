<div align="center">

# 📄 DocChat

### AI-Powered Document Chat Application

**Upload documents. Ask questions. Get answers grounded in your knowledge base.**

[![Java](https://img.shields.io/badge/Java-21-orange?logo=openjdk)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-Backend-6DB33F?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![pgvector](https://img.shields.io/badge/pgvector-Vector%20Search-336791)](https://github.com/pgvector/pgvector)
[![Spring AI](https://img.shields.io/badge/Spring%20AI-LLM%20Integration-6DB33F?logo=spring)](https://spring.io/projects/spring-ai)

</div>

---

## 📌 Overview

DocChat is an AI-powered document question-answering application built to make information retrieval from documents easier. Users can upload documents, ask questions in natural language, and receive responses generated using relevant content retrieved from their documents.

The application uses **Retrieval-Augmented Generation (RAG)**. Document text is extracted, divided into chunks, converted into vector embeddings, and stored in PostgreSQL with pgvector. When a user asks a question, DocChat retrieves relevant chunks and provides them as context to a language model.

## 🖥️ Application Preview

### Document workspace — dark theme

![DocChat document workspace](DocChat/docchat-github-readme/docs/images/docchat-home-dark.webp)

### AI chat response — light theme

![DocChat AI chat response](DocChat/docchat-github-readme/docs/images/docchat-chat-light.webp)

## ✨ Features

- **Document upload:** Upload and manage documents from the knowledge-base panel.
- **Document indexing:** Process uploaded content and track its indexing status and chunk count.
- **Text extraction:** Extract document text and metadata using Apache Tika.
- **Text chunking:** Divide extracted content into smaller sections for retrieval.
- **Vector embeddings:** Generate embeddings for document chunks.
- **Vector storage:** Store embeddings in PostgreSQL using pgvector.
- **Semantic retrieval:** Search for relevant document chunks using vector similarity.
- **AI-powered chat:** Ask natural-language questions across uploaded documents.
- **Grounded responses:** Generate answers using retrieved document context.
- **Streaming option:** The interface provides a response-streaming toggle.
- **Chunk search:** Search document chunks from the application interface.
- **API documentation:** Access the backend API through Swagger UI.

> The available document formats and individual UI actions may depend on the current application configuration.

## 🧰 Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Backend | Java 21, Spring Boot |
| AI integration | Spring AI |
| Chat and embedding services | NVIDIA NIM |
| Database | PostgreSQL |
| Vector database extension | pgvector |
| Vector index | HNSW |
| Similarity metric | Cosine distance |
| Document processing | Apache Tika |
| Build tool | Maven |
| Containers | Docker, Docker Compose |
| API exploration | Swagger UI / OpenAPI |

## 🏛️ Architecture

```mermaid
flowchart TD
    USER[User] --> FRONTEND[React Frontend]
    FRONTEND --> API[Spring Boot REST API]

    API --> UPLOAD[Document Upload]
    UPLOAD --> TIKA[Apache Tika Text Extraction]
    TIKA --> CHUNK[Text Chunking]
    CHUNK --> EMBED[Embedding Model]
    EMBED --> VECTOR[(PostgreSQL + pgvector)]

    FRONTEND --> QUESTION[User Question]
    QUESTION --> API
    API --> QEMBED[Query Embedding]
    QEMBED --> SEARCH[Vector Similarity Search]
    VECTOR --> SEARCH
    SEARCH --> CONTEXT[Relevant Document Chunks]
    CONTEXT --> LLM[Chat Model via NVIDIA NIM]
    LLM --> RESPONSE[Generated Response]
    RESPONSE --> FRONTEND
```

## 🔍 How It Works

### 1. Document ingestion

1. The user uploads a document through the React frontend.
2. The Spring Boot backend receives the uploaded file.
3. Apache Tika extracts the document text and metadata.
4. The extracted text is divided into smaller chunks.
5. The embedding model converts each chunk into a vector.
6. The chunks, metadata, and embeddings are stored in PostgreSQL with pgvector.

### 2. Question answering

1. The user submits a question in the chat interface.
2. The backend generates an embedding for the question.
3. pgvector performs a similarity search against stored document embeddings.
4. The most relevant document chunks are retrieved.
5. The retrieved context is passed to the chat model.
6. The model generates a response using the supplied context.
7. The backend returns the response to the frontend.

## 🧠 RAG Pipeline

**Indexing pipeline**

```text
Document Upload
      ↓
Text Extraction (Apache Tika)
      ↓
Text Chunking
      ↓
Embedding Generation
      ↓
PostgreSQL + pgvector
```

**Retrieval and generation pipeline**

```text
User Question
      ↓
Query Embedding
      ↓
Vector Similarity Search
      ↓
Relevant Chunks
      ↓
Context + Chat Model
      ↓
AI-Generated Answer
```

## 🗂️ Project Structure

The following is a representative structure. Update it if your actual repository layout is different.

```text
DocChat/
├── DocChat-Frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── DocChat-Backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/DocChat_Backend/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── docs/
│   └── images/
│       ├── docchat-home-dark.webp
│       └── docchat-chat-light.webp
│
├── docker-compose.yml
└── README.md
```

## ⚙️ Prerequisites

Before running DocChat, install or configure:

- Java 21
- Node.js and npm
- Docker Desktop with Docker Compose
- PostgreSQL with the pgvector extension (or the project's provided Docker Compose setup)
- NVIDIA NIM access and credentials for the configured chat and embedding models

## 🚀 Getting Started

> These commands are a starting point. Confirm the actual folder names, Compose file location, ports, and configuration keys in your repository.

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd DocChat
```

### 2. Start PostgreSQL and pgvector

From the directory containing your Docker Compose file:

```bash
docker compose up -d
```

Confirm that the database is healthy and that its database name, port, username, and password match your backend configuration.

### 3. Configure and run the backend

```bash
cd DocChat-Backend
```

Configure the database and AI model settings as described in [Configuration](#-configuration).

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux/macOS:**

```bash
./mvnw spring-boot:run
```

If Maven is installed globally, you can also use:

```bash
mvn spring-boot:run
```

### 4. Configure and run the frontend

Open a new terminal:

```bash
cd DocChat-Frontend
npm install
npm run dev
```

Open the local development URL printed by Vite or your configured frontend development server.

## 🔑 Configuration

Set your database and AI provider settings using environment variables or a local configuration file. The exact property names should match your backend's `application.properties` or `application.yml`.

Example placeholders:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# Add your Spring AI / NVIDIA NIM chat-model configuration.
# Add your Spring AI / NVIDIA NIM embedding-model configuration.
```

Do not put real credentials in this README or commit them to the repository.

## 🔐 Security

- Keep API keys, database passwords, and access tokens out of Git.
- Use environment variables or an untracked local configuration file for secrets.
- Add sensitive configuration files to `.gitignore`.
- If a secret has already been pushed to a remote repository, rotate it. Removing it in a later commit does not erase it from Git history.

## 🛣️ Possible Future Enhancements

- Conversation history and session management.
- Improved document organization and filtering.
- More advanced retrieval and reranking strategies.
- Expanded document-format support.
- User authentication and document-level access control.
- Retrieval evaluation and answer-quality testing.

## 👥 Contributors

DocChat was developed collaboratively by a team of three.

Add the contributors' names and GitHub profile links:

- **Contributor 1** — [GitHub](https://github.com/)
- **Contributor 2** — [GitHub](https://github.com/)
- **Contributor 3** — [GitHub](https://github.com/)

---

<div align="center">

**Built with Java, Spring Boot, Spring AI, React, and PostgreSQL.**

If you find DocChat interesting, consider giving the repository a ⭐.

</div>
