# Chat Interface Examples

## Table of Contents

1. [Basic HTML Examples](#basic-html-examples)
2. [JavaScript Integration](#javascript-integration)
3. [Framework Integration](#framework-integration)
4. [Customization Examples](#customization-examples)
5. [Advanced Use Cases](#advanced-use-cases)
6. [Troubleshooting](#troubleshooting)

## Basic HTML Examples

### Minimal Chat Interface

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple Chat</title>
    <link rel="stylesheet" href="Style.css">
</head>
<body>
    <div id="chat-container">
        <div id="chat-header">
            Chat Room
        </div>
        <div id="chat-window">
            <div id="chat-messages">
                <div>Welcome to the chat!</div>
            </div>
            <div>
                <input type="text" id="chat-message" placeholder="Type a message...">
                <button id="chat-send">Send</button>
            </div>
        </div>
    </div>
</body>
</html>
```

### Enhanced Chat Interface with Semantic HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enhanced Chat Interface</title>
    <link rel="stylesheet" href="Style.css">
    <style>
        .message {
            margin: 8px 0;
            padding: 6px;
            border-radius: 4px;
            background-color: #f8f9fa;
        }
        .user-message {
            background-color: #e3f2fd;
            text-align: right;
            margin-left: 20%;
        }
        .system-message {
            background-color: #fff3e0;
            font-style: italic;
            text-align: center;
        }
        .timestamp {
            font-size: 0.8em;
            color: #666;
            margin-left: 8px;
        }
    </style>
</head>
<body>
    <main>
        <div id="chat-container" role="application" aria-label="Chat interface">
            <header id="chat-header" role="banner">
                <h1 style="margin: 0; font-size: 16px;">Support Chat</h1>
            </header>
            <div id="chat-window">
                <div id="chat-messages" 
                     role="log" 
                     aria-live="polite" 
                     aria-label="Chat messages">
                    <div class="message system-message">
                        Chat session started
                        <span class="timestamp">10:30 AM</span>
                    </div>
                    <div class="message">
                        Hello! How can I help you today?
                        <span class="timestamp">10:30 AM</span>
                    </div>
                </div>
                <div class="input-section">
                    <label for="chat-message" class="sr-only">Type your message</label>
                    <input type="text" 
                           id="chat-message" 
                           placeholder="Type a message..."
                           maxlength="500"
                           autocomplete="off"
                           aria-label="Message input">
                    <button id="chat-send" 
                            type="button"
                            aria-label="Send message">
                        Send
                    </button>
                </div>
            </div>
        </div>
    </main>
</body>
</html>
```

### Responsive Chat Interface

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Chat</title>
    <link rel="stylesheet" href="Style.css">
    <style>
        /* Responsive enhancements */
        @media (max-width: 768px) {
            #chat-container {
                width: 100vw;
                height: 100vh;
                border: none;
                border-radius: 0;
            }
            
            #chat-messages {
                height: calc(100vh - 120px);
            }
        }
        
        @media (min-width: 769px) {
            #chat-container {
                width: min(400px, 90vw);
                height: min(500px, 80vh);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                border-radius: 8px;
                overflow: hidden;
            }
        }
        
        .input-section {
            display: flex;
            gap: 8px;
            align-items: center;
        }
        
        #chat-message {
            flex: 1;
            min-width: 0;
        }
    </style>
</head>
<body>
    <div id="chat-container">
        <div id="chat-header">
            Mobile-Friendly Chat
        </div>
        <div id="chat-window">
            <div id="chat-messages">
                <!-- Messages will be added here -->
            </div>
            <div class="input-section">
                <input type="text" id="chat-message" placeholder="Type a message...">
                <button id="chat-send">Send</button>
            </div>
        </div>
    </div>
</body>
</html>
```

## JavaScript Integration

### Basic Chat Functionality

```html
<script>
class ChatInterface {
    constructor() {
        this.messageInput = document.getElementById('chat-message');
        this.sendButton = document.getElementById('chat-send');
        this.messagesContainer = document.getElementById('chat-messages');
        
        this.init();
    }
    
    init() {
        // Event listeners
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // Initial setup
        this.addMessage('Welcome to the chat!', 'system');
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (message) {
            this.addMessage(message, 'user');
            this.messageInput.value = '';
            
            // Simulate response (replace with actual chat logic)
            setTimeout(() => {
                this.addMessage('Thanks for your message!', 'bot');
            }, 1000);
        }
    }
    
    addMessage(text, type = 'default') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const timestamp = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        messageDiv.innerHTML = `
            ${text}
            <span class="timestamp">${timestamp}</span>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
}

// Initialize chat when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatInterface();
});
</script>
```

### Advanced Chat with WebSocket

```html
<script>
class WebSocketChat {
    constructor(wsUrl) {
        this.wsUrl = wsUrl;
        this.messageInput = document.getElementById('chat-message');
        this.sendButton = document.getElementById('chat-send');
        this.messagesContainer = document.getElementById('chat-messages');
        this.ws = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.connectWebSocket();
    }
    
    setupEventListeners() {
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Handle page unload
        window.addEventListener('beforeunload', () => {
            if (this.ws) {
                this.ws.close();
            }
        });
    }
    
    connectWebSocket() {
        try {
            this.ws = new WebSocket(this.wsUrl);
            
            this.ws.onopen = () => {
                this.updateConnectionStatus('Connected');
                this.enableInput();
            };
            
            this.ws.onmessage = (event) => {
                const data = JSON.parse(event.data);
                this.handleIncomingMessage(data);
            };
            
            this.ws.onclose = () => {
                this.updateConnectionStatus('Disconnected');
                this.disableInput();
                
                // Attempt to reconnect
                setTimeout(() => this.connectWebSocket(), 3000);
            };
            
            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                this.addMessage('Connection error occurred', 'system');
            };
            
        } catch (error) {
            console.error('Failed to connect:', error);
            this.addMessage('Failed to connect to chat server', 'system');
        }
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (message && this.ws && this.ws.readyState === WebSocket.OPEN) {
            const messageData = {
                type: 'message',
                text: message,
                timestamp: Date.now(),
                userId: this.getUserId()
            };
            
            this.ws.send(JSON.stringify(messageData));
            this.addMessage(message, 'user');
            this.messageInput.value = '';
        }
    }
    
    handleIncomingMessage(data) {
        switch (data.type) {
            case 'message':
                this.addMessage(data.text, 'other');
                break;
            case 'system':
                this.addMessage(data.text, 'system');
                break;
            case 'userJoined':
                this.addMessage(`${data.username} joined the chat`, 'system');
                break;
            case 'userLeft':
                this.addMessage(`${data.username} left the chat`, 'system');
                break;
        }
    }
    
    addMessage(text, type = 'default') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const timestamp = new Date().toLocaleTimeString();
        messageDiv.innerHTML = `
            <div class="message-content">${this.escapeHtml(text)}</div>
            <div class="message-timestamp">${timestamp}</div>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    updateConnectionStatus(status) {
        const header = document.getElementById('chat-header');
        header.textContent = `Chat - ${status}`;
    }
    
    enableInput() {
        this.messageInput.disabled = false;
        this.sendButton.disabled = false;
        this.messageInput.placeholder = 'Type a message...';
    }
    
    disableInput() {
        this.messageInput.disabled = true;
        this.sendButton.disabled = true;
        this.messageInput.placeholder = 'Connecting...';
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    getUserId() {
        // Generate or retrieve user ID
        let userId = localStorage.getItem('chatUserId');
        if (!userId) {
            userId = 'user_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('chatUserId', userId);
        }
        return userId;
    }
}

// Initialize WebSocket chat
document.addEventListener('DOMContentLoaded', () => {
    const wsUrl = 'ws://localhost:8080/chat'; // Replace with your WebSocket URL
    new WebSocketChat(wsUrl);
});
</script>
```

## Framework Integration

### React Component

```jsx
import React, { useState, useEffect, useRef } from 'react';
import './Style.css';

const ChatInterface = ({ onMessage, messages = [] }) => {
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);
    
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    
    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    const handleSend = () => {
        if (inputValue.trim() && onMessage) {
            onMessage(inputValue.trim());
            setInputValue('');
        }
    };
    
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };
    
    return (
        <div id="chat-container">
            <div id="chat-header">
                Chat Room
            </div>
            <div id="chat-window">
                <div id="chat-messages">
                    {messages.map((message, index) => (
                        <div 
                            key={index} 
                            className={`message ${message.type || 'default'}-message`}
                        >
                            {message.text}
                            <span className="timestamp">
                                {new Date(message.timestamp).toLocaleTimeString()}
                            </span>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="input-section">
                    <input
                        id="chat-message"
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type a message..."
                    />
                    <button id="chat-send" onClick={handleSend}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

// Usage example
const App = () => {
    const [messages, setMessages] = useState([
        { text: 'Welcome to the chat!', type: 'system', timestamp: Date.now() }
    ]);
    
    const handleMessage = (text) => {
        const newMessage = {
            text,
            type: 'user',
            timestamp: Date.now()
        };
        
        setMessages(prev => [...prev, newMessage]);
        
        // Simulate response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                text: 'Thanks for your message!',
                type: 'bot',
                timestamp: Date.now()
            }]);
        }, 1000);
    };
    
    return <ChatInterface messages={messages} onMessage={handleMessage} />;
};

export default App;
```

### Vue.js Component

```vue
<template>
    <div id="chat-container">
        <div id="chat-header">
            {{ title }}
        </div>
        <div id="chat-window">
            <div id="chat-messages" ref="messagesContainer">
                <div 
                    v-for="(message, index) in messages" 
                    :key="index"
                    :class="`message ${message.type || 'default'}-message`"
                >
                    {{ message.text }}
                    <span class="timestamp">
                        {{ formatTime(message.timestamp) }}
                    </span>
                </div>
            </div>
            <div class="input-section">
                <input
                    id="chat-message"
                    v-model="newMessage"
                    @keyup.enter="sendMessage"
                    placeholder="Type a message..."
                    :disabled="isDisconnected"
                />
                <button 
                    id="chat-send" 
                    @click="sendMessage"
                    :disabled="isDisconnected || !newMessage.trim()"
                >
                    Send
                </button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ChatInterface',
    props: {
        title: {
            type: String,
            default: 'Chat Room'
        }
    },
    data() {
        return {
            newMessage: '',
            messages: [
                {
                    text: 'Welcome to the chat!',
                    type: 'system',
                    timestamp: Date.now()
                }
            ],
            isDisconnected: false
        };
    },
    methods: {
        sendMessage() {
            if (this.newMessage.trim()) {
                this.addMessage(this.newMessage.trim(), 'user');
                this.$emit('message-sent', this.newMessage.trim());
                this.newMessage = '';
                
                // Simulate response
                setTimeout(() => {
                    this.addMessage('Thanks for your message!', 'bot');
                }, 1000);
            }
        },
        
        addMessage(text, type = 'default') {
            this.messages.push({
                text,
                type,
                timestamp: Date.now()
            });
            
            this.$nextTick(() => {
                this.scrollToBottom();
            });
        },
        
        scrollToBottom() {
            const container = this.$refs.messagesContainer;
            container.scrollTop = container.scrollHeight;
        },
        
        formatTime(timestamp) {
            return new Date(timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    }
};
</script>

<style scoped>
/* Component-specific styles can be added here */
.input-section {
    display: flex;
    gap: 8px;
    align-items: center;
}

#chat-message {
    flex: 1;
}

.message {
    margin: 8px 0;
    padding: 8px;
    border-radius: 4px;
    background-color: #f8f9fa;
}

.user-message {
    background-color: #e3f2fd;
    text-align: right;
}

.bot-message {
    background-color: #f3e5f5;
}

.system-message {
    background-color: #fff3e0;
    font-style: italic;
    text-align: center;
}

.timestamp {
    font-size: 0.8em;
    color: #666;
    margin-left: 8px;
}
</style>
```

## Customization Examples

### Dark Theme

```css
/* Dark theme override */
.dark-theme #chat-container {
    background-color: #2d3748;
    border-color: #4a5568;
}

