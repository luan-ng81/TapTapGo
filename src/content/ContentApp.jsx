import React, { useState, useEffect } from 'react';
import { TypingProvider } from '../context/TypingContext.jsx';
import { useKeyboardEvents } from '../hooks/useKeyboardEvents';
import TextHighlighter from '../components/TextHighlighter';
import VirtualKeyboard from '../components/VirtualKeyboard';
import Statistics from '../components/Statistics';

const TypingInterface = () => {
  useKeyboardEvents();
  
  return (
    <>
      <TextHighlighter />
      <div className="taptapgo-ui-panel">
        <Statistics />
        <VirtualKeyboard />
      </div>
    </>
  );
};

const ContentApp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [capturedText, setCapturedText] = useState('');

  useEffect(() => {
    console.log('📡 TapTapGo: ContentApp useEffect - setting up message listener');
    
    // Prevent body scrolling when extension is active
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    // Listen for messages from popup and background
    const messageListener = (request, sender, sendResponse) => {
      console.log('📨 TapTapGo: Message received:', request);
      
      if (request.action === 'activate') {
        const selectedText = window.getSelection().toString().trim();
        console.log('📝 TapTapGo: Selected text:', selectedText);
        
        if (selectedText) {
          console.log('✅ TapTapGo: Activating with text, setting visible to true');
          setCapturedText(selectedText); // Capture the text immediately
          setIsVisible(true);
          sendResponse({ 
            isActive: true, 
            wordCount: selectedText.split(' ').length 
          });
        } else {
          console.log('❌ TapTapGo: No text selected');
          alert('Please select some text first!');
          sendResponse({ isActive: false });
        }
      } else if (request.action === 'deactivate') {
        console.log('🔄 TapTapGo: Deactivating');
        setIsVisible(false);
        setCapturedText('');
        sendResponse({ isActive: false });
      } else if (request.action === 'getStatus') {
        const selectedText = window.getSelection().toString().trim();
        console.log('📊 TapTapGo: Status requested, isVisible:', isVisible);
        sendResponse({ 
          isActive: isVisible,
          wordCount: selectedText ? selectedText.split(' ').length : 0
        });
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);

    // Listen for window messages (from Statistics component)
    const windowMessageListener = (event) => {
      if (event.data.type === 'CLOSE_SESSION') {
        console.log('🔄 TapTapGo: Session closed via window message');
        setIsVisible(false);
        setCapturedText('');
      }
    };

    window.addEventListener('message', windowMessageListener);

    return () => {
      chrome.runtime.onMessage.removeListener(messageListener);
      window.removeEventListener('message', windowMessageListener);
      // Restore body scrolling
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  console.log('🎬 TapTapGo: ContentApp render, isVisible:', isVisible);
  
  if (!isVisible) {
    console.log('👻 TapTapGo: Not visible, returning null');
    return null;
  }

  console.log('🎭 TapTapGo: Rendering with capturedText:', capturedText);

  return (
    <div className="taptapgo-extension-root">
      <TypingProvider>
        <div className="taptapgo-overlay" onClick={() => {
          // Focus the overlay to capture keyboard events
          document.querySelector('.taptapgo-overlay').focus();
        }}>
          <div className="taptapgo-container" onClick={(e) => e.stopPropagation()}>
            <div className="taptapgo-header">
              <h2>TapTapGo - Touch Typing Practice</h2>
              <button 
                className="taptapgo-close-btn"
                onClick={() => setIsVisible(false)}
                aria-label="Close TapTapGo"
              >
                ✕
              </button>
            </div>
            
            {/* Initialize with captured text */}
            <InitializeSession selectedText={capturedText} />
            
            <TypingInterface />
          </div>
        </div>
      </TypingProvider>
    </div>
  );
};

// Helper component to initialize the session
const InitializeSession = ({ selectedText }) => {
  const { dispatch } = useTyping();

  useEffect(() => {
    if (selectedText) {
      dispatch({
        type: 'ACTIVATE',
        payload: { text: selectedText }
      });
    }
  }, [selectedText, dispatch]);

  return null;
};

// Import useTyping hook for the helper component
import { useTyping } from '../context/TypingContext.jsx';

export default ContentApp;