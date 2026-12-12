import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { UploadModal } from './components/UploadModal';
import { DocumentDetailsModal } from './components/DocumentDetailsModal';
import { ChunkSearchModal } from './components/ChunkSearchModal';

const AppContent: React.FC = () => {
  const [insertPrompt, setInsertPrompt] = useState<string | undefined>(undefined);

  return (
    <div className="w-screen h-screen flex flex-col bg-slate-50 dark:bg-[#050914] text-slate-800 dark:text-slate-100 overflow-hidden font-sans transition-colors duration-200">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Main Layout: Sidebar (Knowledge Base) + Chat Area */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <ChatArea 
          externalPrompt={insertPrompt} 
          onClearExternalPrompt={() => setInsertPrompt(undefined)} 
        />
      </div>

      {/* Modals & Dialogs */}
      <UploadModal />
      <DocumentDetailsModal />
      <ChunkSearchModal onInsertToChat={(text) => setInsertPrompt(text)} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
