import React from 'react';
import { useTyping } from '../context/TypingContext.jsx';

const VirtualKeyboard = () => {
  const { state } = useTyping();

  if (!state.isActive) return null;

  const currentChar = state.selectedText[state.currentPosition]?.toLowerCase();
  
  // Keyboard layout
  const keyboardRows = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
  ];

  // Hand position mapping
  const fingerMapping = {
    // Left hand
    '`': 'left-pinky', '1': 'left-pinky', 'q': 'left-pinky', 'a': 'left-pinky', 'z': 'left-pinky',
    '2': 'left-ring', 'w': 'left-ring', 's': 'left-ring', 'x': 'left-ring',
    '3': 'left-middle', 'e': 'left-middle', 'd': 'left-middle', 'c': 'left-middle',
    '4': 'left-index', '5': 'left-index', 'r': 'left-index', 't': 'left-index', 
    'f': 'left-index', 'g': 'left-index', 'v': 'left-index', 'b': 'left-index',
    
    // Right hand
    '6': 'right-index', '7': 'right-index', 'y': 'right-index', 'u': 'right-index',
    'h': 'right-index', 'j': 'right-index', 'n': 'right-index', 'm': 'right-index',
    '8': 'right-middle', 'i': 'right-middle', 'k': 'right-middle', ',': 'right-middle',
    '9': 'right-ring', 'o': 'right-ring', 'l': 'right-ring', '.': 'right-ring',
    '0': 'right-pinky', '-': 'right-pinky', '=': 'right-pinky', 'p': 'right-pinky',
    '[': 'right-pinky', ']': 'right-pinky', '\\': 'right-pinky', ';': 'right-pinky',
    "'": 'right-pinky', '/': 'right-pinky',
    
    // Space bar
    ' ': 'thumbs'
  };

  const getKeyClass = (key) => {
    let baseClass = 'taptapgo-key ';
    
    if (key === currentChar) {
      baseClass += 'taptapgo-key-active ';
    }
    
    const finger = fingerMapping[key];
    if (finger) {
      baseClass += `taptapgo-finger-${finger} `;
    }
    
    return baseClass;
  };

  const getFingerGuidanceClass = (finger) => {
    const currentFinger = fingerMapping[currentChar];
    return currentFinger === finger ? 'taptapgo-finger-highlight' : '';
  };

  return (
    <div className="taptapgo-virtual-keyboard">
      <div className="taptapgo-keyboard-layout">
        {keyboardRows.map((row, rowIndex) => (
          <div key={rowIndex} className="taptapgo-keyboard-row">
            {row.map((key) => (
              <div key={key} className={getKeyClass(key)}>
                {key}
              </div>
            ))}
          </div>
        ))}
        
        {/* Space bar */}
        <div className="taptapgo-keyboard-row">
          <div className={getKeyClass(' ')} style={{ minWidth: '200px' }}>
            Space
          </div>
        </div>
      </div>

      {/* Hand guidance visualization */}
      <div className="taptapgo-hand-guidance">
        <div className="taptapgo-hands">
          {/* Left hand */}
          <div className="taptapgo-hand taptapgo-left-hand">
            <div className={`taptapgo-finger taptapgo-pinky ${getFingerGuidanceClass('left-pinky')}`}>
              <span>Pinky</span>
            </div>
            <div className={`taptapgo-finger taptapgo-ring ${getFingerGuidanceClass('left-ring')}`}>
              <span>Ring</span>
            </div>
            <div className={`taptapgo-finger taptapgo-middle ${getFingerGuidanceClass('left-middle')}`}>
              <span>Middle</span>
            </div>
            <div className={`taptapgo-finger taptapgo-index ${getFingerGuidanceClass('left-index')}`}>
              <span>Index</span>
            </div>
            <div className={`taptapgo-finger taptapgo-thumb ${getFingerGuidanceClass('thumbs')}`}>
              <span>Thumb</span>
            </div>
          </div>

          {/* Right hand */}
          <div className="taptapgo-hand taptapgo-right-hand">
            <div className={`taptapgo-finger taptapgo-thumb ${getFingerGuidanceClass('thumbs')}`}>
              <span>Thumb</span>
            </div>
            <div className={`taptapgo-finger taptapgo-index ${getFingerGuidanceClass('right-index')}`}>
              <span>Index</span>
            </div>
            <div className={`taptapgo-finger taptapgo-middle ${getFingerGuidanceClass('right-middle')}`}>
              <span>Middle</span>
            </div>
            <div className={`taptapgo-finger taptapgo-ring ${getFingerGuidanceClass('right-ring')}`}>
              <span>Ring</span>
            </div>
            <div className={`taptapgo-finger taptapgo-pinky ${getFingerGuidanceClass('right-pinky')}`}>
              <span>Pinky</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualKeyboard;