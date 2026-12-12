import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Download, 
  RotateCcw, 
  FileText, 
  HelpCircle, 
  CheckSquare, 
  Cpu, 
  Zap, 
  Loader2, 
  ArrowRight, 
  Wand2 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ChatMessage } from './ChatMessage';
import { ChatMessageItem } from '../types';
import { chatApi } from '../api/chatApi';
import { MOCK_CHAT_RESPONSE } from '../api/mockData';

const FEATURE_TEMPLATES = [
  {
    icon: FileText,
    gradient: 'from-sky-500 to-cyan-400',
    lightBg: 'bg-sky-50/70 dark:bg-sky-950/30',
    border: 'border-sky-200/80 dark:border-sky-500/15',
    hoverBorder: 'hover:border-sky-400/80 dark:hover:border-sky-400/40',
    iconColor: 'text-sky-600 dark:text-sky-400',
    glow: 'shadow-sky-500/20',
    title: 'Summarize Key Points',
    description: 'Get executive highlights and key takeaways from your document.',
    prompt: 'Please provide a clear and concise executive summary of the key points in this document, highlighting major takeaways.',
  },
  {
    icon: HelpCircle,
    gradient: 'from-rose-500 to-pink-400',
    lightBg: 'bg-rose-50/70 dark:bg-rose-950/30',
    border: 'border-rose-200/80 dark:border-rose-500/15',
    hoverBorder: 'hover:border-rose-400/80 dark:hover:border-rose-400/40',
    iconColor: 'text-rose-600 dark:text-rose-400',
    glow: 'shadow-rose-500/20',
    title: 'Interview / Q&A Insights',
    description: 'Extract critical questions and answers covered in the text.',
    prompt: 'What are the most critical interview questions, architectural discussions, and answers covered in this document?',
  },
  {
    icon: CheckSquare,
    gradient: 'from-amber-500 to-orange-400',
    lightBg: 'bg-amber-50/70 dark:bg-amber-950/30',
    border: 'border-amber-200/80 dark:border-amber-500/15',
    hoverBorder: 'hover:border-amber-400/80 dark:hover:border-amber-400/40',
    iconColor: 'text-amber-600 dark:text-amber-400',
    glow: 'shadow-amber-500/20',
    title: 'Action Items & Deadlines',
    description: 'List actionable takeaways, deadlines, and responsibilities.',
    prompt: 'List all actionable takeaways, deadlines, technical recommendations, and operational responsibilities mentioned in the text.',
  },
  {
    icon: Cpu,
    gradient: 'from-indigo-500 to-purple-400',
    lightBg: 'bg-indigo-50/70 dark:bg-indigo-950/30',
    border: 'border-indigo-200/80 dark:border-indigo-500/15',
    hoverBorder: 'hover:border-indigo-400/80 dark:hover:border-indigo-400/40',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    glow: 'shadow-indigo-500/20',
    title: 'Technical Concepts',
    description: 'Explain core technical concepts and architecture patterns.',
    prompt: 'Explain the core technical concepts, design patterns, and architecture described in this document in detail.',
  },
];

interface ChatAreaProps {
  externalPrompt?: string;
  onClearExternalPrompt?: () => void;
}

