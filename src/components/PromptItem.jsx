import React, { useState } from 'react';
import { Copy, Edit2, Trash2, Check, CopyPlus } from 'lucide-react';

const PromptItem = ({ prompt, onEdit, onDelete, isSelected, onToggleSelect, onFilter, onClone }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border transition-shadow hover:shadow-md ${isSelected ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-gray-200'}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-start gap-3">
          <input 
            type="checkbox" 
            checked={isSelected} 
            onChange={() => onToggleSelect(prompt.id)}
            className="mt-1.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{prompt.title}</h3>
            <div className="flex flex-wrap gap-1 mt-1">
            {prompt.model && (
              <button 
                onClick={() => onFilter(prompt.model)}
                className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded hover:bg-blue-200 transition-colors"
                title="Filter by model"
              >
                {prompt.model}
              </button>
            )}
            {prompt.tags && prompt.tags.map((tag, index) => (
              <button 
                key={index} 
                onClick={() => onFilter(tag)}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded hover:bg-gray-200 transition-colors"
                title="Filter by tag"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        </div>
        <div className="flex gap-1">
          <button 
            onClick={handleCopy} 
            className={`p-1.5 rounded ${copied ? 'text-green-600 bg-green-50' : 'text-gray-400 hover:text-indigo-600 hover:bg-gray-50'}`}
            title="Copy to clipboard"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <button 
            onClick={() => onEdit(prompt)} 
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-gray-50 rounded"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => onClone(prompt)} 
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-gray-50 rounded"
            title="Clone"
          >
            <CopyPlus size={16} />
          </button>
          <button 
            onClick={() => onDelete(prompt.id)} 
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-50 rounded"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <p className="text-sm text-gray-600 line-clamp-3 font-mono bg-gray-50 p-2 rounded">
        {prompt.content}
      </p>
    </div>
  );
};

export default PromptItem;
