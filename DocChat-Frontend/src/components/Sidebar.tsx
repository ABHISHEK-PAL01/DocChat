import React, { useState, useMemo, useRef } from 'react';
import { 
  Database, 
  UploadCloud, 
  Search, 
  CheckCircle2, 
  Layers, 
  Trash2, 
  Info,
  Files,
  X,
  FileUp
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DocumentMetadata } from '../types';

export const Sidebar: React.FC = () => {
  const { 
    documents, 
    activeScope, 
    setActiveScope, 
    setIsUploadModalOpen, 
    setInspectDocument,
    deleteDoc 
  } = useApp();

  const [searchFilter, setSearchFilter] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocuments = useMemo(() => {
    if (!searchFilter.trim()) return documents;
    const q = searchFilter.toLowerCase();
    return documents.filter((d) => d.filename.toLowerCase().includes(q));
  }, [documents, searchFilter]);

  const formatSize = (bytes: number): string => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  };

  const getFileBadge = (filename: string) => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return { label: 'PDF', cls: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/20', dot: 'bg-rose-500' };
      case 'md':
      case 'markdown':
        return { label: 'MD', cls: 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/20', dot: 'bg-purple-500' };
      case 'csv':
        return { label: 'CSV', cls: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20', dot: 'bg-emerald-500' };
      case 'doc':
      case 'docx':
        return { label: 'DOC', cls: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20', dot: 'bg-blue-500' };
      default:
        return { label: 'TXT', cls: 'bg-slate-100 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-500/20', dot: 'bg-slate-500' };
    }
  };

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDraggingOver(true); };
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDraggingOver(false); };
  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); setIsDraggingOver(false); setIsUploadModalOpen(true); };

  return (
    <aside className="w-72 h-[calc(100vh-3.5rem)] bg-slate-50/80 dark:bg-[#070c18] border-r border-black/[0.06] dark:border-white/[0.06] flex flex-col flex-shrink-0 select-none">
      
      {/* Knowledge Base Header */}
      <div className="px-4 py-3.5 border-b border-black/[0.06] dark:border-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-sky-500/25">
              <Database className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-slate-800 dark:text-slate-100 tracking-wide">Knowledge Base</h2>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{documents.length} documents indexed</p>
            </div>
          </div>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="w-6 h-6 rounded-lg bg-sky-500 hover:bg-sky-400 flex items-center justify-center text-white shadow-sm shadow-sky-500/30 transition-all hover:scale-105 active:scale-95"
            title="Upload documents"
          >
            <FileUp className="w-3 h-3 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Upload Dropzone */}
      <div className="px-3 py-2.5">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => setIsUploadModalOpen(true)}
          className={`relative border-2 border-dashed rounded-xl p-3.5 flex items-center space-x-3 cursor-pointer transition-all duration-200 group overflow-hidden ${
            isDraggingOver
              ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 scale-[0.98]'
              : 'border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] hover:border-sky-300 dark:hover:border-sky-500/40 hover:bg-sky-50/50 dark:hover:bg-sky-950/20'
          }`}
        >
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
            isDraggingOver 
              ? 'bg-sky-500 text-white scale-110' 
              : 'bg-slate-100 dark:bg-white/[0.06] text-sky-500 group-hover:bg-sky-100 dark:group-hover:bg-sky-500/10 group-hover:scale-105'
          }`}>
            <UploadCloud className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
              {isDraggingOver ? 'Drop to upload!' : 'Upload documents'}
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">PDF, Word, MD, TXT, CSV</p>
          </div>
        </div>
      </div>

      {/* All Documents Selector */}
      <div className="px-3 pb-2">
        <button
          onClick={() => setActiveScope(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all duration-150 group ${
            activeScope === null
              ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-300 dark:border-sky-500/40 shadow-sm'
              : 'bg-white dark:bg-white/[0.03] border-transparent hover:border-black/[0.07] dark:hover:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.05]'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
              activeScope === null 
                ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30' 
                : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400 group-hover:bg-sky-50 dark:group-hover:bg-sky-500/10 group-hover:text-sky-500'
            }`}>
              <Files className="w-3.5 h-3.5 stroke-[2]" />
            </div>
            <div className="text-left">
              <div className={`text-xs font-bold ${activeScope === null ? 'text-sky-700 dark:text-sky-300' : 'text-slate-700 dark:text-slate-200'}`}>All Documents</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500">Search full corpus</div>
            </div>
          </div>
          <span className={`text-[11px] font-bold font-mono px-2 py-0.5 rounded-lg ${
            activeScope === null 
              ? 'bg-sky-500 text-white' 
              : 'bg-slate-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400'
          }`}>
            {documents.length}
          </span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="px-3 pb-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-8 pr-7 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-sky-400 dark:focus:border-sky-500/60 focus:ring-2 focus:ring-sky-500/15 transition-all"
          />
          {searchFilter && (
            <button
              onClick={() => setSearchFilter('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Documents List Header */}
      <div className="px-4 py-1.5 flex items-center justify-between border-t border-b border-black/[0.05] dark:border-white/[0.05] bg-slate-100/60 dark:bg-black/20">
        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          Documents · {filteredDocuments.length}
        </span>
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Status</span>
      </div>

      {/* Document Items */}
      <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1.5 custom-scrollbar">
        {filteredDocuments.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center">
              <Database className="w-6 h-6 text-slate-300 dark:text-slate-600" />
            </div>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 max-w-[160px] leading-relaxed">
              {searchFilter ? `No files match "${searchFilter}"` : 'No documents indexed yet'}
            </p>
            {!searchFilter && (
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="text-xs font-semibold text-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                Upload your first document →
              </button>
            )}
          </div>
        ) : (
          filteredDocuments.map((doc: DocumentMetadata) => {
            const isScoped = activeScope?.id === doc.id;
            const badge = getFileBadge(doc.filename);
            return (
              <div
                key={doc.id}
                onClick={() => setInspectDocument(doc)}
                className={`group relative rounded-xl border p-3 cursor-pointer transition-all duration-200 ${
                  isScoped
                    ? 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-500/40 shadow-sm'
                    : 'bg-white dark:bg-white/[0.03] border-transparent hover:border-black/[0.07] dark:hover:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.05] hover:shadow-sm'
                }`}
              >
                {/* Active bar */}
                {isScoped && (
                  <span className="absolute left-0 top-3 bottom-3 w-0.5 bg-indigo-500 rounded-r-full" />
                )}

                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start space-x-2 min-w-0">
                    <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black border mt-0.5 flex-shrink-0 ${badge.cls}`}>
                      {badge.label}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-semibold truncate transition-colors ${
                          isScoped ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-200 group-hover:text-sky-600 dark:group-hover:text-sky-300'
                        }`}
                        title={doc.filename}
                      >
                        {doc.filename}
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium">
                        {formatSize(doc.fileSize)} · {doc.totalPages || 1}p
                      </div>
                    </div>
                  </div>

                  {/* Hover actions */}
                  <div className="opacity-0 group-hover:opacity-100 flex items-center space-x-0.5 transition-opacity flex-shrink-0">
                    <button
                      title="Inspect chunks"
                      onClick={(e) => { e.stopPropagation(); setInspectDocument(doc); }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 transition-all"
                    >
                      <Info className="w-3 h-3" />
                    </button>
                    <button
                      title="Delete document"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete "${doc.filename}" and its vector embeddings?`)) { deleteDoc(doc.id); }
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-2 pt-2 border-t border-black/[0.05] dark:border-white/[0.05] flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-slate-400 dark:text-slate-500">
                    <Layers className="w-3 h-3" />
                    <span className="text-[10px] font-medium">{doc.totalChunks || 0} chunks</span>
                  </div>
                  <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                    <span className="text-[10px] font-bold capitalize">{doc.status.toLowerCase()}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => { if (e.target.files && e.target.files.length > 0) { setIsUploadModalOpen(true); } }}
      />
    </aside>
  );
};