export const ChatArea: React.FC<ChatAreaProps> = ({ externalPrompt, onClearExternalPrompt }) => {
  const { activeScope, streamTokens, setStreamTokens } = useApp();

  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (externalPrompt) {
      setInputQuestion(externalPrompt);
      if (onClearExternalPrompt) onClearExternalPrompt();
      textareaRef.current?.focus();
    }
  }, [externalPrompt, onClearExternalPrompt]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const question = (textToSend || inputQuestion).trim();
    if (!question || isLoading) return;

    setInputQuestion('');

    const userMessage: ChatMessageItem = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const botMessageId = 'bot-' + Date.now();
    const assistantMessage: ChatMessageItem = {
      id: botMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isStreaming: streamTokens,
    };

    setMessages((prev) => [...prev, assistantMessage]);

    const startTime = Date.now();

    if (streamTokens) {
      try {
        let accumulatedText = '';
        await chatApi.streamQuestion(
          {
            question,
            documentId: activeScope ? activeScope.id : undefined,
          },
          (token) => {
            accumulatedText += token;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === botMessageId
                  ? { ...m, content: accumulatedText, isStreaming: true }
                  : m
              )
            );
          }
        );

        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMessageId
              ? {
                  ...m,
                  isStreaming: false,
                  responseTimeMs: Date.now() - startTime,
                }
              : m
          )
        );
      } catch (streamError) {
        console.warn('Streaming endpoint unavailable, using standard query/mock fallback:', streamError);
        handleFallbackResponse(question, botMessageId, startTime);
      } finally {
        setIsLoading(false);
      }
    } else {
      try {
        const response = await chatApi.askQuestion({
          question,
          documentId: activeScope ? activeScope.id : undefined,
        });

        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMessageId
              ? {
                  ...m,
                  content: response.answer,
                  citations: response.citations,
                  responseTimeMs: response.responseTimeMs || Date.now() - startTime,
                  isStreaming: false,
                }
              : m
          )
        );
      } catch (queryError) {
        console.warn('Backend query error, using mock data:', queryError);
        handleFallbackResponse(question, botMessageId, startTime);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleFallbackResponse = (question: string, botMessageId: string, startTime: number) => {
    const mockRes = MOCK_CHAT_RESPONSE(question, activeScope?.filename);
    
    let currentLen = 0;
    const fullText = mockRes.answer;
    const interval = setInterval(() => {
      currentLen += 12;
      if (currentLen >= fullText.length) {
        clearInterval(interval);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMessageId
              ? {
                  ...m,
                  content: fullText,
                  citations: mockRes.citations,
                  responseTimeMs: Date.now() - startTime,
                  isStreaming: false,
                }
              : m
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMessageId
              ? { ...m, content: fullText.substring(0, currentLen), isStreaming: true }
              : m
          )
        );
      }
    }, 40);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => { setMessages([]); };

  const exportChat = () => {
    const text = messages
      .map((m) => `[${m.timestamp}] ${m.role.toUpperCase()}:\n${m.content}\n`)
      .join('\n---\n\n');
    const blob = new Blob([text], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DocChat-Export-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const contextLabel = activeScope
    ? `${activeScope.filename}`
    : 'All Uploaded Documents';

  return (
    <main className="flex-1 h-[calc(100vh-3.5rem)] bg-white dark:bg-[#030712] flex flex-col relative overflow-hidden select-text bg-dot-pattern">
      
      {/* Top Context & Controls Bar */}
      <div className="h-11 border-b border-black/[0.05] dark:border-white/[0.05] px-5 flex items-center justify-between bg-white/90 dark:bg-[#030712]/90 backdrop-blur-xl z-10 flex-shrink-0">
        <div className="flex items-center space-x-2.5">
          {/* Animated status dot */}
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs">
            Context:{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">{contextLabel}</span>
          </span>
        </div>

        <div className="flex items-center space-x-1">
          {/* Stream toggle */}
          <label className="flex items-center space-x-2 cursor-pointer select-none group px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors">
            <div className="relative inline-flex items-center">
              <input
                type="checkbox"
                checked={streamTokens}
                onChange={(e) => setStreamTokens(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-7 h-3.5 bg-slate-200 dark:bg-white/[0.1] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-sky-500 shadow-inner" />
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
              Stream
            </span>
          </label>

          {messages.length > 0 && (
            <>
              <button
                onClick={exportChat}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-all text-[11px] font-medium"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
              <button
                onClick={clearChat}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all text-[11px] font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center px-6 pb-20 animate-fade-in">
            <div className="w-full max-w-2xl mx-auto text-center space-y-10">
              
              {/* Hero — gradient orb behind icon */}
              <div className="flex justify-center">
                <div className="relative">
                  {/* Soft animated gradient orb */}
                  <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-purple-500/20 blur-3xl animate-pulse" />
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-400/20 to-indigo-500/20 blur-xl" />
                  {/* Icon shell */}
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-sky-500/40 ring-1 ring-white/20">
                    <Wand2 className="w-7 h-7 stroke-[1.8]" />
                  </div>
                </div>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <h1 className="text-4xl font-black tracking-tight leading-none">
                  <span className="bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                    DocChat
                  </span>
                  <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                    {' '}AI
                  </span>
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                  Upload documents and chat naturally. Get grounded answers with source citations and page numbers.
                </p>
              </div>

              {/* Template Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FEATURE_TEMPLATES.map((tmpl, idx) => {
                  const IconComponent = tmpl.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(tmpl.prompt)}
                      className={`group relative p-4 rounded-2xl border ${tmpl.border} ${tmpl.hoverBorder} ${tmpl.lightBg} text-left transition-all duration-200 hover:shadow-lg ${tmpl.glow} hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] overflow-hidden`}
                    >
                      {/* Shimmer sweep on hover */}
                      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out" />

                      <div className="flex items-start gap-3">
                        {/* Gradient icon badge */}
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tmpl.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-md`}>
                          <IconComponent className="w-4 h-4 stroke-[2.2]" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-xs font-bold ${tmpl.iconColor}`}>{tmpl.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0" />
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed line-clamp-2">
                            {tmpl.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto px-5 py-6 space-y-1">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex items-center space-x-2 py-3 pl-14">
                <div className="flex space-x-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-500/70 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-500/70 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-500/70 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="px-5 pb-5 pt-2 bg-gradient-to-t from-white dark:from-[#030712] via-white/95 dark:via-[#030712]/95 to-transparent flex-shrink-0">
        <div className="max-w-4xl mx-auto">
          {/* Glass input card */}
          <div className="relative rounded-2xl bg-white dark:bg-[#0b1221] border border-black/[0.08] dark:border-white/[0.08] focus-within:border-sky-400/70 dark:focus-within:border-sky-500/50 focus-within:ring-4 focus-within:ring-sky-500/[0.08] shadow-xl shadow-black/[0.06] dark:shadow-black/40 transition-all duration-200">
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputQuestion}
              onChange={(e) => setInputQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                activeScope
                  ? `Ask about ${activeScope.filename}...`
                  : 'Ask a question across all documents...'
              }
              className="w-full pl-5 pr-14 py-4 bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500/70 focus:outline-none resize-none max-h-36 custom-scrollbar leading-relaxed"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputQuestion.trim()}
              className="absolute right-3 bottom-3 w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-25 disabled:cursor-not-allowed flex items-center justify-center text-white shadow-lg shadow-sky-500/30 transition-all duration-150 hover:scale-105 active:scale-95"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              )}
            </button>
          </div>
          
          {/* Hint bar */}
          <div className="mt-2.5 px-1 flex items-center justify-between">
            <div className="flex items-center space-x-1 text-[11px] text-slate-400 dark:text-slate-500">
              <kbd className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/[0.07] text-[10px] font-mono">↵</kbd>
              <span>send</span>
              <span className="mx-0.5 opacity-40">·</span>
              <kbd className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/[0.07] text-[10px] font-mono">⇧↵</kbd>
              <span>newline</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-sky-600/80 dark:text-sky-400/70">
              <Zap className="w-3 h-3 fill-sky-500 text-sky-500" />
              <span>Grounded RAG</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
