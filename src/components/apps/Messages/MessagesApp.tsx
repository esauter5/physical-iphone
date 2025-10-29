import React, { useState } from 'react';
import type { Conversation, Message } from '../../../types';
import './MessagesApp.css';

interface MessagesAppProps {
  onClose: () => void;
}

const MessagesApp: React.FC<MessagesAppProps> = ({ onClose }) => {
  const [conversations] = useState<Conversation[]>([
    {
      id: '1',
      contactName: 'John Appleseed',
      messages: [
        {
          id: '1',
          text: 'Hey! How are you?',
          timestamp: Date.now() - 300000, // 5 minutes ago
          isSent: false,
        },
        {
          id: '2',
          text: 'I\'m doing great, thanks!',
          timestamp: Date.now() - 120000, // 2 minutes ago
          isSent: true,
        },
        {
          id: '3',
          text: 'Want to grab lunch later?',
          timestamp: Date.now() - 60000, // 1 minute ago
          isSent: false,
        },
      ],
      lastMessageTime: Date.now() - 60000,
    },
  ]);

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newMessageText, setNewMessageText] = useState('');

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
  };

  const handleBack = () => {
    setSelectedConversation(null);
    setNewMessageText('');
  };

  const handleSendMessage = () => {
    if (!selectedConversation || !newMessageText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: newMessageText.trim(),
      timestamp: Date.now(),
      isSent: true,
    };

    // Update the conversation with the new message
    const updatedConversation: Conversation = {
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMessage],
      lastMessageTime: Date.now(),
    };

    setSelectedConversation(updatedConversation);
    setNewMessageText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const getLastMessage = (conversation: Conversation) => {
    if (conversation.messages.length === 0) return 'No messages';
    const lastMsg = conversation.messages[conversation.messages.length - 1];
    return lastMsg.text.length > 30 ? lastMsg.text.substring(0, 30) + '...' : lastMsg.text;
  };

  // Detail view - showing conversation
  if (selectedConversation) {
    return (
      <div className="messages-app">
        <div className="messages-nav-bar">
          <button className="messages-nav-button" onClick={handleBack}>
            Messages
          </button>
          <h1 className="messages-nav-title">{selectedConversation.contactName}</h1>
        </div>
        <div className="messages-conversation">
          {selectedConversation.messages.map((message) => (
            <div
              key={message.id}
              className={`messages-bubble-container ${message.isSent ? 'sent' : 'received'}`}
            >
              <div className={`messages-bubble ${message.isSent ? 'sent' : 'received'}`}>
                <div className="messages-bubble-text">{message.text}</div>
              </div>
              <div className="messages-bubble-time">{formatTime(message.timestamp)}</div>
            </div>
          ))}
        </div>
        <div className="messages-input-bar">
          <input
            type="text"
            className="messages-input"
            placeholder="Text Message"
            value={newMessageText}
            onChange={(e) => setNewMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            className="messages-send-button"
            onClick={handleSendMessage}
            disabled={!newMessageText.trim()}
          >
            Send
          </button>
        </div>
      </div>
    );
  }

  // List view - showing all conversations
  return (
    <div className="messages-app">
      <div className="messages-nav-bar">
        <h1 className="messages-nav-title">Messages</h1>
      </div>
      <div className="messages-list">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            className="messages-list-item"
            onClick={() => handleSelectConversation(conversation)}
          >
            <div className="messages-list-item-avatar"></div>
            <div className="messages-list-item-content">
              <div className="messages-list-item-name">{conversation.contactName}</div>
              <div className="messages-list-item-preview">{getLastMessage(conversation)}</div>
            </div>
            <div className="messages-list-item-time">{formatTime(conversation.lastMessageTime)}</div>
            <div className="messages-list-item-chevron">›</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessagesApp;

