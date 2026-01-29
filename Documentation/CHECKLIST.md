# Implementation Checklist

Use this checklist to ensure everything is set up correctly.

## Pre-Installation
- [ ] Node.js 18+ installed (`node --version`)
- [ ] Python 3.9+ installed (`python --version`)
- [ ] npm installed (`npm --version`)
- [ ] OpenAI API key obtained
- [ ] Git installed (if cloning repos)

## Installation Steps

### Backend Setup
- [ ] Created Python virtual environment
- [ ] Activated virtual environment
- [ ] Installed Python dependencies from requirements.txt
- [ ] Created .env file
- [ ] Added OPENAI_API_KEY to .env
- [ ] Tested backend startup (`python backend.py`)
- [ ] Verified health endpoint works (http://localhost:8000/api/health)

### Frontend Setup
- [ ] Installed npm dependencies (`npm install`)
- [ ] Verified all source files exist in src/
  - [ ] src/main.jsx
  - [ ] src/App.jsx
  - [ ] src/App.css
  - [ ] src/agui-adapter.js
- [ ] Tested frontend startup (`npm run dev`)
- [ ] Opened http://localhost:5173 in browser

## Verification Tests

### Backend Health
- [ ] http://localhost:8000/api/health returns healthy status
- [ ] No errors in terminal where backend is running
- [ ] Backend logs show "Backend starting on http://localhost:8000"

### Frontend Health
- [ ] Frontend loads without errors
- [ ] Browser console shows no errors
- [ ] Status indicator shows "🟢 connected"
- [ ] Input field is enabled and responsive

### Streaming Test
- [ ] Send message: "Hello"
- [ ] Response starts streaming within 1 second
- [ ] Tokens appear one by one
- [ ] "Time to first token" displays
- [ ] Message completes successfully

## Functionality Checklist

### Basic Features
- [ ] Can type messages
- [ ] Can send messages (button click)
- [ ] Can send messages (Enter key)
- [ ] Messages appear in chat history
- [ ] Timestamps show on messages
- [ ] User messages align right (blue)
- [ ] Assistant messages align left (white)

### Streaming Features
- [ ] Tokens stream in real-time
- [ ] No visible lag or stuttering
- [ ] UI stays responsive during streaming
- [ ] Can scroll while streaming
- [ ] Auto-scrolls to latest message
- [ ] Time to first token displays
- [ ] Typing indicator shows during streaming

### Error Handling
- [ ] Empty messages are prevented
- [ ] Button disables during streaming
- [ ] Errors display in UI
- [ ] Backend disconnection handled gracefully

## Performance Checks

### Timing Metrics
- [ ] Time to first token < 500ms
- [ ] Streaming feels smooth
- [ ] No noticeable pauses
- [ ] Consistent speed throughout

### Resource Usage
- [ ] CPU usage acceptable (check Activity Monitor/Task Manager)
- [ ] Memory usage stable (not growing over time)
- [ ] Network connection stable
- [ ] No console errors accumulating

## Browser Compatibility

Test in at least one browser:
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari

Verify:
- [ ] UI renders correctly
- [ ] Streaming works
- [ ] No console errors
- [ ] DevTools Network tab shows SSE connection

## Documentation Review

- [ ] Read README.md
- [ ] Understand ARCHITECTURE.md
- [ ] Review testing-guide.md
- [ ] Know where to record findings (spike-report.md)

## Ready for Testing

Once all above items are checked:
- [ ] System is fully operational
- [ ] Ready to run systematic tests
- [ ] Can proceed with spike evaluation

## If Something Doesn't Work

**Backend won't start:**
1. Check Python version
2. Verify virtual environment is activated
3. Reinstall dependencies
4. Check if port 8000 is available
5. Verify .env file exists with valid API key

**Frontend won't start:**
1. Delete node_modules and reinstall
2. Check if port 5173 is available
3. Verify all files exist in src/
4. Check for syntax errors in terminal

**Streaming doesn't work:**
1. Verify backend is running
2. Check browser console for errors
3. Look at Network tab for failed requests
4. Verify CORS is working
5. Check API key is valid

**UI shows "disconnected":**
1. Backend not running
2. Wrong backend URL in agui-adapter.js
3. CORS blocking requests
4. Firewall blocking localhost connections

---

## Final Pre-Test Verification

Before starting systematic testing:

1. [ ] Both backend and frontend running
2. [ ] Status shows "🟢 connected"
3. [ ] Sent at least one test message successfully
4. [ ] Browser DevTools open (Network + Console tabs)
5. [ ] Have testing-guide.md ready
6. [ ] Have spike-report.md ready to fill out
7. [ ] Ready to take screenshots

**All checks passed?** → Proceed to testing-guide.md!

---

**Date Completed:** _______________
**Completed By:** _______________
**Issues Encountered:** _______________