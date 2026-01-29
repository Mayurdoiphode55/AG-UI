/**
 * AG-UI Frontend Component
 * Displays streaming LangChain responses
 */

import React, { useState, useEffect, useRef } from 'react';
import AGUIAdapter from './agui-adapter';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [firstTokenTime, setFirstTokenTime] = useState(null);
  
  const adapter = useRef(new AGUIAdapter());
  const messagesEndRef = useRef(null);
  const requestStartTime = useRef(null);

  // Check backend health on mount
  useEffect(() => {
    checkBackendHealth();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const checkBackendHealth = async () => {
    const health = await adapter.current.checkHealth();
    setBackendStatus(health.status === 'healthy' ? 'connected' : 'disconnected');
  };

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;

    const userMessage = input.trim();
    setInput('');
    
    // Add user message
    setMessages(prev => [...prev, {
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    }]);

    // Prepare for assistant response
    setIsStreaming(true);
    requestStartTime.current = Date.now();
    setFirstTokenTime(null);
    
    let assistantMessage = {
      role: 'assistant',
      content: '',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    const messageIndex = messages.length + 1;

    // Stream response
    await adapter.current.sendMessage(
      userMessage,
      
      // onToken - append each token
      (token) => {
        // Record time to first token
        if (!firstTokenTime && requestStartTime.current) {
          const ttft = Date.now() - requestStartTime.current;
          setFirstTokenTime(ttft);
          console.log(`Time to first token: ${ttft}ms`);
        }

        setMessages(prev => {
          const updated = [...prev];
          updated[messageIndex] = {
            ...updated[messageIndex],
            content: updated[messageIndex].content + token
          };
          return updated;
        });
      },
      
      // onComplete
      () => {
        setIsStreaming(false);
        const totalTime = Date.now() - requestStartTime.current;
        console.log(`Total streaming time: ${totalTime}ms`);
      },
      
      // onError
      (error) => {
        console.error('Streaming error:', error);
        setMessages(prev => {
          const updated = [...prev];
          updated[messageIndex] = {
            ...updated[messageIndex],
            content: `Error: ${error.message}`,
            error: true
          };
          return updated;
        });
        setIsStreaming(false);
      }
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>AG-UI + LangChain Streaming Spike</h1>
        <div className="status-bar">
          <span className={`status-indicator ${backendStatus}`}>
            {backendStatus === 'connected' ? '🟢' : '🔴'} Backend: {backendStatus}
          </span>
          {firstTokenTime && (
            <span className="timing-info">
              First token: {firstTokenTime}ms
            </span>
          )}
        </div>
      </header>

      <div className="chat-container">
        <div className="messages">
          {messages.length === 0 && (
            <div className="welcome-message">
              <h2>🚀 Ready to test streaming!</h2>
              <p>Try asking: "Tell me a story about a robot" or "Explain quantum computing"</p>
            </div>
          )}
          
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role} ${msg.error ? 'error' : ''}`}>
              <div className="message-role">
                {msg.role === 'user' ? '👤 You' : '🤖 Assistant'}
              </div>
              <div className="message-content">
                {msg.content || <span className="typing">●●●</span>}
              </div>
              <div className="message-timestamp">
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isStreaming}
            rows={3}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isStreaming}
            className={isStreaming ? 'streaming' : ''}
          >
            {isStreaming ? 'Streaming...' : 'Send'}
          </button>
        </div>
      </div>

      <footer className="footer">
        <p>Evaluating: Token-by-token streaming responsiveness</p>
      </footer>
    </div>
  );
}

export default App;