import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Send, Sparkles, MessageCircle, HelpCircle, ArrowRight } from "lucide-react";
import Message from "./Message";
import styles from './ChatBox.module.css';

// Import historical figure images
import einsteinImg from '../assets/einstein.png';
import kalamImg from '../assets/kalam.png';
import teslaImg from '../assets/tesla.png';
import ambedkarImg from '../assets/ambedkar.png';

const personasData = {
  einstein: {
    name: 'Albert Einstein',
    title: 'Theoretical Physicist',
    image: einsteinImg,
    bio: 'Renowned theoretical physicist who developed the Theory of Relativity and made pioneering contributions to quantum mechanics. Winner of the 1921 Nobel Prize in Physics.',
    questions: [
      "Can you explain the Theory of Relativity simply?",
      "What is the physical meaning of E = mc²?",
      "What are your thoughts on quantum physics?",
      "What is your advice for aspiring scientists?"
    ]
  },
  kalam: {
    name: 'APJ Abdul Kalam',
    title: 'Missile Man of India',
    image: kalamImg,
    bio: 'Aerospace scientist who served as the 11th President of India. He dedicated his life to advancing scientific research and defense technology, inspiring millions of youths.',
    questions: [
      "What is your primary advice to the youth?",
      "Tell me about your work on India's space program.",
      "How should we handle failures in our lives?",
      "What is your vision for a developed nation?"
    ]
  },
  tesla: {
    name: 'Nikola Tesla',
    title: 'Electrical Pioneer',
    image: teslaImg,
    bio: 'Futuristic inventor and mechanical/electrical engineer best known for designing the Alternating Current (AC) electricity supply system that powers our modern world.',
    questions: [
      "Why is Alternating Current better than DC?",
      "Tell me about your Wardenclyffe Tower project.",
      "What was your rivalry with Thomas Edison like?",
      "How did you foresee wireless energy transfer?"
    ]
  },
  ambedkar: {
    name: 'Dr. B. R. Ambedkar',
    title: 'Constitutional Architect',
    image: ambedkarImg,
    bio: 'Distinguished jurist, economist, reformer, and political leader. He was the main architect of the Indian Constitution, and spent his life fighting for social justice and equality.',
    questions: [
      "What was the hardest part of drafting the Constitution?",
      "How do we resolve social inequalities in society?",
      "Why is education the ultimate tool for empowerment?",
      "What does true democracy mean to you?"
    ]
  }
};

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

function ChatBox({ selectedFigure }) {
  // Maintain separate conversation history for each character
  const [chatHistories, setChatHistories] = useState({
    einstein: [],
    kalam: [],
    tesla: [],
    ambedkar: []
  });

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const persona = personasData[selectedFigure] || personasData.einstein;
  const messages = chatHistories[selectedFigure] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Auto scroll when messages length changes or when loading state triggers
  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMessage = {
      sender: "user",
      text: text,
      timestamp: getCurrentTime()
    };

    // Update history for current figure
    setChatHistories(prev => ({
      ...prev,
      [selectedFigure]: [...prev[selectedFigure], userMessage]
    }));

    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/chat`,
        {
          figure: selectedFigure,
          message: text
        }
      );

      const botMessage = {
        sender: "bot",
        text: response.data.reply,
        timestamp: getCurrentTime()
      };

      setChatHistories(prev => ({
        ...prev,
        [selectedFigure]: [...prev[selectedFigure], botMessage]
      }));

    } catch (error) {
      console.error(error);
      const errorMessage = {
        sender: "bot",
        text: "Apologies, I'm having trouble connecting to my memories. Please try asking again.",
        timestamp: getCurrentTime()
      };
      
      setChatHistories(prev => ({
        ...prev,
        [selectedFigure]: [...prev[selectedFigure], errorMessage]
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={styles.chatWrapper}>
      {/* AI Persona Header */}
      <div className={`${styles.personaHeader} glass-card`}>
        <div className={styles.headerImageWrapper}>
          <img 
            src={persona.image} 
            alt={persona.name} 
            className={styles.headerImage}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(persona.name)}&background=7c3aed&color=fff&size=150`;
            }}
          />
          <div className={styles.headerOnlineBadge} />
        </div>
        <div className={styles.headerInfo}>
          <div className={styles.headerMeta}>
            <h3 className={styles.headerName}>{persona.name}</h3>
            <span className={styles.headerTitle}>{persona.title}</span>
          </div>
          <p className={styles.headerBio}>{persona.bio}</p>
        </div>
      </div>

      {/* Main Chat Panel */}
      <div className={`${styles.chatContainer} glass-card`}>
        <div className={styles.messagesContainer} ref={messagesContainerRef}>
          {/* Empty Conversation State */}
          {messages.length === 0 && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <MessageCircle size={28} />
              </div>
              <h4 className={styles.emptyTitle}>Speak with {persona.name}</h4>
              <p className={styles.emptyDesc}>
                What would you like to discuss with the {persona.title}? Click one of the suggested prompts below to start.
              </p>
              
              <div className={styles.emptyQuestionsGrid}>
                {persona.questions.map((question, index) => (
                  <button
                    key={index}
                    className={styles.emptyQuestionCard}
                    onClick={() => handleSendMessage(question)}
                  >
                    <span>{question}</span>
                    <ArrowRight size={16} className={styles.emptyQuestionIcon} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render Active Chat Messages */}
          {messages.map((msg, index) => (
            <Message
              key={index}
              sender={msg.sender}
              text={msg.text}
              timestamp={msg.timestamp}
              avatar={persona.image}
              figureName={persona.name}
            />
          ))}

          {/* Typing/Thinking Loader */}
          {loading && (
            <div className={styles.typingIndicator}>
              <span className={styles.typingLabel}>{persona.name.split(' ')[1] || persona.name} is thinking</span>
              <div className={styles.dotContainer}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Controls Bar */}
        <div className={styles.inputSection}>
          <div className={styles.inputContainer}>
            <input
              type="text"
              className={styles.inputBar}
              placeholder={`Ask ${persona.name.split(' ').slice(-1)[0]} anything...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={loading}
            />
            <button
              className={styles.sendBtn}
              onClick={() => handleSendMessage()}
              disabled={loading || !input.trim()}
              aria-label="Send Message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatBox;