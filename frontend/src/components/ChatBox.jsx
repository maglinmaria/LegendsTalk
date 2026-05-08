import { useState, useRef, useEffect } from "react";
import axios from "axios";
import styles from './ChatBox.module.css';

// Import historical figure images
import einsteinImg from '../assets/einstein.png';
import kalamImg from '../assets/kalam.png';
import teslaImg from '../assets/tesla.png';
import ambedkarImg from '../assets/ambedkar.png';

function ChatBox({ selectedFigure }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      sender: "user",
      text: input
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/chat",
        {
          figure: selectedFigure,
          message: input
        }
      );

      const botMessage = {
        sender: "bot",
        text: response.data.reply
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.log(error);
      const errorMessage = {
        sender: "bot",
        text: "Apologies, I'm having trouble connecting. Please try again."
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getFigureImage = (figure) => {
    const images = {
      einstein: einsteinImg,
      kalam: kalamImg,
      tesla: teslaImg,
      ambedkar: ambedkarImg
    };
    return images[figure] || null;
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.messagesContainer} ref={messagesContainerRef}>
        {messages.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            color: 'rgba(255, 255, 255, 0.6)',
            marginTop: '2rem',
            fontStyle: 'italic'
          }}>
            Start a conversation with {selectedFigure === 'einstein' ? 'Albert Einstein' : 
                                   selectedFigure === 'kalam' ? 'APJ Abdul Kalam' :
                                   selectedFigure === 'tesla' ? 'Nikola Tesla' : 
                                   'B. R. Ambedkar'}
          </div>
        )}
        
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`${styles.message} ${styles[msg.sender]}`}
          >
            {msg.sender === 'bot' && (
              <div className={styles.avatar}>
                <img 
                  src={getFigureImage(selectedFigure)} 
                  alt={selectedFigure}
                  className={styles.avatarImage}
                />
              </div>
            )}
            <div className={`${styles.messageContent} ${msg.sender === 'bot' && loading && index === messages.length - 1 ? styles.typingMessage : ''}`}>
              {msg.text}
            </div>
            {msg.sender === 'user' && (
              <div className={styles.avatar}>
                U
              </div>
            )}
          </div>
        ))}
        
        {loading && (
          <div className={`${styles.message} ${styles.bot}`}>
            <div className={styles.avatar}>
              <img 
                src={getFigureImage(selectedFigure)} 
                alt={selectedFigure}
                className={styles.avatarImage}
              />
            </div>
            <div className={`${styles.messageContent} ${styles.typingMessage}`}>
              Thinking
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputContainer}>
        <input
          type="text"
          className={styles.input}
          placeholder={`Ask ${selectedFigure === 'einstein' ? 'Einstein' : 
                           selectedFigure === 'kalam' ? 'Dr. Kalam' :
                           selectedFigure === 'tesla' ? 'Tesla' : 
                           'Dr. Ambedkar'} anything...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={loading}
        />
        <button
          className={styles.sendButton}
          onClick={sendMessage}
          disabled={loading || !input.trim()}
        >
          {loading ? (
            <span className={styles.loadingSpinner}>⏳</span>
          ) : (
            <span>➤</span>
          )}
        </button>
      </div>
    </div>
  );
}

export default ChatBox;