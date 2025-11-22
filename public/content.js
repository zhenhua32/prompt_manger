let activeInput = null;
let pickerIframe = null;
let triggerButton = null;

// Create trigger button
function createTriggerButton() {
  const btn = document.createElement('div');
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
      <path d="M12 12 2.1 12a10.1 10.1 0 0 0 1.4 3.9"></path>
      <path d="M12 12 2.1 12a10.1 10.1 0 0 1-.4-1.5"></path>
    </svg>
  `;
  btn.style.cssText = `
    position: absolute;
    width: 24px;
    height: 24px;
    background: #4f46e5;
    color: white;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 9999;
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  `;
  
  btn.addEventListener('mousedown', (e) => {
    e.preventDefault(); // Prevent losing focus
    showPicker();
  });

  document.body.appendChild(btn);
  return btn;
}

// Create Picker Iframe
function createPickerIframe() {
  const iframe = document.createElement('iframe');
  iframe.src = chrome.runtime.getURL('picker.html');
  iframe.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 400px;
    height: 0;
    border: none;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    z-index: 10000;
    display: none;
    background: transparent;
    transition: height 0.2s ease-out;
  `;
  document.body.appendChild(iframe);
  
  // Close on click outside (overlay)
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.3);
    z-index: 9999;
    display: none;
  `;
  overlay.addEventListener('click', hidePicker);
  document.body.appendChild(overlay);

  return { iframe, overlay };
}

function updateButtonPosition(input) {
  if (!triggerButton) triggerButton = createTriggerButton();
  
  const rect = input.getBoundingClientRect();
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

  triggerButton.style.top = `${rect.bottom + scrollTop - 30}px`;
  triggerButton.style.left = `${rect.right + scrollLeft - 30}px`;
  triggerButton.style.opacity = '1';
  triggerButton.style.pointerEvents = 'auto';
}

function hideButton() {
  if (triggerButton) {
    triggerButton.style.opacity = '0';
    triggerButton.style.pointerEvents = 'none';
  }
}

function showPicker() {
  if (!pickerIframe) {
    const elements = createPickerIframe();
    pickerIframe = elements.iframe;
    pickerIframe.overlay = elements.overlay;
  }
  pickerIframe.style.display = 'block';
  pickerIframe.overlay.style.display = 'block';
}

function hidePicker() {
  if (pickerIframe) {
    pickerIframe.style.display = 'none';
    pickerIframe.overlay.style.display = 'none';
  }
}

function insertText(text) {
  if (!activeInput) return;

  // Handle standard input/textarea
  if (activeInput.tagName === 'INPUT' || activeInput.tagName === 'TEXTAREA') {
    const start = activeInput.selectionStart;
    const end = activeInput.selectionEnd;
    const value = activeInput.value;
    
    activeInput.value = value.substring(0, start) + text + value.substring(end);
    activeInput.selectionStart = activeInput.selectionEnd = start + text.length;
    
    // Trigger input event for React/Vue apps
    activeInput.dispatchEvent(new Event('input', { bubbles: true }));
  } 
  // Handle contenteditable
  else if (activeInput.isContentEditable) {
    activeInput.focus();
    document.execCommand('insertText', false, text);
  }
}

// Event Listeners
document.addEventListener('focusin', (e) => {
  const target = e.target;
  if (
    target.tagName === 'TEXTAREA' || 
    (target.tagName === 'INPUT' && target.type === 'text') ||
    target.isContentEditable
  ) {
    activeInput = target;
    updateButtonPosition(target);
  }
});

document.addEventListener('focusout', (e) => {
  // Delay hiding to allow button click
  setTimeout(() => {
    if (document.activeElement !== activeInput) {
      hideButton();
    }
  }, 200);
});

// Listen for messages from iframe
window.addEventListener('message', (event) => {
  if (event.data.type === 'PROMPT_SELECTED') {
    insertText(event.data.content);
    hidePicker();
  } else if (event.data.type === 'CLOSE_PICKER') {
    hidePicker();
  } else if (event.data.type === 'RESIZE_PICKER') {
    if (pickerIframe) {
      pickerIframe.style.height = `${event.data.height}px`;
    }
  }
});

// Handle scroll/resize to update button position
window.addEventListener('scroll', () => {
  if (activeInput && triggerButton && triggerButton.style.opacity === '1') {
    updateButtonPosition(activeInput);
  }
}, true);

window.addEventListener('resize', () => {
  if (activeInput && triggerButton && triggerButton.style.opacity === '1') {
    updateButtonPosition(activeInput);
  }
});
