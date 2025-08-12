import React from 'react';
import { createRoot } from 'react-dom/client';
import ContentApp from './ContentApp.jsx';
import '../styles.css';
import './content.css';

// Create a container for our React app
const createExtensionContainer = () => {
  // Remove existing container if it exists
  const existingContainer = document.getElementById('taptapgo-extension-container');
  if (existingContainer) {
    existingContainer.remove();
  }

  // Create new container
  const container = document.createElement('div');
  container.id = 'taptapgo-extension-container';
  container.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2147483647;
    pointer-events: none;
  `;
  
  document.body.appendChild(container);
  return container;
};

// Initialize the extension
const initializeExtension = () => {
  console.log('🚀 TapTapGo: Initializing extension...');
  
  try {
    const container = createExtensionContainer();
    console.log('📦 TapTapGo: Container created:', container);
    
    const root = createRoot(container);
    console.log('🌱 TapTapGo: React root created');
    
    root.render(<ContentApp />);
    console.log('⚛️ TapTapGo: ContentApp rendered');
    
    // Make sure our styles are loaded
    if (!document.getElementById('taptapgo-styles')) {
      const link = document.createElement('link');
      link.id = 'taptapgo-styles';
      link.rel = 'stylesheet';
      link.href = chrome.runtime.getURL('content.css');
      document.head.appendChild(link);
      console.log('🎨 TapTapGo: Styles loaded');
    }
    
    console.log('✅ TapTapGo: Extension initialized successfully');
  } catch (error) {
    console.error('❌ TapTapGo: Error during initialization:', error);
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeExtension);
} else {
  initializeExtension();
}

// Extension initialized