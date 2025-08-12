import React from 'react';
import { useTyping } from '../context/TypingContext.jsx';

const TextHighlighter = () => {
  const { state } = useTyping();

  if (!state.isActive || !state.selectedText) return null;

  const renderText = () => {
    return state.selectedText.split('').map((char, index) => {
      let className = 'taptapgo-char ';
      
      if (index < state.currentPosition) {
        // Already typed
        const wasCorrect = !state.errors.find(error => error.position === index);
        className += wasCorrect ? 'taptapgo-char-correct ' : 'taptapgo-char-error ';
      } else if (index === state.currentPosition) {
        // Current character to type
        className += 'taptapgo-char-current ';
      } else {
        // Not yet typed
        className += 'taptapgo-char-pending ';
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="taptapgo-text-highlighter">
      <div className="taptapgo-typing-area">
        {renderText()}
      </div>
    </div>
  );
};

export default TextHighlighter;