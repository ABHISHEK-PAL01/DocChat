import React, { useState } from 'react';
import { 
  Bot, 
  User, 
  Copy, 
  Check, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Clock
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ChatMessageItem, Citation } from '../types';

interface ChatMessageProps {
  message: ChatMessageItem;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);
  const [showCitations, setShowCitations] = useState(false);

  const isUser = message.role === 'user';

  const copyContent = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyCodeSnippet = (codeText: string, idx: number) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeIdx(idx);
    setTimeout(() => setCopiedCodeIdx(null), 2000);
  };

  if (isUser) {
    return (
      <div className="flex items-end justify-end space-x-3 mb-6 message-enter">
        <div className="max-w-[75%]">
          <div className="px-4 py-3 rounded-2xl rounded-br-sm bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20 text-sm leading-relaxed">
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
          {message.timestamp && (
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 text-right pr-1">{message.timestamp}</p>
          )}
        </div>
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-[#1a2847] dark:to-[#162040] border border-slate-300 dark:border-white/[0.08] flex items-center justify-center text-slate-600 dark:text-slate-300 flex-shrink-0 shadow-sm">
          <User className="w-4 h-4 stroke-[2]" />
        </div>
      </div>
    );
  }

  let codeBlockCounter = 0;

  return (
    <div className="flex items-start space-x-3 mb-6 group message-enter">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-sky-500/25 mt-0.5">
        <Bot className="w-4 h-4 stroke-[2.2]" />
      </div>

      <div className="flex-1 max-w-[85%]">
        <div className="rounded-2xl rounded-tl-sm bg-white dark:bg-[#0d1424] border border-black/[0.07] dark:border-white/[0.07] p-5 shadow-sm dark:shadow-black/20 hover:shadow-md dark:hover:shadow-black/30 transition-shadow">
          
          {/* Content */}
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => <p className="mb-3 last:mb-0 text-slate-700 dark:text-slate-200 leading-relaxed text-sm">{children}</p>,
                ul: ({ children }) => <ul className="list-disc pl-5 mb-3 space-y-1.5 text-slate-700 dark:text-slate-200">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pl-5 mb-3 space-y-1.5 text-slate-700 dark:text-slate-200">{children}</ol>,
                li: ({ children }) => <li className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{children}</li>,
                strong: ({ children }) => <strong className="font-bold text-slate-900 dark:text-white">{children}</strong>,
                h1: ({ children }) => <h1 className="text-lg font-bold text-slate-900 dark:text-white mb-2 mt-4 first:mt-0">{children}</h1>,
                h2: ({ children }) => <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2 mt-3 first:mt-0">{children}</h2>,
                h3: ({ children }) => <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1.5 mt-3 first:mt-0">{children}</h3>,
                code: ({ children }) => (
                  <code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.08] text-sky-700 dark:text-sky-300 text-xs font-mono border border-slate-200 dark:border-white/[0.06]">
                    {children}
                  </code>
                ),
                pre: ({ children }) => {
                  const currentIdx = codeBlockCounter++;
                  const codeString = String(children) || '';
                  return (
                    <div className="rounded-xl overflow-hidden my-3 border border-slate-800 dark:border-white/[0.1] bg-[#0d1117] text-slate-100">
                      <div className="px-4 py-2 bg-[#161b22] border-b border-white/[0.06] flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="flex space-x-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                          </div>
                          <span className="text-[11px] font-mono text-slate-500">code</span>
                        </div>
                        <button
                          onClick={() => copyCodeSnippet(codeString, currentIdx)}
                          className="flex items-center space-x-1.5 px-2 py-1 rounded-md hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all text-[11px] font-medium"
                        >
                          {copiedCodeIdx === currentIdx ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 text-xs font-mono overflow-x-auto text-slate-300 leading-relaxed custom-scrollbar">
                        {children}
                      </pre>
                    </div>
                  );
                },
                blockquote: ({ children }) => (
                  <blockquote className="border-l-2 border-sky-500 pl-4 py-1 my-3 text-slate-600 dark:text-slate-400 italic">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>

            {message.isStreaming && (
              <span className="inline-block w-0.5 h-4 ml-0.5 bg-sky-500 animate-pulse rounded-full align-middle" />
            )}
          </div>

          {/* Citations */}
          {message.citations && message.citations.length > 0 && (
            <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.06]">
              <button
                onClick={() => setShowCitations((prev) => !prev)}
                className="flex items-center space-x-2 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors group/btn"
              >
                <div className="w-5 h-5 rounded-md bg-sky-500/10 dark:bg-sky-500/15 flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-sky-500" />
                </div>
                <span>Grounded in {message.citations.length} source chunk{message.citations.length > 1 ? 's' : ''}</span>
                <div className="ml-auto">
                  {showCitations ? (
                    <ChevronUp className="w-3.5 h-3.5 transition-transform" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 transition-transform" />
                  )}
                </div>
              </button>

              {showCitations && (
                <div className="mt-3 space-y-2 animate-fade-in">
                  {message.citations.map((cite: Citation, idx: number) => {
                    const score = cite.similarityScore
                      ? Math.round(cite.similarityScore * 100)
                      : null;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl bg-slate-50 dark:bg-[#060c1a] border border-black/[0.06] dark:border-white/[0.06] p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center space-x-2 min-w-0">
                            <div className="w-5 h-5 rounded bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-3 h-3 text-sky-500" />
                            </div>
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{cite.fileName}</span>
                            {cite.pageNumber && (
                              <span className="text-[10px] text-slate-400 font-normal flex-shrink-0">p.{cite.pageNumber}</span>
                            )}
                          </div>
                          {score !== null && (
                            <span className={`flex-shrink-0 text-[10px] font-black px-2 py-0.5 rounded-full border ${
                              score >= 85 
                                ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20'
                                : score >= 70
                                ? 'bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-500/20'
                                : 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20'
                            }`}>
                              {score}% match
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 font-mono leading-relaxed bg-white dark:bg-[#030710] p-2.5 rounded-lg border border-black/[0.05] dark:border-white/[0.04] line-clamp-3">
                          {cite.snippet}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Bottom bar */}
          <div className="mt-3 pt-2.5 border-t border-black/[0.05] dark:border-white/[0.05] flex items-center justify-between">
            <div className="flex items-center space-x-1 text-[11px] text-slate-400 dark:text-slate-500">
              {message.responseTimeMs && (
                <>
                  <Clock className="w-3 h-3" />
                  <span className="font-mono">{message.responseTimeMs}ms</span>
                </>
              )}
            </div>
            <button
              onClick={copyContent}
              title="Copy response"
              className="flex items-center space-x-1.5 px-2 py-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all text-[11px] font-medium opacity-0 group-hover:opacity-100"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
        {message.timestamp && (
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 pl-1">{message.timestamp}</p>
        )}
      </div>
    </div>
  );
};
