import { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ArrowRight } from 'lucide-react';
import styles from './FigureSelector.module.css';

// Import historical figure images
import einsteinImg from '../assets/einstein.png';
import kalamImg from '../assets/kalam.png';
import teslaImg from '../assets/tesla.png';
import ambedkarImg from '../assets/ambedkar.png';

const historicalFigures = [
  {
    id: 'einstein',
    name: 'Albert Einstein',
    title: 'Theoretical Physicist',
    description: 'Genius who revolutionized our understanding of space, time, and gravity.',
    image: einsteinImg,
    questions: [
      "Can you explain the Theory of Relativity in simple terms?",
      "What is the physical meaning of E = mc²?",
      "What were your views on quantum mechanics and probability?",
      "How did you feel about your discoveries being used for the atomic bomb?"
    ]
  },
  {
    id: 'kalam',
    name: 'APJ Abdul Kalam',
    title: 'Missile Man of India',
    description: 'Aerospace scientist who served as the 11th President of India.',
    image: kalamImg,
    questions: [
      "What is your primary advice to the youth of today?",
      "Can you share your experience working on India's space program?",
      "What does failure teach us about achieving success?",
      "How can young minds contribute to developing a country?"
    ]
  },
  {
    id: 'tesla',
    name: 'Nikola Tesla',
    title: 'Electrical Pioneer',
    description: 'Inventor and engineer who pioneered alternating current electricity.',
    image: teslaImg,
    questions: [
      "Why did you believe Alternating Current (AC) was superior to Direct Current (DC)?",
      "What was your grand vision for the Wardenclyffe Tower project?",
      "What was your relationship and rivalry with Thomas Edison like?",
      "How did you envision the future of wireless communications?"
    ]
  },
  {
    id: 'ambedkar',
    name: 'Dr. B. R. Ambedkar',
    title: 'Constitutional Architect',
    description: 'Principal architect of the Constitution of India and social reformer.',
    image: ambedkarImg,
    questions: [
      "What was the most challenging part of drafting the Indian Constitution?",
      "How can we systematically eliminate caste discrimination and social inequality?",
      "Why do you believe education is the key tool for social empowerment?",
      "What is your vision for a truly democratic and cooperative nation?"
    ]
  }
];

function FigureSelector({ selectedFigure, setSelectedFigure }) {
  const handleCardClick = (figureId) => {
    setSelectedFigure(figureId);
  };

  const currentFigureData = historicalFigures.find(f => f.id === selectedFigure) || historicalFigures[0];

  // Container variants for staggered animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className={styles.figureSelector}>
      <div className={styles.selectorHeader}>
        <h2 className={styles.title}>Select Your Historical Guide</h2>
        <p className={styles.subtitle}>
          Connect with the greatest minds in history and begin a conversation
        </p>
      </div>
      
      {/* Staggered Figure Cards Grid */}
      <motion.div 
        className={styles.cardsContainer}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {historicalFigures.map((figure) => {
          const isSelected = selectedFigure === figure.id;
          return (
            <motion.div
              key={figure.id}
              className={`${styles.card} ${isSelected ? styles.selected : ''}`}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCardClick(figure.id)}
            >
              <div className={styles.imageWrapper}>
                <div className={styles.imageContainer}>
                  <img 
                    src={figure.image} 
                    alt={figure.name}
                    className={styles.image}
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(figure.name)}&background=7c3aed&color=fff&size=120`;
                    }}
                  />
                </div>
                {/* Active/Online Status indicator */}
                <div className={styles.onlineBadge} />
              </div>
              
              <h3 className={styles.name}>{figure.name}</h3>
              <span className={styles.titleLabel}>{figure.title}</span>
              <p className={styles.description}>{figure.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Suggested Questions Section for the selected figure */}
      <motion.div 
        className={`${styles.questionsSection} glass-card`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <div className={styles.questionsHeader}>
          <HelpCircle size={20} className="gradient-text" />
          <h4 className={styles.questionsTitle}>
            Suggested Questions for {currentFigureData.name}
          </h4>
        </div>
        
        <div className={styles.questionsGrid}>
          {currentFigureData.questions.map((question, idx) => (
            <button
              key={idx}
              className={styles.questionChip}
              onClick={() => setSelectedFigure(selectedFigure)} // Simply trigger parent select (which navigates to chat)
            >
              <span>{question}</span>
              <ArrowRight size={16} className={styles.questionChipArrow} />
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default FigureSelector;