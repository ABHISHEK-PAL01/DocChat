import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Sparkles, 
  FileText, 
  ArrowRight, 
  Loader2,
  Percent,
  Command
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { chatApi } from '../api/chatApi';
import { Citation } from '../types';
import { MOCK_SEARCH_RESULTS } from '../api/mockData';

interface ChunkSearchModalProps {
  onInsertToChat?: (text: string) => void;
}

export const ChunkSearchModal: React.FC<ChunkSearchModalProps> = ({ onInsertToChat }) => {
  const { isSearchModalOpen, setIsSearchModalOpen, activeScope } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Citation[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  if (!isSearchModalOpen) return null;

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const response = await chatApi.searchSimilarity({
        query: query.trim(),
        documentId: activeScope ? activeScope.id : undefined,
        topK: 8,
      });

      if (response && response.matches) {
        setResults(response.matches);
      } else {
        setResults(MOCK_SEARCH_RESULTS);
      }
    } catch (err) {
      console.warn('Semantic similarity search fallback:', err);
      const qLower = query.toLowerCase();
      const filtered = MOCK_SEARCH_RESULTS.filter(
        (r) => r.snippet.toLowerCase().includes(qLower) || r.fileName.toLowerCase().includes(qLower)
      );
      setResults(filtered.length > 0 ? filtered : MOCK_SEARCH_RESULTS);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectChunk = (snippet: string) => {
    if (onInsertToChat) {
      onInsertToChat(`Regarding this chunk from vector search: "${snippet}" - can you explain it?`);
    }
    setIsSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fade-in" onClick={(e) => { if (e.target === e.currentTarget) setIsSearchModalOpen(false); }}>
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0d1424] border border-black/[0.08] dark:border-white/[0.1] shadow-modal dark:shadow-modal-dark flex flex-col max-h-[70vh] animate-scale-in">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-sm shadow-indigo-500/25">
              <Command className="w-4 h-4 stroke-[2]" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Semantic Vector Search</h2>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">Search across indexed chunk embeddings</p>
            </div>
          </div>
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearch} className="px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.06] flex-shrink-0">
          <div className="relative flex items-center">
            {isSearching ? (
              <Loader2 className="w-4 h-4 text-slate-400 absolute left-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
            )}
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search concepts, clauses, facts across vector chunks..."
              className="w-full pl-11 pr-28 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] focus:border-indigo-400 dark:focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/10 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-all font-medium"
            />
            <div className="absolute right-3 flex items-center space-x-2">
              <button
                type="submit"
                disabled={isSearching || !query.trim()}
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 disabled:opacity-40 text-white text-xs font-bold transition-all shadow-sm"
              >
                Search
              </button>
            </div>
          </div>
          {activeScope && (
            <div className="mt-2 flex items-center space-x-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>Scoped to: <strong>{activeScope.filename}</strong></span>
            </div>
          )}
        </form>

        {/* Results */}
        <div className="p-5 flex-1 overflow-y-auto custom-scrollbar">
          {results === null ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 w-14 h-14 rounded-2xl bg-indigo-500 blur-xl opacity-20 animate-glow-pulse" />
                <div className="relative w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-indigo-500 stroke-[1.5]" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Search vector chunks</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs leading-relaxed">
                  Type a semantic search query to find matching embeddings across your indexed documents.
                </p>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">No matching chunks found</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Try a different search query</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  {results.length} matches found
                </span>
                {activeScope && (
                  <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold">scoped</span>
                )}
              </div>
              {results.map((chunk, idx) => {
                const scorePercent = chunk.similarityScore 
                  ? Math.round(chunk.similarityScore * 100) 
                  : 85;
                const scoreColor = scorePercent >= 85 
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20'
                  : scorePercent >= 70
                  ? 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/20'
                  : 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20';
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] overflow-hidden hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:shadow-sm transition-all group/chunk"
                  >
                    {/* Chunk meta header */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-white/[0.02] border-b border-black/[0.05] dark:border-white/[0.05]">
                      <div className="flex items-center space-x-2 min-w-0">
                        <div className="w-6 h-6 rounded bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-3.5 h-3.5 text-sky-500" />
                        </div>
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{chunk.fileName}</span>
                        {chunk.chunkIndex !== undefined && (
                          <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">#{chunk.chunkIndex}</span>
                        )}
                        {chunk.pageNumber !== undefined && (
                          <span className="text-[10px] text-slate-400 flex-shrink-0">p.{chunk.pageNumber}</span>
                        )}
                      </div>
                      <div className={`flex items-center space-x-1 px-2 py-0.5 rounded-full border text-[10px] font-black flex-shrink-0 ${scoreColor}`}>
                        <Percent className="w-2.5 h-2.5" />
                        <span>{scorePercent}%</span>
                      </div>
                    </div>
                    {/* Chunk snippet */}
                    <div className="p-4">
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-mono bg-slate-50 dark:bg-[#070c18] p-3 rounded-lg border border-black/[0.05] dark:border-white/[0.04] leading-relaxed line-clamp-4">
                        {chunk.snippet}
                      </p>
                      <div className="flex justify-end mt-2.5">
                        <button
                          onClick={() => handleSelectChunk(chunk.snippet)}
                          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:bg-indigo-500 dark:hover:bg-indigo-500 transition-all group-hover/chunk:opacity-100"
                        >
                          <span>Ask about this</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
