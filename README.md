# AG-UI + LangChain Streaming Spike

## Objective
Evaluate streaming responsiveness when integrating LangChain with AG-UI frontend.

## What This Spike Tests
- Real-time token-by-token streaming from LangChain to AG-UI
- UI responsiveness during agent execution
- Time to first token

## Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- Git

## Setup Instructions

### Step 1: Set Up AG-UI Frontend

```bash
# Clone AG-UI quickstart
git clone https://github.com/ai-ng/ag-ui-quickstart.git
cd ag-ui-quickstart

# Install dependencies
npm install

# Copy our custom adapter
cp ../agui-adapter.js src/
cp ../App.jsx src/

# Start the frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Step 2: Set Up Python Backend

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install --break-system-packages langchain langchain-openai fastapi uvicorn python-dotenv sse-starlette

# Set your OpenAI API key
export OPENAI_API_KEY="your-api-key-here"
# Or create a .env file with: OPENAI_API_KEY=your-api-key-here

# Start the backend
python backend.py
```

The backend will run on `http://localhost:8000`

### Step 3: Test the Integration

1. Open `http://localhost:5173` in your browser
2. Type a message like "Tell me a story about a robot"
3. Observe the streaming behavior

## Evaluation Checklist

During testing, observe:
- [ ] Does the response stream smoothly token-by-token?
- [ ] Is there noticeable lag or stuttering?
- [ ] How long until the first token appears?
- [ ] Does the UI remain responsive during streaming?

## Expected Outcome

You should see the LangChain agent's response appearing character-by-character in real-time in the AG-UI interface, similar to ChatGPT's streaming behavior.

## Troubleshooting

**Frontend won't start:**
- Ensure Node.js 18+ is installed
- Delete `node_modules` and run `npm install` again

**Backend won't start:**
- Check Python version: `python --version`
- Ensure all dependencies installed
- Verify OPENAI_API_KEY is set

**No streaming visible:**
- Check browser console for errors
- Verify backend is running on port 8000
- Check network tab for SSE connection

## Files Included

- `backend.py` - LangChain agent with streaming endpoint
- `agui-adapter.js` - AG-UI protocol adapter
- `App.jsx` - Modified AG-UI frontend component
- `spike-report.md` - Documentation template
