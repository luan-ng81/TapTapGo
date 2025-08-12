import React, { createContext, useContext, useReducer } from 'react';

const TypingContext = createContext();

const initialState = {
  isActive: false,
  selectedText: '',
  currentPosition: 0,
  typedText: '',
  errors: [],
  startTime: null,
  endTime: null,
  isPaused: false,
  lastKeyTime: null,
  wpm: 0,
  accuracy: 100,
  wordCount: 0
};

const typingReducer = (state, action) => {
  switch (action.type) {
    case 'ACTIVATE':
      return {
        ...state,
        isActive: true,
        selectedText: action.payload.text,
        wordCount: action.payload.text.split(' ').length,
        currentPosition: 0,
        typedText: '',
        errors: [],
        startTime: null,
        endTime: null,
        isPaused: false
      };
    
    case 'DEACTIVATE':
      return {
        ...initialState
      };
    
    case 'START_TYPING':
      return {
        ...state,
        startTime: Date.now(),
        lastKeyTime: Date.now(),
        isPaused: false
      };
    
    case 'TYPE_CHARACTER':
      const { character, isCorrect } = action.payload;
      const newTypedText = state.typedText + character;
      const newErrors = isCorrect ? state.errors : [...state.errors, {
        position: state.currentPosition,
        expected: state.selectedText[state.currentPosition],
        typed: character,
        timestamp: Date.now()
      }];
      
      return {
        ...state,
        typedText: newTypedText,
        currentPosition: state.currentPosition + 1,
        errors: newErrors,
        lastKeyTime: Date.now(),
        isPaused: false,
        accuracy: ((newTypedText.length - newErrors.length) / newTypedText.length) * 100
      };
    
    case 'PAUSE':
      return {
        ...state,
        isPaused: true
      };
    
    case 'RESUME':
      return {
        ...state,
        isPaused: false,
        lastKeyTime: Date.now()
      };
    
    case 'COMPLETE_SESSION':
      const timeElapsed = (Date.now() - state.startTime) / 1000 / 60; // minutes
      const wordsTyped = state.typedText.split(' ').length;
      const wpm = Math.round(wordsTyped / timeElapsed);
      
      return {
        ...state,
        endTime: Date.now(),
        wpm: wpm,
        isPaused: true
      };
    
    case 'UPDATE_WPM':
      if (!state.startTime) return state;
      const elapsed = (Date.now() - state.startTime) / 1000 / 60;
      const words = state.typedText.split(' ').length;
      return {
        ...state,
        wpm: elapsed > 0 ? Math.round(words / elapsed) : 0
      };
    
    default:
      return state;
  }
};

export const TypingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(typingReducer, initialState);
  
  return (
    <TypingContext.Provider value={{ state, dispatch }}>
      {children}
    </TypingContext.Provider>
  );
};

export const useTyping = () => {
  const context = useContext(TypingContext);
  if (!context) {
    throw new Error('useTyping must be used within a TypingProvider');
  }
  return context;
};