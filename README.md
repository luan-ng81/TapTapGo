# TapTapGo - Touch Typing Practice Chrome Extension

A React-based Chrome extension for practicing touch typing on any webpage with real-time feedback and virtual keyboard guidance.

## Features

- 🎯 **Text Selection Practice** - Select any text on a webpage to practice typing
- ⚡ **Real-time Feedback** - Instant character highlighting (correct/incorrect)
- ⌨️ **Virtual Keyboard** - Visual keyboard with hand gesture guidance
- 📊 **Live Statistics** - WPM, accuracy, errors, and progress tracking
- ⏱️ **Smart Timer** - Auto-pause after 4 seconds of inactivity
- 🎉 **Session Summary** - Detailed stats when practice session completes

## Development Setup

### Prerequisites
- Node.js 16+ and npm
- Chrome browser

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd TapTapGo
npm install
```

2. **Build the extension:**
```bash
npm run build
```

3. **Load in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (top-right toggle)
   - Click "Load unpacked"
   - Select the `dist` folder

### Development Mode

1. **Start development server:**
```bash
npm run dev
```

2. **Make changes and rebuild:**
   - After making code changes, run `npm run build`
   - Click the refresh icon in Chrome extensions page
   - Reload any tabs where you're testing

## How to Test

### Basic Testing
1. **Activate Extension:**
   - Click the TapTapGo icon in Chrome toolbar
   - Click "Activate TapTapGo"

2. **Select Text:**
   - Go to any webpage (try Wikipedia articles)
   - Highlight/select text you want to practice with
   - Click the extension icon and activate

3. **Start Typing:**
   - The typing interface will appear
   - Start typing the selected text
   - Watch real-time feedback and statistics

### Testing Scenarios

#### Text Selection
- **Short text** (1-2 sentences)
- **Long paragraphs** (test scrolling)
- **Mixed content** (numbers, punctuation, special characters)
- **Different websites** (news sites, blogs, documentation)

#### Typing Features
- **Correct typing** - verify green highlighting
- **Incorrect typing** - verify red highlighting and error count
- **Pause functionality** - stop typing for 5+ seconds, verify auto-pause
- **Resume typing** - continue after pause
- **Session completion** - type entire text, verify final stats

#### Virtual Keyboard
- **Finger guidance** - verify correct finger highlights for each key
- **Hand positioning** - check left/right hand visualization
- **Special keys** - test space bar, punctuation

#### Statistics Accuracy
- **WPM calculation** - verify against manual calculation
- **Accuracy percentage** - check error counting
- **Progress tracking** - verify completion percentage
- **Timer functionality** - check pause/resume behavior

### Cross-browser Testing
- Test on different Chrome versions
- Verify on different screen sizes
- Test with various website layouts

### Performance Testing
- Test with very long text selections (1000+ words)
- Verify smooth scrolling and responsiveness
- Check memory usage during extended sessions

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and bundler
- **Tailwind CSS** - Styling framework
- **Chrome Extension API** - Browser integration
- **Context API + useReducer** - State management

## Project Structure

```
src/
├── components/           # React components
│   ├── TextHighlighter.jsx
│   ├── VirtualKeyboard.jsx
│   └── Statistics.jsx
├── hooks/               # Custom React hooks
│   ├── useTimer.js
│   └── useKeyboardEvents.js
├── context/             # React context
│   └── TypingContext.js
├── content/             # Content script
│   ├── ContentApp.jsx
│   ├── content.js
│   └── content.css
├── popup/               # Extension popup
│   ├── PopupApp.jsx
│   └── popup.js
└── background/          # Background script
    └── background.js
```

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview build locally
```

## Troubleshooting

### Extension Not Loading
- Check if `dist` folder exists after building
- Verify manifest.json is valid
- Look for errors in Chrome Extensions page

### Typing Not Detected
- Ensure you've selected text before activating
- Check if page has focus
- Verify no other extensions are interfering

### Styling Issues
- Clear browser cache
- Rebuild extension (`npm run build`)
- Check for CSS conflicts with host website

### Performance Issues
- Reduce text selection size
- Check Chrome DevTools for memory leaks
- Verify no infinite re-renders in React components

## Contributing

1. Make changes in `src/` directory
2. Test thoroughly using the scenarios above
3. Run `npm run build` before submitting
4. Ensure all features work across different websites