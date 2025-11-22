import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { usePrompts } from './hooks/usePrompts';

function PickerApp() {
  const { prompts } = usePrompts();
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef(null);

  const filteredPrompts = prompts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.model && p.model.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (p.tags && p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
          const height = entry.contentRect.height;
          // Add a small buffer for borders/shadows if needed, or use scrollHeight of body
          window.parent.postMessage({ type: 'RESIZE_PICKER', height: document.body.scrollHeight }, '*');
        }
      });
      
      resizeObserver.observe(containerRef.current);
      // Initial send
      window.parent.postMessage({ type: 'RESIZE_PICKER', height: document.body.scrollHeight }, '*');
      
      return () => resizeObserver.disconnect();
    }
  }, [filteredPrompts]);

  const handleSelect = (content) => {
    // Send message to parent window (content script)
    window.parent.postMessage({ type: 'PROMPT_SELECTED', content }, '*');
  };

  const handleClose = () => {
    window.parent.postMessage({ type: 'CLOSE_PICKER' }, '*');
  };

  return (
    <div ref={containerRef} className="flex flex-col bg-white shadow-xl border border-gray-200 rounded-lg overflow-hidden max-h-[500px]">
      <header className="bg-indigo-600 p-3 flex justify-between items-center text-white shrink-0">
        <h1 className="font-bold text-sm">Select Prompt</h1>
        <button onClick={handleClose} className="hover:bg-indigo-700 p-1 rounded">
          <X size={16} />
        </button>
      </header>
      
      <div className="p-2 border-b bg-gray-50 shrink-0">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full pl-8 pr-2 py-1.5 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      <div className="overflow-y-auto p-2 space-y-2">
        {filteredPrompts.length === 0 ? (
          <p className="text-center text-gray-500 text-sm mt-4 mb-4">No prompts found</p>
        ) : (
          filteredPrompts.map(prompt => (
            <div 
              key={prompt.id}
              onClick={() => handleSelect(prompt.content)}
              className="p-2 hover:bg-indigo-50 rounded cursor-pointer border border-transparent hover:border-indigo-100 group"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-gray-800 text-sm">{prompt.title}</h3>
                {prompt.model && (
                  <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                    {prompt.model}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 line-clamp-2 mt-1 font-mono">
                {prompt.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PickerApp;
