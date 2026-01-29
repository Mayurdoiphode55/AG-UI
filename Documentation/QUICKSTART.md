# 🚀 Quick Start - AG-UI + LangChain Streaming Spike

## Fastest Way to Get Started

### Option 1: Automated Setup (Recommended)

**On Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**On Windows:**
```bash
setup.bat
```

Then follow the on-screen instructions.

---

### Option 2: Manual Setup

#### Step 1: Install Python Dependencies
```bash
# Create virtual environment
python -m venv venv

# Activate it
source venv/bin/activate  # Mac/Linux
# OR
venv\Scripts\activate     # Windows

# Install packages
pip install --break-system-packages -r requirements.txt
```

#### Step 2: Configure OpenAI API Key
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your key
# OPENAI_API_KEY=sk-your-key-here
```

#### Step 3: Install Frontend Dependencies
```bash
npm install
```

#### Step 4: Start Backend
```bash
# Make sure venv is activated
python backend.py
```

You should see:
```
Backend starting on http://localhost:8000
```

#### Step 5: Start Frontend (New Terminal)
```bash
npm run dev
```

You should see:
```
Local:   http://localhost:5173/
```

#### Step 6: Test It!
1. Open http://localhost:5173 in your browser
2. Type: "Tell me a story about a robot"
3. Watch the response stream in real-time!

---

## What to Look For

✅ **Good Streaming:**
- Tokens appear smoothly one-by-one
- First token within 200-300ms
- No stuttering or pauses
- UI stays responsive

⚠️ **Potential Issues:**
- Lag before first token (>500ms)
- Chunky/batched appearance
- UI freezing during stream
- Connection errors

---

## Troubleshooting

### "Module not found" errors
```bash
# Backend
pip install --break-system-packages -r requirements.txt

# Frontend
rm -rf node_modules
npm install
```

### Backend won't start
```bash
# Check if port 8000 is in use
lsof -i :8000  # Mac/Linux
netstat -ano | findstr :8000  # Windows

# Kill the process or change port in backend.py
```

### Frontend won't connect to backend
1. Check backend is running: http://localhost:8000/api/health
2. Check browser console for CORS errors
3. Verify ports match in agui-adapter.js

### No OpenAI API Key
1. Get one from: https://platform.openai.com/api-keys
2. Add to .env file: `OPENAI_API_KEY=sk-...`
3. Restart backend

---

## Quick Tests

After setup, try these queries to test different aspects:

**Speed Test:**
```
Tell me a joke
```
Should stream very fast, good for measuring TTFT.

**Quality Test:**
```
Explain quantum computing in simple terms
```
Medium-length response to observe sustained streaming.

**Stress Test:**
```
Write a detailed story about a space explorer discovering an alien civilization
```
Long response to test connection stability.

---

## File Structure

```
.
├── backend.py              # LangChain streaming server
├── requirements.txt        # Python dependencies
├── package.json           # Node dependencies
├── vite.config.js         # Vite configuration
├── index.html             # HTML entry point
├── .env                   # Your API key (create this!)
├── src/
│   ├── main.jsx           # React entry
│   ├── App.jsx            # Main React component
│   ├── App.css            # Styles
│   └── agui-adapter.js    # AG-UI protocol adapter
├── README.md              # Full documentation
├── testing-guide.md       # Detailed test procedures
├── spike-report.md        # Report template
└── setup.sh / setup.bat   # Automated setup scripts
```

---

## Next Steps

1. ✅ Get it running
2. 📝 Follow testing-guide.md for systematic evaluation
3. 📊 Fill out spike-report.md with your findings
4. 🎯 Decide: Is streaming responsive enough?

---

## Need Help?

- Check README.md for detailed explanation
- Review testing-guide.md for test procedures
- Examine backend.py and App.jsx for implementation details
- Look at Network tab in DevTools to debug streaming

Good luck! 🎉