.dark-theme #chat-header {
    background-color: #1a202c;
    color: #e2e8f0;
}

.dark-theme #chat-window {
    background-color: #2d3748;
    color: #e2e8f0;
}

.dark-theme #chat-messages {
    background-color: #1a202c;
}

.dark-theme #chat-message {
    background-color: #4a5568;
    color: #e2e8f0;
    border: 1px solid #718096;
}

.dark-theme #chat-send {
    background-color: #4299e1;
    color: white;
}

.dark-theme #chat-send:hover {
    background-color: #3182ce;
}
```

### Custom Color Schemes

```css
/* Blue theme */
.blue-theme #chat-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.blue-theme #chat-send {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    border-radius: 4px;
}

/* Green theme */
.green-theme #chat-header {
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.green-theme #chat-send {
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
    border: none;
    border-radius: 4px;
}

/* Modern theme with animations */
.modern-theme #chat-container {
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    overflow: hidden;
}

.modern-theme #chat-send {
    transition: all 0.3s ease;
    border-radius: 20px;
}

.modern-theme #chat-send:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
```

## Advanced Use Cases

### Multi-User Chat with User Avatars

```html
<style>
.message-with-avatar {
    display: flex;
    align-items: flex-start;
    margin: 12px 0;
    gap: 8px;
}

.avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: linear-gradient(45deg, #667eea, #764ba2);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
    font-size: 12px;
    flex-shrink: 0;
}

.message-content {
    flex: 1;
    background: #f1f3f4;
    padding: 8px 12px;
    border-radius: 12px;
    margin-left: 8px;
}

.username {
    font-weight: bold;
    font-size: 0.9em;
    margin-bottom: 4px;
    color: #5f6368;
}
</style>

<script>
function addUserMessage(username, text, avatarText) {
    const messagesContainer = document.getElementById('chat-messages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-with-avatar';
    
    messageDiv.innerHTML = `
        <div class="avatar">${avatarText}</div>
        <div class="message-content">
            <div class="username">${username}</div>
            <div>${text}</div>
            <div class="timestamp">${new Date().toLocaleTimeString()}</div>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Usage
addUserMessage('John Doe', 'Hello everyone!', 'JD');
addUserMessage('Jane Smith', 'Hi there!', 'JS');
</script>
```

### File Upload Integration

```html
<style>
.file-upload-area {
    border: 2px dashed #ccc;
    border-radius: 4px;
    padding: 20px;
    text-align: center;
    margin: 10px 0;
    display: none;
}

.file-upload-area.active {
    display: block;
}

.file-message {
    background: #e8f4fd;
    border-left: 4px solid #1976d2;
    padding: 8px 12px;
    margin: 8px 0;
}
</style>

<script>
class FileUploadChat extends ChatInterface {
    constructor() {
        super();
        this.setupFileUpload();
    }
    
    setupFileUpload() {
        // Add file input
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.id = 'file-input';
        fileInput.style.display = 'none';
        fileInput.multiple = true;
        document.body.appendChild(fileInput);
        
        // Add upload button
        const uploadBtn = document.createElement('button');
        uploadBtn.textContent = '📎';
        uploadBtn.onclick = () => fileInput.click();
        
        const inputSection = this.sendButton.parentNode;
        inputSection.insertBefore(uploadBtn, this.sendButton);
        
        // Handle file selection
        fileInput.addEventListener('change', (e) => {
            this.handleFileUpload(e.target.files);
        });
        
        // Drag and drop
        this.messagesContainer.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        this.messagesContainer.addEventListener('drop', (e) => {
            e.preventDefault();
            this.handleFileUpload(e.dataTransfer.files);
        });
    }
    
    async handleFileUpload(files) {
        for (let file of files) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                this.addMessage(`File ${file.name} is too large (max 5MB)`, 'system');
                continue;
            }
            
            this.addFileMessage(file);
            
            // Simulate upload
            try {
                await this.uploadFile(file);
                this.addMessage(`File ${file.name} uploaded successfully`, 'system');
            } catch (error) {
                this.addMessage(`Failed to upload ${file.name}`, 'system');
            }
        }
    }
    
    addFileMessage(file) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message file-message';
        messageDiv.innerHTML = `
            📎 ${file.name} (${this.formatFileSize(file.size)})
            <span class="timestamp">${new Date().toLocaleTimeString()}</span>
        `;
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    async uploadFile(file) {
        // Implement actual file upload logic here
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                Math.random() > 0.1 ? resolve() : reject();
            }, 2000);
        });
    }
}
</script>
```

## Troubleshooting

### Common Issues and Solutions

#### 1. Chat not displaying correctly

**Problem**: CSS styles not applying properly
```css
/* Solution: Ensure proper CSS specificity */
body #chat-container {
    width: 300px !important;
}
```

#### 2. Scrolling not working

**Problem**: Messages don't auto-scroll to bottom
```javascript
// Solution: Force scroll after adding messages
function scrollToBottom() {
    const container = document.getElementById('chat-messages');
    container.scrollTop = container.scrollHeight;
    
    // Alternative with smooth scrolling
    container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
    });
}
```

#### 3. Input not responding

**Problem**: Event listeners not attached
```javascript
// Solution: Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    const sendBtn = document.getElementById('chat-send');
    const messageInput = document.getElementById('chat-message');
    
    if (sendBtn && messageInput) {
        sendBtn.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
});
```

#### 4. Mobile layout issues

**Problem**: Chat not responsive on mobile
```css
/* Solution: Add viewport meta and responsive CSS */
@media (max-width: 768px) {
    #chat-container {
        width: 100vw;
        height: 100vh;
        border: none;
    }
    
    #chat-messages {
        height: calc(100vh - 100px);
    }
}
```

### Performance Optimization

```javascript
// Limit message history to prevent memory issues
function limitMessageHistory(maxMessages = 100) {
    const container = document.getElementById('chat-messages');
    const messages = container.children;
    
    while (messages.length > maxMessages) {
        container.removeChild(messages[0]);
    }
}

// Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedScroll = debounce(() => {
    // Handle scroll events
}, 100);

document.getElementById('chat-messages').addEventListener('scroll', debouncedScroll);
```