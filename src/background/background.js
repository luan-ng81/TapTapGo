// Background script for Chrome extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('TapTapGo extension installed');
});

// Handle messages from content script and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveStats') {
    // Save typing statistics to storage
    chrome.storage.local.set({
      [`stats_${Date.now()}`]: request.stats
    });
  }
  
  if (request.action === 'getStats') {
    // Retrieve typing statistics
    chrome.storage.local.get(null, (items) => {
      const stats = Object.keys(items)
        .filter(key => key.startsWith('stats_'))
        .map(key => items[key]);
      sendResponse({ stats });
    });
    return true; // Keep message channel open for async response
  }
});