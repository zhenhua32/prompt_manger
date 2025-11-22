import React, { useState } from 'react';

const PromptForm = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState(initialData || {
    title: '',
    content: '',
    model: 'GPT-4',
    tags: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tagsArray = typeof formData.tags === 'string' 
      ? formData.tags.split(',').map(t => t.trim()).filter(t => t)
      : formData.tags;
      
    onSave({
      ...formData,
      tags: tagsArray
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded-lg shadow-sm">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="e.g., Code Review Assistant"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
        <select
          name="model"
          value={formData.model}
          onChange={handleChange}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="GPT-4">GPT-4</option>
          <option value="GPT-3.5">GPT-3.5</option>
          <option value="DALL·E">DALL·E</option>
          <option value="Midjourney">Midjourney</option>
          <option value="Claude">Claude</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Prompt Content</label>
        <textarea
          name="content"
          required
          rows={6}
          value={formData.content}
          onChange={handleChange}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm"
          placeholder="Enter your prompt here..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
        <input
          type="text"
          name="tags"
          value={Array.isArray(formData.tags) ? formData.tags.join(', ') : formData.tags}
          onChange={handleChange}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="coding, writing, image"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition-colors font-medium"
      >
        Save Prompt
      </button>
    </form>
  );
};

export default PromptForm;
