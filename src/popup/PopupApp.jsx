import React, { useState, useEffect } from 'react';

const PopupApp = () => {
  const [isActive, setIsActive] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    // Check if extension is active on current tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
        if (response) {
          setIsActive(response.isActive);
          setWordCount(response.wordCount || 0);
        }
      });
    });
  }, []);

  const toggleExtension = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { 
        action: isActive ? 'deactivate' : 'activate' 
      }, (response) => {
        if (response) {
          setIsActive(response.isActive);
          setWordCount(response.wordCount || 0);
        }
      });
    });
  };

  return (
    <div className="w-80 p-4 bg-white">
      <div className="text-center mb-4">
        <h1 className="text-xl font-bold text-gray-800">TapTapGo</h1>
        <p className="text-sm text-gray-600">Touch Typing Practice</p>
      </div>
      
      <div className="space-y-4">
        <button
          onClick={toggleExtension}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            isActive 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {isActive ? 'Deactivate' : 'Activate'} TapTapGo
        </button>

        {isActive && (
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-sm text-gray-600">Words available:</div>
            <div className="text-2xl font-bold text-blue-600">{wordCount}</div>
          </div>
        )}

        <div className="text-xs text-gray-500 text-center">
          {isActive 
            ? 'Select text on the page and start typing!' 
            : 'Click activate to start practicing'
          }
        </div>
      </div>
    </div>
  );
};

export default PopupApp;