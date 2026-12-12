# DocMind / DocChat - Frontend Application

A high-performance, modern React 18+ and Tailwind CSS frontend for **DocChat (DocMind)** AI Document Assistant with Grounded RAG, vector embeddings, and real-time streaming Q&A.

Designed to match the provided interface screenshots with pixel-level precision.

---

## 🚀 Key Features

1. **Upload Dialog with Progress Bars**:
   - Drag & drop or multi-file browse supporting `.pdf`, `.docx`, `.md`, `.txt`, `.csv` (up to 25MB).
   - Real-time animated progress bar per document and aggregated overall progress.
   - Status indicators (`Queued`, `Uploading`, `Vectorizing Chunks`, `✓ Indexed`, `Failed`).
   - Directly connects to `/api/v1/documents/upload` and `/api/v1/documents/uploadMultiple`.

2. **Knowledge Base Sidebar**:
   - Displays all indexed documents with filename, file size, pages, and chunk counts.
   - Live filtering / search input.
   - One-click scoping to switch between "All Documents" or a specific document.
   - Quick actions: Inspect chunks, Chat with document, Delete document.

3. **Grounded AI Chat Section**:
   - Active context status indicator with real-time token streaming toggle (`/chat/stream` via SSE).
   - **4 Feature Prompt Templates**:
     - 📄 *Summarize Key Points*
     - ❓ *Interview / Q&A Insights*
     - 📝 *Action Items & Deadlines*
     - 🔍 *Technical Concepts*
   - Chat history with markdown formatting, code snippet blocks, copy answer button, and expandable **Grounded Citations Drawer** displaying similarity scores, document filenames, page numbers, and chunk snippets.
   - Export chat to Markdown (`.md`) and Clear chat.

4. **Document Chunks Information Modal**:
   - Triggered by clicking any document in the sidebar.
   - Metric stat cards: *File Size*, *Vector Chunks*, *Total Pages*, *Uploaded Date*.
   - Displays all vector chunks (`Chunk #0`, `Chunk #1`, etc.) with code/text highlighting.
   - Action buttons: *Delete Document* and *Chat with Document*.

5. **Semantic Vector Similarity Search (`⌘ K` / `Ctrl+K`)**:
   - Global keyboard shortcut or header button.
   - Real-time vector search across embeddings with similarity score percentages.
   - "Ask about this chunk" action to insert snippets into chat.

6. **Backend Integration & Zero-CORS Vite Proxy**:
   - Vite proxy routes `/api` and `/chat` to `http://localhost:8081` (Spring Boot).
   - Automatic resilient fallback so the application can be explored immediately even before PostgreSQL pgvector or LLM API keys are configured.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v24)
- npm 9+

### Run Development Server
```bash
cd F:\DocChat\DocChat-Frontend
npm install
npm run dev
```
The app will be available at `http://localhost:5173`.

### Build for Production
```bash
npm run build
npm run preview
```

---

## ⚙️ Configuration

- Default backend port: `http://localhost:8081` (configured via `vite.config.ts` proxy).
- To override the backend URL, create a `.env` file:
  ```env
  VITE_API_URL=http://localhost:8081
  ```
