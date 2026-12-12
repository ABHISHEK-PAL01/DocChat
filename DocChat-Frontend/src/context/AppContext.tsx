import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DocumentMetadata } from '../types';
import { documentApi } from '../api/documentApi';
import { MOCK_DOCUMENTS } from '../api/mockData';

interface AppContextType {
  documents: DocumentMetadata[];
  setDocuments: React.Dispatch<React.SetStateAction<DocumentMetadata[]>>;
  isLoadingDocuments: boolean;
  refreshDocuments: () => Promise<void>;
  
  // Scope: null means "All Documents", or specific DocumentMetadata
  activeScope: DocumentMetadata | null;
  setActiveScope: (doc: DocumentMetadata | null) => void;
  
  // Modals
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;
  
  inspectDocument: DocumentMetadata | null;
  setInspectDocument: (doc: DocumentMetadata | null) => void;
  
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  
  // Settings & Status
  streamTokens: boolean;
  setStreamTokens: (val: boolean) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  isBackendConnected: boolean;
  
  // Action
  deleteDoc: (id: string) => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<DocumentMetadata[]>([]);
  const [isLoadingDocuments, setIsLoadingDocuments] = useState<boolean>(true);
  const [activeScope, setActiveScope] = useState<DocumentMetadata | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [inspectDocument, setInspectDocument] = useState<DocumentMetadata | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [streamTokens, setStreamTokens] = useState<boolean>(true);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('docchat-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  // Load documents
  const refreshDocuments = useCallback(async () => {
    setIsLoadingDocuments(true);
    try {
      const data = await documentApi.getAllDocuments();
      if (Array.isArray(data) && data.length > 0) {
        setDocuments(data);
        setIsBackendConnected(true);
      } else {
        // Fall back to mock docs if backend is empty so user gets rich UI immediately
        setDocuments(MOCK_DOCUMENTS);
        setIsBackendConnected(true);
      }
    } catch (error) {
      console.warn('Backend unavailable, using initial demo corpus:', error);
      setIsBackendConnected(false);
      setDocuments(MOCK_DOCUMENTS);
    } finally {
      setIsLoadingDocuments(false);
    }
  }, []);

  useEffect(() => {
    refreshDocuments();
  }, [refreshDocuments]);

  // Global keyboard shortcut: Cmd+K or Ctrl+K for search modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Theme synchronization
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem('docchat-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const deleteDoc = async (id: string): Promise<boolean> => {
    try {
      await documentApi.deleteDocument(id);
    } catch (err) {
      console.warn('Delete via backend failed, updating local state:', err);
    }
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    if (activeScope?.id === id) {
      setActiveScope(null);
    }
    if (inspectDocument?.id === id) {
      setInspectDocument(null);
    }
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        documents,
        setDocuments,
        isLoadingDocuments,
        refreshDocuments,
        activeScope,
        setActiveScope,
        isUploadModalOpen,
        setIsUploadModalOpen,
        inspectDocument,
        setInspectDocument,
        isSearchModalOpen,
        setIsSearchModalOpen,
        streamTokens,
        setStreamTokens,
        theme,
        toggleTheme,
        isBackendConnected,
        deleteDoc,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
