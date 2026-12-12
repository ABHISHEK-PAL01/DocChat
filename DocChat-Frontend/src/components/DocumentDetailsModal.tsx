import React, { useState, useEffect } from 'react';
import { 
  X, 
  FileText, 
  Copy, 
  Check, 
  Layers, 
  FileBox, 
  Calendar, 
  Trash2, 
  MessageSquare, 
  CheckCircle2,
  HardDrive,
  Hash
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { chatApi } from '../api/chatApi';
import { MOCK_CHUNKS, MOCK_DEFAULT_CHUNKS } from '../api/mockData';

export const DocumentDetailsModal: React.FC = () => {
  const { 
    inspectDocument, 
    setInspectDocument, 
    setActiveScope, 
    deleteDoc 
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [copiedChunkIdx, setCopiedChunkIdx] = useState<number | null>(null);
  const [chunks, setChunks] = useState<string[]>([]);
  const [loadingChunks, setLoadingChunks] = useState(false);

  useEffect(() => {
    if (!inspectDocument) return;

    const loadChunks = async () => {
      setLoadingChunks(true);
      if (MOCK_CHUNKS[inspectDocument.id]) {
        setChunks(MOCK_CHUNKS[inspectDocument.id]);
        setLoadingChunks(false);
        return;
      }

      try {
        const result = await chatApi.searchSimilarity({
          query: inspectDocument.filename,
          documentId: inspectDocument.id,
          topK: 10,
        });

        if (result && result.matches && result.matches.length > 0) {
          setChunks(result.matches.map((m) => m.snippet));
          setLoadingChunks(false);
          return;
        }
      } catch (err) {
        console.warn('Vector chunk query fallback:', err);
      }

      setChunks(MOCK_DEFAULT_CHUNKS(inspectDocument.filename));
      setLoadingChunks(false);
    };

    loadChunks();
  }, [inspectDocument]);

  if (!inspectDocument) return null;

  const formatSize = (bytes: number): string => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  };

  const formatDate = (isoString?: string): string => {
    if (!isoString) return '08/08/2026';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return '08/08/2026';
    }
  };

  const copyId = () => {
    navigator.clipboard.writeText(inspectDocument.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyChunk = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedChunkIdx(idx);
    setTimeout(() => setCopiedChunkIdx(null), 2000);
  };

  const handleStartChatWithDoc = () => {
    setActiveScope(inspectDocument);
    setInspectDocument(null);
  };

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete "${inspectDocument.filename}"?`)) {
      await deleteDoc(inspectDocument.id);
      setInspectDocument(null);
    }
  };

  const shortId = inspectDocument.id.length > 18 
    ? `${inspectDocument.id.substring(0, 15)}...` 
    : inspectDocument.id;

  const statCards = [
    {
      icon: HardDrive,
      label: 'File Size',
      value: formatSize(inspectDocument.fileSize),
      gradient: 'from-sky-500 to-cyan-500',
      bg: 'bg-sky-50 dark:bg-sky-950/40',
      border: 'border-sky-100 dark:border-sky-500/15',
    },
    {
      icon: Layers,
      label: 'Vector Chunks',
      value: `${inspectDocument.totalChunks || chunks.length || 3} Chunks`,
      gradient: 'from-indigo-500 to-purple-500',
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
      border: 'border-indigo-100 dark:border-indigo-500/15',
    },
    {
      icon: FileBox,
      label: 'Total Pages',
      value: `${inspectDocument.totalPages || 1} Pages`,
      gradient: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      border: 'border-amber-100 dark:border-amber-500/15',
    },
    {
      icon: Calendar,
      label: 'Uploaded',
      value: formatDate(inspectDocument.createdAt),
      gradient: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      border: 'border-emerald-100 dark:border-emerald-500/15',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0d1424] border border-black/[0.08] dark:border-white/[0.1] shadow-modal dark:shadow-modal-dark flex flex-col max-h-[88vh] animate-scale-in">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/[0.06] dark:border-white/[0.06] flex items-start justify-between flex-shrink-0">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/25 flex-shrink-0">
              <FileText className="w-6 h-6 stroke-[1.8]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight leading-tight max-w-sm truncate">
                {inspectDocument.filename}
              </h2>
              <div className="flex items-center space-x-2 mt-1.5">
                <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">{shortId}</span>
                <button
                  onClick={copyId}
                  title="Copy Document UUID"
                  className="p-0.5 rounded text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                </button>
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <div className="flex items-center space-x-1 text-[10px] font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-2.5 h-2.5 stroke-[3]" />
                  <span>INDEXED</span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => setInspectDocument(null)}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stat Cards */}
        <div className="px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-3 border-b border-black/[0.06] dark:border-white/[0.06] flex-shrink-0">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`rounded-xl p-3.5 ${stat.bg} border ${stat.border}`}
              >
                <div className="flex items-center space-x-1.5 mb-2">
                  <div className={`w-5 h-5 rounded-md bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white`}>
                    <Icon className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{stat.label}</span>
                </div>
                <div className="text-sm font-black text-slate-900 dark:text-white">{stat.value}</div>
              </div>
            );
          })}
        </div>

        {/* Chunks Section */}
        <div className="p-6 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 rounded bg-indigo-500/10 flex items-center justify-center">
                <Layers className="w-3 h-3 text-indigo-500" />
              </div>
              <span className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider">Indexed Vector Chunks</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Sample Preview</span>
          </div>

          {loadingChunks ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <Layers className="w-4 h-4 text-indigo-500 animate-pulse" />
              </div>
              <p className="text-xs font-medium text-slate-400 dark:text-slate-500">Loading vector chunks...</p>
            </div>
          ) : (
            chunks.map((content, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-black/[0.07] dark:border-white/[0.07] overflow-hidden"
              >
                {/* Chunk header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-white/[0.03] border-b border-black/[0.06] dark:border-white/[0.06]">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1.5 text-[11px] font-black text-slate-500 dark:text-slate-400 font-mono">
                      <Hash className="w-3 h-3" />
                      <span>Chunk {idx}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => copyChunk(content, idx)}
                    className="flex items-center space-x-1.5 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-all"
                  >
                    {copiedChunkIdx === idx ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span className="text-emerald-500">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                {/* Chunk content */}
                <div className="p-4 font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap bg-white dark:bg-[#070c18]">
                  {content}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between flex-shrink-0 bg-slate-50/60 dark:bg-black/20 rounded-b-2xl">
          <button
            onClick={handleDelete}
            className="flex items-center space-x-2 text-xs font-semibold text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 px-3 py-2 rounded-xl transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Document</span>
          </button>

          <div className="flex items-center space-x-2.5">
            <button
              onClick={() => setInspectDocument(null)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.06] transition-all"
            >
              Close
            </button>
            <button
              onClick={handleStartChatWithDoc}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-button flex items-center space-x-2 transition-all hover:scale-105 active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat with Document</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
