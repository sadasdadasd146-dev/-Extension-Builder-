import React, { useState } from 'react';
import { 
  Sparkles, 
  Code, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  MessageSquare, 
  Zap,
  ChevronRight,
  Layout,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { refinePrompt, generateExtensionCode } from './services/gemini';

interface ExtensionCode {
  manifest: string;
  html: string;
  js: string;
  content?: string;
}

export default function App() {
  const [promptInput, setPromptInput] = useState('');
  const [refinedOutput, setRefinedOutput] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [extensionFeature, setExtensionFeature] = useState('');
  const [generatedCode, setGeneratedCode] = useState<ExtensionCode | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'prompt' | 'extension' | 'export'>('prompt');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleRefine = async () => {
    if (!promptInput.trim()) return;
    setIsRefining(true);
    try {
      const result = await refinePrompt(promptInput);
      setRefinedOutput(result || '');
    } catch (error) {
      console.error(error);
      setRefinedOutput('Error refining prompt. Please check your connection.');
    } finally {
      setIsRefining(false);
    }
  };

  const handleGenerateExtension = async () => {
    if (!extensionFeature.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateExtensionCode(extensionFeature);
      setGeneratedCode(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-[#141414] p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-[#141414] p-2 rounded-sm">
            <Cpu className="text-[#E4E3E0] w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase italic font-serif">
            ChatGPT Prompt Master
          </h1>
        </div>
        <nav className="flex gap-8">
          <button 
            onClick={() => setActiveTab('prompt')}
            className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'prompt' ? 'border-b-2 border-[#141414]' : 'opacity-40 hover:opacity-100'}`}
          >
            Prompt Refiner
          </button>
          <button 
            onClick={() => setActiveTab('extension')}
            className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'extension' ? 'border-b-2 border-[#141414]' : 'opacity-40 hover:opacity-100'}`}
          >
            Extension Builder
          </button>
          <button 
            onClick={() => setActiveTab('export')}
            className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'export' ? 'border-b-2 border-[#141414]' : 'opacity-40 hover:opacity-100'}`}
          >
            Export Extension
          </button>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          {activeTab === 'prompt' ? (
            <motion.div 
              key="prompt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            >
              {/* Input Section */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[11px] font-serif italic opacity-50 uppercase tracking-widest">
                    01. Input Draft Prompt
                  </label>
                  <div className="relative group">
                    <textarea
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      placeholder="Enter your rough prompt here..."
                      className="w-full h-64 bg-transparent border border-[#141414] p-6 focus:outline-none focus:ring-0 resize-none font-mono text-sm leading-relaxed placeholder:opacity-30"
                    />
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button
                        onClick={handleRefine}
                        disabled={isRefining || !promptInput.trim()}
                        className="bg-[#141414] text-[#E4E3E0] px-6 py-3 flex items-center gap-2 hover:bg-opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
                      >
                        {isRefining ? (
                          <Zap className="w-4 h-4 animate-pulse" />
                        ) : (
                          <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                        )}
                        <span className="text-xs font-bold uppercase tracking-tighter">
                          {isRefining ? 'Refining...' : 'Refine Prompt'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 border border-[#141414] border-dashed opacity-60">
                  <h3 className="text-xs font-bold uppercase mb-4 flex items-center gap-2">
                    <Terminal className="w-3 h-3" /> Tips for better prompts
                  </h3>
                  <ul className="text-[13px] space-y-2 font-serif italic">
                    <li>• Be specific about the persona (e.g., "Act as a Senior Developer")</li>
                    <li>• Define the output format (e.g., "JSON", "Markdown Table")</li>
                    <li>• Provide context and constraints</li>
                  </ul>
                </div>
              </div>

              {/* Output Section */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[11px] font-serif italic opacity-50 uppercase tracking-widest">
                    02. Master Prompt Output
                  </label>
                  <div className="min-h-[400px] border border-[#141414] bg-[#141414] text-[#E4E3E0] p-8 relative overflow-auto">
                    {refinedOutput ? (
                      <div className="prose prose-invert prose-sm max-w-none font-mono whitespace-pre-wrap">
                        {refinedOutput}
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center opacity-20 space-y-4">
                        <MessageSquare className="w-12 h-12" />
                        <p className="text-xs uppercase tracking-widest">Awaiting Input</p>
                      </div>
                    )}
                    
                    {refinedOutput && (
                      <button
                        onClick={() => copyToClipboard(refinedOutput, 'refined')}
                        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 transition-colors rounded-sm"
                      >
                        {copiedField === 'refined' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'extension' ? (
            <motion.div 
              key="extension"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Extension Generator Header */}
              <div className="max-w-2xl space-y-8">
                <div className="space-y-2">
                  <label className="text-[11px] font-serif italic opacity-50 uppercase tracking-widest">
                    Extension Idea
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={extensionFeature}
                      onChange={(e) => setExtensionFeature(e.target.value)}
                      placeholder="e.g., A popup with common prompt templates..."
                      className="flex-1 bg-transparent border-b border-[#141414] py-4 focus:outline-none placeholder:opacity-30 font-serif text-lg italic"
                    />
                    <button
                      onClick={handleGenerateExtension}
                      disabled={isGenerating || !extensionFeature.trim()}
                      className="bg-[#141414] text-[#E4E3E0] px-8 py-4 flex items-center gap-2 hover:bg-opacity-90 transition-all disabled:opacity-30"
                    >
                      {isGenerating ? <Zap className="w-4 h-4 animate-pulse" /> : <Code className="w-4 h-4" />}
                      <span className="text-xs font-bold uppercase tracking-tighter">Generate Code</span>
                    </button>
                  </div>
                </div>

                {/* Quick Templates */}
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Quick Templates</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: '🗑️ Delete History Helper', prompt: 'Create a button in the sidebar to delete all chat history' },
                      { label: '📚 Prompt Library', prompt: 'A popup with categories of professional prompts' },
                      { label: '🎨 UI Customizer', prompt: 'Change ChatGPT theme colors and font size' },
                      { label: '📝 Export to PDF', prompt: 'Add a button to export the current conversation to PDF' }
                    ].map((template) => (
                      <button
                        key={template.label}
                        onClick={() => setExtensionFeature(template.prompt)}
                        className="text-[11px] px-3 py-2 border border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-all font-bold uppercase tracking-tighter"
                      >
                        {template.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Code Display */}
              {generatedCode && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <CodeBlock title="manifest.json" code={generatedCode.manifest} onCopy={() => copyToClipboard(generatedCode.manifest, 'manifest')} isCopied={copiedField === 'manifest'} />
                  <CodeBlock title="popup.html" code={generatedCode.html} onCopy={() => copyToClipboard(generatedCode.html, 'html')} isCopied={copiedField === 'html'} />
                  <CodeBlock title="popup.js" code={generatedCode.js} onCopy={() => copyToClipboard(generatedCode.js, 'js')} isCopied={copiedField === 'js'} />
                  {generatedCode.content && (
                    <CodeBlock title="content.js" code={generatedCode.content} onCopy={() => copyToClipboard(generatedCode.content, 'content')} isCopied={copiedField === 'content'} />
                  )}
                </div>
              )}

              {!generatedCode && !isGenerating && (
                <div className="border border-[#141414] border-dashed p-20 flex flex-col items-center justify-center opacity-20 space-y-6">
                  <Layout className="w-16 h-16" />
                  <div className="text-center space-y-2">
                    <p className="text-sm font-bold uppercase tracking-widest">No Extension Generated Yet</p>
                    <p className="text-xs font-serif italic">Describe the feature you want to add to ChatGPT.</p>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="export"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-serif italic text-center">Export as Chrome Extension</h2>
                <p className="text-sm opacity-60 leading-relaxed text-center">
                  You can package this entire tool as a Chrome Extension to use it side-by-side with ChatGPT. 
                  Follow these steps to create your own local version.
                </p>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full border border-[#141414] flex items-center justify-center text-[10px]">1</span>
                    Create manifest.json
                  </h3>
                  <CodeBlock 
                    title="manifest.json" 
                    code={JSON.stringify({
                      "manifest_version": 3,
                      "name": "ChatGPT Prompt Master",
                      "version": "1.0",
                      "description": "Refine prompts and build extensions.",
                      "action": {
                        "default_popup": "index.html"
                      },
                      "permissions": ["storage"],
                      "host_permissions": ["https://generativelanguage.googleapis.com/*"]
                    }, null, 2)} 
                    onCopy={() => copyToClipboard('manifest_json_content', 'manifest_export')} 
                    isCopied={copiedField === 'manifest_export'} 
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full border border-[#141414] flex items-center justify-center text-[10px]">2</span>
                    Prepare Assets
                  </h3>
                  <div className="p-6 border border-[#141414] bg-white/50 space-y-4">
                    <p className="text-sm font-serif italic">
                      Since this is a React app, you need to bundle the code. In a real development environment, you would run:
                    </p>
                    <div className="bg-[#141414] text-[#E4E3E0] p-4 font-mono text-xs">
                      npm run build
                    </div>
                    <p className="text-sm font-serif italic">
                      Then, move the <code className="font-mono bg-[#141414] text-white px-1">manifest.json</code> you created above into the <code className="font-mono bg-[#141414] text-white px-1">dist</code> folder.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full border border-[#141414] flex items-center justify-center text-[10px]">3</span>
                    Load into Chrome
                  </h3>
                  <p className="text-sm opacity-60">
                    Go to <code className="font-mono">chrome://extensions/</code>, enable Developer Mode, and click "Load unpacked". Select your <code className="font-mono">dist</code> folder.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#141414] p-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">
            © 2026 ChatGPT Prompt Master • Built with Gemini 3.1
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-bold hover:opacity-100 opacity-40 transition-opacity">Documentation</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-bold hover:opacity-100 opacity-40 transition-opacity">Privacy</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-bold hover:opacity-100 opacity-40 transition-opacity">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CodeBlock({ title, code, onCopy, isCopied }: { title: string, code: string, onCopy: () => void, isCopied: boolean }) {
  return (
    <div className="border border-[#141414] flex flex-col h-[400px]">
      <div className="bg-[#141414] text-[#E4E3E0] px-4 py-2 flex justify-between items-center">
        <span className="text-[10px] font-bold uppercase tracking-widest">{title}</span>
        <button onClick={onCopy} className="hover:text-white transition-colors">
          {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
        </button>
      </div>
      <div className="flex-1 overflow-auto p-4 bg-white/50 font-mono text-[12px] leading-relaxed whitespace-pre">
        {code}
      </div>
    </div>
  );
}
