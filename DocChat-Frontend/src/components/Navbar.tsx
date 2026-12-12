import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  ExternalLink, 
  Sun, 
  Moon, 
  ChevronDown, 
  Check, 
  Sparkles,
  Server,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { 
    documents, 
    activeScope, 
    setActiveScope, 
    setIsSearchModalOpen,
    theme, 
    toggleTheme,
    isBackendConnected
  } = useApp();

  const [isScopeDropdownOpen, setIsScopeDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsScopeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalDocuments = documents.length;

  return (
    <header className="h-14 border-b border-black/[0.06] dark:border-white/[0.06] bg-white/95 dark:bg-[#0a0e1a]/95 backdrop-blur-2xl px-5 flex items-center justify-between select-none relative z-30 shadow-sm">
      {/* Subtle gradient line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      {/* Left: Brand */}
      <div className="flex items-center space-x-3">
        <div className="relative group cursor-pointer flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/30 text-white transition-all duration-300 group-hover:scale-105 group-hover:shadow-sky-500/50 group-hover:shadow-xl">
            <BookOpen className="w-4 h-4 stroke-[2.2]" />
          </div>
          {/* Live dot with ping */}
          <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-[#0a0e1a] rounded-full">
            {isBackendConnected && (
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className="font-black text-[15px] tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              DocChat
            </span>
            <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-sky-500/10 to-indigo-500/10 border border-sky-500/20 dark:border-sky-500/25">
              <Zap className="w-2.5 h-2.5 text-sky-500 fill-sky-500" />
              <span className="text-[10px] font-bold tracking-wide text-sky-600 dark:text-sky-400">AI RAG</span>
            </div>
            <div
              title={isBackendConnected ? "Connected to Spring Boot Backend (Port 8081)" : "Backend offline - Running in Demo mode"}
              className={`hidden sm:flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                isBackendConnected
                  ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25"
                  : "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25"
              }`}
            >
              <Server className="w-2.5 h-2.5" />
              <span>{isBackendConnected ? "LIVE 8081" : "DEMO"}</span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-wide hidden sm:block">
            Spring AI · pgvector · OpenAI
          </div>
        </div>
      </div>

      {/* Center: Scope Selector */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsScopeDropdownOpen((prev) => !prev)}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all duration-200 ${
            isScopeDropdownOpen
              ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-400 dark:border-sky-500/50 text-sky-700 dark:text-sky-300 shadow-sm shadow-sky-500/10'
              : 'bg-slate-50 hover:bg-white dark:bg-white/[0.04] dark:hover:bg-white/[0.07] border-black/[0.08] dark:border-white/[0.08] hover:border-sky-300 dark:hover:border-sky-500/40 text-slate-700 dark:text-slate-200 shadow-sm'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${activeScope ? 'bg-indigo-500' : 'bg-sky-500'}`}
            style={{ boxShadow: activeScope ? '0 0 6px rgba(99,102,241,0.8)' : '0 0 6px rgba(14,165,233,0.8)' }}
          />
          <span className="max-w-[200px] truncate">
            {activeScope ? activeScope.filename : `All Documents (${totalDocuments})`}
          </span>
          <ChevronDown className={`w-3 h-3 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isScopeDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {isScopeDropdownOpen && (
          <div className="dropdown-menu absolute left-1/2 -translate-x-1/2 mt-2 w-80 rounded-2xl bg-white dark:bg-[#0d1424] border border-black/[0.08] dark:border-white/[0.1] shadow-modal dark:shadow-modal-dark py-1.5 z-50 overflow-hidden">
            <div className="px-4 py-2.5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-black/[0.06] dark:border-white/[0.06] flex items-center space-x-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Select Context Scope</span>
            </div>
            
            <button
              onClick={() => { setActiveScope(null); setIsScopeDropdownOpen(false); }}
              className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all duration-150 group ${
                activeScope === null
                  ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300'
                  : 'hover:bg-slate-50 dark:hover:bg-white/[0.04] text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3 truncate">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${activeScope === null ? 'bg-sky-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
                <div>
                  <div className="text-xs font-semibold">All Documents</div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500">{totalDocuments} documents indexed</div>
                </div>
              </div>
              {activeScope === null && <Check className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" />}
            </button>

            {documents.length > 0 && (
              <div className="border-t border-black/[0.05] dark:border-white/[0.05]">
                <div className="px-4 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Individual Documents</div>
                <div className="max-h-52 overflow-y-auto custom-scrollbar">
                  {documents.map((doc) => {
                    const isSelected = activeScope?.id === doc.id;
                    return (
                      <button
                        key={doc.id}
                        onClick={() => { setActiveScope(doc); setIsScopeDropdownOpen(false); }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-all duration-150 ${
                          isSelected
                            ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300'
                            : 'hover:bg-slate-50 dark:hover:bg-white/[0.04] text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5 truncate">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isSelected ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
                          <span className="text-xs truncate font-medium">{doc.filename}</span>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-1.5">
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-white dark:bg-white/[0.04] dark:hover:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.08] hover:border-sky-300 dark:hover:border-sky-500/40 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-all duration-200 group shadow-sm"
        >
          <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 transition-colors" />
          <span className="hidden sm:inline">Search Chunks</span>
          <kbd className="hidden sm:flex items-center px-1.5 py-0.5 rounded-md bg-white dark:bg-white/[0.08] border border-black/[0.1] dark:border-white/[0.1] text-[10px] text-slate-400 font-mono">
            ⌘K
          </kbd>
        </button>

        <a
          href="http://localhost:8081/swagger-ui/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all duration-200"
        >
          <span>Swagger API</span>
          <ExternalLink className="w-3 h-3" />
        </a>

        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-50 hover:bg-white dark:bg-white/[0.04] dark:hover:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.08] transition-all duration-200 shadow-sm hover:scale-105 active:scale-95"
        >
          <div className={`transition-all duration-500 ${theme === 'dark' ? 'text-amber-400 rotate-0 scale-100' : 'text-sky-600 rotate-180 scale-100'}`}>
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </div>
        </button>
      </div>
    </header>
  );
};
