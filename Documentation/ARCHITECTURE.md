# AG-UI + LangChain Architecture

```mermaid
graph TB
    subgraph "Browser (Port 5173)"
        UI[AG-UI React Frontend]
        Adapter[AG-UI Adapter]
    end
    
    subgraph "Backend (Port 8000)"
        API[FastAPI Server]
        Agent[LangChain Agent]
        LLM[OpenAI GPT-4o-mini]
    end
    
    UI -->|User Input| Adapter
    Adapter -->|HTTP POST| API
    API -->|Invoke| Agent
    Agent -->|Stream Request| LLM
    LLM -.->|Token Stream| Agent
    Agent -.->|SSE Stream| API
    API -.->|SSE Response| Adapter
    Adapter -.->|Update UI| UI
    
    style UI fill:#e1f5ff
    style Adapter fill:#fff3e0
    style API fill:#f3e5f5
    style Agent fill:#e8f5e9
    style LLM fill:#fce4ec
    
    classDef streaming stroke:#2196F3,stroke-width:3px,stroke-dasharray: 5 5
    class Agent,API,Adapter streaming
```

## Data Flow

### 1. User Sends Message
```
User types in UI → App.jsx captures input → AGUIAdapter.sendMessage()
```

### 2. Request to Backend
```
POST /api/chat/stream
{
  "message": "Tell me a story",
  "conversation_id": "conv_123"
}
```

### 3. LangChain Processing
```
Backend receives → Creates LangChain agent → Invokes with streaming
```

### 4. Token Streaming
```
OpenAI streams tokens → LangChain captures → FastAPI formats as SSE
```

### 5. SSE Format
```
data: {"type": "start"}

data: {"type": "token", "content": "Once"}

data: {"type": "token", "content": " upon"}

data: {"type": "token", "content": " a"}

...

data: {"type": "done"}
```

### 6. UI Updates
```
Adapter parses SSE → Calls onToken() callback → React updates state → UI re-renders
```

## Key Components

### AGUIAdapter (agui-adapter.js)
- Manages SSE connections
- Parses streamed data
- Handles errors and completion
- Provides callbacks for UI updates

### Backend (backend.py)
- FastAPI server with CORS
- LangChain integration
- SSE streaming implementation
- Error handling

### Frontend (App.jsx)
- React state management
- Real-time UI updates
- Timing measurements
- User interaction handling

## Streaming Protocol

The spike uses Server-Sent Events (SSE) for one-way streaming:

**Advantages:**
- Native browser support
- Automatic reconnection
- Simple protocol
- No WebSocket complexity

**Format:**
```
Content-Type: text/event-stream
Cache-Control: no-cache
Connection: keep-alive

data: {JSON payload}

data: {JSON payload}

...
```

## Evaluation Focus

This spike specifically measures:
- ⏱️ Time to first token (TTFT)
- 🎬 Streaming smoothness
- 📱 UI responsiveness
- 🔗 Connection stability

**Out of Scope:**
- Tool calling
- Multi-turn conversations
- Error recovery strategies
- Performance optimization