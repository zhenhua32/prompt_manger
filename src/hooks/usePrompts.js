import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getPrompts, savePrompts } from '../utils/storage';

export const usePrompts = () => {
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    loadPrompts();

    // Listen for storage changes to sync across contexts (popup <-> content script)
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      const handleStorageChange = (changes, area) => {
        if (area === 'local' && changes.prompts) {
          setPrompts(changes.prompts.newValue || []);
        }
      };
      chrome.storage.onChanged.addListener(handleStorageChange);
      return () => {
        chrome.storage.onChanged.removeListener(handleStorageChange);
      };
    }
  }, []);

  const loadPrompts = async () => {
    const loadedPrompts = await getPrompts();
    setPrompts(loadedPrompts);
  };

  const addPrompt = async (promptData) => {
    const newPrompt = { ...promptData, id: uuidv4(), createdAt: Date.now() };
    const updatedPrompts = [newPrompt, ...prompts];
    setPrompts(updatedPrompts);
    await savePrompts(updatedPrompts);
  };

  const editPrompt = async (id, updatedData) => {
    const updatedPrompts = prompts.map(p => p.id === id ? { ...p, ...updatedData } : p);
    setPrompts(updatedPrompts);
    await savePrompts(updatedPrompts);
  };

  const removePrompt = async (id) => {
    const updatedPrompts = prompts.filter(p => p.id !== id);
    setPrompts(updatedPrompts);
    await savePrompts(updatedPrompts);
  };

  const importPromptsData = async (newPrompts) => {
    // Validate and merge
    const validPrompts = newPrompts.filter(p => p.title && p.content);
    const updatedPrompts = [...validPrompts, ...prompts];
    setPrompts(updatedPrompts);
    await savePrompts(updatedPrompts);
  };

  const reorderPrompts = async (startIndex, endIndex) => {
    const result = Array.from(prompts);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setPrompts(result);
    await savePrompts(result);
  };

  return { prompts, addPrompt, editPrompt, removePrompt, importPromptsData, reorderPrompts };
};
