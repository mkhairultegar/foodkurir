// Chat System

function sendMessage(text) {
    const user = getUser();
    
    const message = {
        id: Date.now(),
        userId: user.phone,
        role: user.role,
        text: text,
        timestamp: new Date().toISOString()
    };
    
    let messages = getAllMessages();
    messages.push(message);
    
    localStorage.setItem('ayamkt_messages', JSON.stringify(messages));
    loadMessages();
}

function getAllMessages() {
    const messages = localStorage.getItem('ayamkt_messages');
    return messages ? JSON.parse(messages) : [];
}

function loadMessages() {
    const user = getUser();
    const messages = getAllMessages();
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatMessages) return;
    
    if (messages.length === 0) {
        chatMessages.innerHTML = '<p class="empty-chat">Belum ada pesan. Mulai percakapan!</p>';
        return;
    }
    
    chatMessages.innerHTML = '';
    
    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        const isOwn = msg.userId === user.phone;
        
        messageDiv.className = `chat-message ${isOwn ? 'own-message' : 'other-message'}`;
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <strong>${isOwn ? 'Anda' : (msg.role === 'admin' ? 'Admin' : msg.userId)}</strong>
                <span class="message-time">${formatTime(msg.timestamp)}</span>
            </div>
            <div class="message-text">${escapeHtml(msg.text)}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
    });
    
    // Auto scroll
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}