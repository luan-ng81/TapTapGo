import { useEffect } from 'react';
import { useTyping } from '../context/TypingContext.jsx';

export const useKeyboardEvents = () => {
  const { state, dispatch } = useTyping();

  useEffect(() => {
    if (!state.isActive) return;

    const handleKeyPress = (event) => {
      // Ignore special keys first
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key.length > 1 && event.key !== 'Backspace' && event.key !== 'Enter' && event.key !== ' ') return;

      // Prevent default behavior for typing-related keys when extension is active
      if (event.key === ' ' || event.key === 'Enter' || event.key === 'Backspace' || event.key.length === 1) {
        event.preventDefault();
        event.stopPropagation();
      }

      // Start typing session on first keystroke
      if (!state.startTime && state.currentPosition === 0) {
        dispatch({ type: 'START_TYPING' });
      }

      // Resume if paused
      if (state.isPaused) {
        dispatch({ type: 'RESUME' });
      }

      // Handle backspace (optional - you might want to disable this)
      if (event.key === 'Backspace') {
        // For now, we'll ignore backspace to keep it simple
        return;
      }

      // Handle Enter key as space for line breaks
      const typedChar = event.key === 'Enter' ? ' ' : event.key;
      
      // Check if we've completed the text
      if (state.currentPosition >= state.selectedText.length) {
        dispatch({ type: 'COMPLETE_SESSION' });
        return;
      }

      // Check if character is correct
      const expectedChar = state.selectedText[state.currentPosition];
      const isCorrect = typedChar === expectedChar;

      dispatch({
        type: 'TYPE_CHARACTER',
        payload: {
          character: typedChar,
          isCorrect
        }
      });

      // Complete session if we've typed all characters
      if (state.currentPosition + 1 >= state.selectedText.length) {
        setTimeout(() => {
          dispatch({ type: 'COMPLETE_SESSION' });
        }, 100);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [state.isActive, state.currentPosition, state.selectedText, state.startTime, state.isPaused, dispatch]);

  return {
    getCurrentChar: () => state.selectedText[state.currentPosition],
    getNextChar: () => state.selectedText[state.currentPosition + 1],
    isCompleted: state.currentPosition >= state.selectedText.length
  };
};