class Messenger {
    constructor() {
        this.chats = JSON.parse(localStorage.getItem('chats')) || [];
        this.currentChat = null;
        this.initializeEventListeners();
        this.renderChatList();
    }

    initializeEventListeners() {
        document.getElementById('sendButton').addEventListener('click', () => this.sendMessage());
        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        document.getElementById('new-chat').addEventListener('click', () => this.createNewChat());
    }

    createNewChat() {
        const chatName = prompt('Введите название чата:');
        if (chatName) {
            const newChat = {
                id: Date.now(),
                name: chatName,
                messages: []
            };
            this.chats.push(newChat);
            this.saveChats();
            this.renderChatList();
            this.selectChat(newChat.id);
        }
    }

    selectChat(chatId) {
        this.currentChat = this.chats.find(chat => chat.id === chatId);
        document.getElementById('current-chat').textContent = this.currentChat.name;
        this.renderMessages();
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        const text = input.value.trim();
        
        if (text && this.currentChat) {
            const message = {
                id: Date.now(),
                text: text,
                timestamp: new Date().toLocaleTimeString(),
                isOwn: true
            };
            
            this.currentChat.messages.push(message);
            this.saveChats();
            this.renderMessages();
            input.value = '';
            
            // Имитация ответа
            setTimeout(() => this.simulateReply(), 1000);
        }
    }

    simulateReply() {
        if (this.currentChat) {
            const replies = [
                "Привет! Как дела?",
                "Интересно...",
                "Согласен с тобой",
                "Расскажи подробнее",
                "Хорошо, понял"
            ];
            
            const reply = {
                id: Date.now(),
                text: replies[Math.floor(Math.random() * replies.length)],
                timestamp: new Date().toLocaleTimeString(),
                isOwn: false
            };
            
            this.currentChat.messages.push(reply);
            this.saveChats();
            this.renderMessages();
        }
    }

    renderChatList() {
        const chatList = document.getElementById('chatList');
        chatList.innerHTML = '';
        
        this.chats.forEach(chat => {
            const chatElement = document.createElement('div');
            chatElement.className = 'chat-item';
            chatElement.textContent = chat.name;
            chatElement.addEventListener('click', () => this.selectChat(chat.id));
            chatList.appendChild(chatElement);
        });
    }

    renderMessages() {
        const messagesContainer = document.getElementById('messages');
        messagesContainer.innerHTML = '';
        
        if (this.currentChat) {
            this.currentChat.messages.forEach(message => {
                const messageElement = document.createElement('div');
                messageElement.className = `message ${message.isOwn ? 'own' : 'other'}`;
                messageElement.innerHTML = `
                    <div class="message-text">${message.text}</div>
                    <div class="message-time">${message.timestamp}</div>
                `;
                messagesContainer.appendChild(messageElement);
            });
            
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    saveChats() {
        localStorage.setItem('chats', JSON.stringify(this.chats));
    }
}

// Инициализация мессенджера
document.addEventListener('DOMContentLoaded', () => {
    new Messenger();
});