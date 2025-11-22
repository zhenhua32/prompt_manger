const isChromeExtension = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;

export const getPrompts = async () => {
  if (isChromeExtension) {
    const result = await chrome.storage.local.get(['prompts']);
    return result.prompts || [];
  } else {
    const prompts = localStorage.getItem('prompts');
    return prompts ? JSON.parse(prompts) : [];
  }
};

export const savePrompts = async (prompts) => {
  if (isChromeExtension) {
    await chrome.storage.local.set({ prompts });
  } else {
    localStorage.setItem('prompts', JSON.stringify(prompts));
  }
};
