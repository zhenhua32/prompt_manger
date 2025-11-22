import React, { useState } from 'react';
import { Plus, Download, Upload, Search, Trash2 } from 'lucide-react';
import { usePrompts } from './hooks/usePrompts';
import PromptList from './components/PromptList';
import PromptForm from './components/PromptForm';

function App() {
  const { prompts, addPrompt, editPrompt, removePrompt, importPromptsData, reorderPrompts } = usePrompts();
  const [view, setView] = useState('list'); // 'list' | 'form'
  const [editingPrompt, setEditingPrompt] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const handleAddClick = () => {
    setEditingPrompt(null);
    setView('form');
  };

  const handleEditClick = (prompt) => {
    setEditingPrompt(prompt);
    setView('form');
  };

  const handleCloneClick = (prompt) => {
    // Create a copy without ID and createdAt
    const { id, createdAt, ...rest } = prompt;
    setEditingPrompt({
      ...rest,
      title: `${rest.title} (Copy)`
    });
    setView('form');
  };

  const handleToggleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const handleBatchDelete = async () => {
    if (window.confirm(`Delete ${selectedIds.length} prompts?`)) {
      for (const id of selectedIds) {
        await removePrompt(id);
      }
      setSelectedIds([]);
    }
  };

  const handleSave = async (data) => {
    if (editingPrompt && editingPrompt.id) {
      await editPrompt(editingPrompt.id, data);
    } else {
      await addPrompt(data);
    }
    setView('list');
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(prompts));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "prompts.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          importPromptsData(imported);
        }
      } catch (error) {
        console.error("Import failed", error);
      }
    };
    reader.readAsText(file);
  };

  const filteredPrompts = prompts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.model && p.model.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (p.tags && p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const handleFilter = (term) => {
    setSearchQuery(term);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white border-b p-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-xl font-bold text-indigo-600">Prompt Manager</h1>
        <div className="flex gap-2">
          {view === 'list' && (
            <>
              {selectedIds.length > 0 && (
                <button 
                  onClick={handleBatchDelete} 
                  className="p-2 bg-red-50 text-red-600 rounded hover:bg-red-100" 
                  title="Delete Selected"
                >
                  <Trash2 size={20} />
                </button>
              )}
              <label className="p-2 hover:bg-gray-100 rounded cursor-pointer" title="Import">
                <Upload size={20} />
                <input type="file" className="hidden" accept=".json" onChange={handleImport} />
              </label>
              <button onClick={handleExport} className="p-2 hover:bg-gray-100 rounded" title="Export">
                <Download size={20} />
              </button>
              <button onClick={handleAddClick} className="p-2 bg-indigo-600 text-white rounded hover:bg-indigo-700" title="Add Prompt">
                <Plus size={20} />
              </button>
            </>
          )}
          {view === 'form' && (
            <button onClick={() => setView('list')} className="text-sm text-gray-500 hover:text-gray-700">
              Cancel
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4">
        {view === 'list' ? (
          <>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search prompts..." 
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <PromptList 
              prompts={filteredPrompts} 
              onEdit={handleEditClick} 
              onClone={handleCloneClick}
              onDelete={removePrompt}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onReorder={reorderPrompts}
              isDragEnabled={!searchQuery}
              onFilter={handleFilter}
            />
          </>
        ) : (
          <PromptForm 
            initialData={editingPrompt} 
            onSave={handleSave} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
