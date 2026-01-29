# Testing Guide - AG-UI Streaming Spike

## Quick Test Checklist

Use this checklist to systematically evaluate the streaming behavior:

### Pre-Test Setup
- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:5173
- [ ] Backend status shows "🟢 connected"
- [ ] Browser DevTools Network tab open
- [ ] Browser Console open for timing logs

### Test Cases

#### Test 1: Basic Streaming
**Query:** "Tell me a joke"

**Observe:**
- [ ] Response starts streaming within 500ms
- [ ] Tokens appear smoothly one-by-one
- [ ] No visible stuttering or pauses
- [ ] UI remains responsive (can type while streaming)

**Record:**
- Time to first token: ______ ms
- Total time: ______ ms
- Smoothness rating (1-5): ______

---

#### Test 2: Medium Complexity
**Query:** "Explain how neural networks work in simple terms"

**Observe:**
- [ ] Consistent streaming speed throughout
- [ ] No lag between token batches
- [ ] Text remains readable as it streams
- [ ] Auto-scroll works properly

**Record:**
- Time to first token: ______ ms
- Total time: ______ ms
- Any pauses noticed: Yes / No
- If yes, approximate pause duration: ______ ms

---

#### Test 3: Long Response
**Query:** "Write a detailed story about a robot exploring Mars. Include descriptions of the landscape and the robot's thoughts."

**Observe:**
- [ ] Streaming remains smooth for entire response
- [ ] Memory usage stays stable (check DevTools Performance)
- [ ] No connection drops
- [ ] Can scroll while streaming continues

**Record:**
- Time to first token: ______ ms
- Total time: ______ ms
- Approximate word count: ______
- Performance issues: None / [Describe]

---

#### Test 4: Rapid Succession
Send 3 queries quickly, one after another (don't wait for completion).

**Queries:**
1. "What is AI?"
2. "What is machine learning?"
3. "What is deep learning?"

**Observe:**
- [ ] Messages queue properly
- [ ] Each response streams correctly
- [ ] No mixing of responses
- [ ] Backend handles queue without errors

**Record:**
- All messages processed: Yes / No
- Any errors in console: Yes / No
- Backend status remains connected: Yes / No

---

#### Test 5: Network Tab Analysis

**While streaming a response, check the Network tab:**

**Look for:**
- [ ] SSE connection to `/api/chat/stream`
- [ ] Connection type: "eventsource" or "text/event-stream"
- [ ] Size shows data growing in real-time
- [ ] Time shows connection stays open

**Record findings:**
- Connection method: ______
- Data transfer rate: ______ KB/s
- Connection drops: Yes / No

---

## Advanced Observations

### Browser Console Logs

The app logs timing information. After each test, check console for:

```
Time to first token: XXXms
Total streaming time: XXXms
```

**Record patterns:**
- First request TTFT: ______ ms (often slower due to cold start)
- Subsequent requests TTFT: ______ ms
- Consistency: Stable / Variable

### Visual Inspection

**Answer these questions while watching the streaming:**

1. **Token visibility**: Can you see individual tokens appearing?
   - [ ] Yes, clearly visible
   - [ ] No, appears too fast to see individual tokens
   - [ ] Sometimes, depending on response speed

2. **Reading experience**: Can you start reading while streaming?
   - [ ] Yes, comfortable
   - [ ] Somewhat, but distracting
   - [ ] No, too fast or inconsistent

3. **UI polish**: Does the streaming feel "professional"?
   - [ ] Yes, smooth like ChatGPT
   - [ ] Good but could be improved
   - [ ] No, feels janky

### Error Testing

**Test error handling:**

1. Stop the backend server while a message is streaming
   - [ ] Error message appears
   - [ ] UI doesn't crash
   - [ ] Can still interact with interface

2. Send invalid/empty messages
   - [ ] Handled gracefully
   - [ ] Shows appropriate feedback

---

## Comparison Benchmark

**Compare with ChatGPT (if possible):**

| Metric | AG-UI Spike | ChatGPT | Notes |
|--------|-------------|---------|-------|
| Time to first token | ___ ms | ~200ms | |
| Streaming smoothness | 1-5 | 5 | |
| UI responsiveness | 1-5 | 5 | |
| Overall feel | 1-5 | 5 | |

---

## Summary Assessment

### Streaming Responsiveness Rating

**Overall Score: ___/10**

**Strengths:**
- 
- 
- 

**Weaknesses:**
- 
- 
- 

**Critical Issues (if any):**
- 
- 

### Final Verdict

Is AG-UI streaming responsive enough for basic agent interactions?

- [ ] ✅ Yes - Ready for production
- [ ] ⚠️ Yes - With minor improvements needed
- [ ] ❌ No - Needs significant work
- [ ] 🔄 Unclear - More testing required

**Reasoning:**


**Recommendation:**
- [ ] Proceed to next phase
- [ ] Investigate specific issues: ______
- [ ] Try alternative approach: ______

---

## Screenshots Taken

- [ ] UI showing streaming in progress
- [ ] Network tab with SSE connection
- [ ] Console with timing logs
- [ ] Complete conversation view

Save screenshots to: `./screenshots/`

---

## Additional Notes

Record any unexpected behavior, edge cases, or interesting observations:






---

**Tester:** ________________
**Date:** ________________
**Browser:** ________________
**OS:** ________________