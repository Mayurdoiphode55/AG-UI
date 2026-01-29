/**
 * AG-UI Adapter for LangChain Backend
 * 
 * This adapter implements the AG-UI protocol to connect the frontend
 * with our LangChain streaming backend.
 */

const BACKEND_URL = 'http://localhost:8000';

export class AGUIAdapter {
  constructor() {
    this.conversationId = this.generateId();
  }

  /**
   * Send message and receive streaming response
   * 
   * @param {string} message - User input
   * @param {function} onToken - Callback for each token
   * @param {function} onComplete - Callback when done
   * @param {function} onError - Callback for errors
   */
  async sendMessage(message, onToken, onComplete, onError) {
    try {
      // Make request to streaming endpoint
      const response = await fetch(`${BACKEND_URL}/api/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          conversation_id: this.conversationId
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Set up Server-Sent Events reader
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      // Read stream
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        // Decode chunk
        buffer += decoder.decode(value, { stream: true });
        
        // Process complete SSE messages
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep incomplete line in buffer

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6); // Remove 'data: ' prefix
            
            try {
              const parsed = JSON.parse(data);
              
              if (parsed.type === 'token') {
                // Stream token to UI
                onToken(parsed.content);
              } else if (parsed.type === 'done') {
                // Streaming complete
                onComplete();
                return;
              } else if (parsed.type === 'error') {
                onError(new Error(parsed.content));
                return;
              }
            } catch (e) {
              // Skip malformed JSON
              console.warn('Failed to parse SSE data:', data);
            }
          }
        }
      }

      onComplete();
      
    } catch (error) {
      console.error('Streaming error:', error);
      onError(error);
    }
  }

  /**
   * Check if backend is healthy
   */
  async checkHealth() {
    try {
      const response = await fetch(`${BACKEND_URL}/api/health`);
      return await response.json();
    } catch (error) {
      console.error('Health check failed:', error);
      return { status: 'unhealthy', error: error.message };
    }
  }

  /**
   * Generate unique conversation ID
   */
  generateId() {
    return `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export default AGUIAdapter;