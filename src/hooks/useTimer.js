import { useState, useEffect, useRef } from 'react';
import { useTyping } from '../context/TypingContext.jsx';

export const useTimer = () => {
  const { state, dispatch } = useTyping();
  const [elapsedTime, setElapsedTime] = useState(0);
  const pauseTimeoutRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (state.startTime && !state.isPaused && !state.endTime) {
      // Start the timer
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - state.startTime);
        dispatch({ type: 'UPDATE_WPM' });
      }, 100);
    } else {
      // Stop the timer
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.startTime, state.isPaused, state.endTime, dispatch]);

  useEffect(() => {
    // Handle auto-pause after 4 seconds of inactivity
    if (state.lastKeyTime && !state.isPaused && !state.endTime) {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
      
      pauseTimeoutRef.current = setTimeout(() => {
        dispatch({ type: 'PAUSE' });
      }, 4000);
    }

    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, [state.lastKeyTime, state.isPaused, state.endTime, dispatch]);

  const formatTime = (milliseconds) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return {
    elapsedTime: formatTime(elapsedTime),
    rawElapsedTime: elapsedTime
  };
};