import React from 'react';
import { useTyping } from '../context/TypingContext.jsx';
import { useTimer } from '../hooks/useTimer';

const Statistics = () => {
  const { state } = useTyping();
  const { elapsedTime } = useTimer();

  if (!state.isActive) return null;

  const progress = state.selectedText.length > 0 
    ? (state.currentPosition / state.selectedText.length) * 100 
    : 0;

  return (
    <div className="taptapgo-statistics">
      <div className="taptapgo-stats-header">
        <h3>Typing Session</h3>
        {state.isPaused && (
          <span className="taptapgo-pause-indicator">⏸️ Paused</span>
        )}
      </div>

      <div className="taptapgo-stats-grid">
        <div className="taptapgo-stat-item">
          <div className="taptapgo-stat-label">Time</div>
          <div className="taptapgo-stat-value">{elapsedTime}</div>
        </div>

        <div className="taptapgo-stat-item">
          <div className="taptapgo-stat-label">WPM</div>
          <div className="taptapgo-stat-value">{state.wpm}</div>
        </div>

        <div className="taptapgo-stat-item">
          <div className="taptapgo-stat-label">Accuracy</div>
          <div className="taptapgo-stat-value">{state.accuracy.toFixed(1)}%</div>
        </div>

        <div className="taptapgo-stat-item">
          <div className="taptapgo-stat-label">Errors</div>
          <div className="taptapgo-stat-value">{state.errors.length}</div>
        </div>

        <div className="taptapgo-stat-item">
          <div className="taptapgo-stat-label">Progress</div>
          <div className="taptapgo-stat-value">{progress.toFixed(1)}%</div>
        </div>

        <div className="taptapgo-stat-item">
          <div className="taptapgo-stat-label">Characters</div>
          <div className="taptapgo-stat-value">
            {state.currentPosition}/{state.selectedText.length}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="taptapgo-progress-bar">
        <div 
          className="taptapgo-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Session complete modal */}
      {state.endTime && (
        <div className="taptapgo-session-complete">
          <div className="taptapgo-modal-overlay">
            <div className="taptapgo-modal-content">
              <h3>🎉 Session Complete!</h3>
              <div className="taptapgo-final-stats">
                <div>Final WPM: <strong>{state.wpm}</strong></div>
                <div>Accuracy: <strong>{state.accuracy.toFixed(1)}%</strong></div>
                <div>Time: <strong>{elapsedTime}</strong></div>
                <div>Errors: <strong>{state.errors.length}</strong></div>
              </div>
              <button 
                className="taptapgo-close-btn"
                onClick={() => {
                  // This would be handled by the content script
                  window.postMessage({ type: 'CLOSE_SESSION' }, '*');
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Statistics;