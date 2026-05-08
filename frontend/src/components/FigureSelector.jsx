import { useState } from 'react';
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
    description: 'Genius who revolutionized our understanding of space, time, and gravity',
    image: einsteinImg
  },
  {
    id: 'kalam',
    name: 'APJ Abdul Kalam',
    title: 'Missile Man of India',
    description: 'Aerospace scientist who served as the 11th President of India',
    image: kalamImg
  },
  {
    id: 'tesla',
    name: 'Nikola Tesla',
    title: 'Electrical Pioneer',
    description: 'Inventor and engineer who pioneered alternating current electricity',
    image: teslaImg
  },
  {
    id: 'ambedkar',
    name: 'B. R. Ambedkar',
    title: 'Constitutional Architect',
    description: 'Principal architect of the Constitution of India and social reformer',
    image: ambedkarImg
  }
];

function FigureSelector({ selectedFigure, setSelectedFigure }) {
  const [hasSelected, setHasSelected] = useState(false);

  const handleCardClick = (figureId) => {
    setSelectedFigure(figureId);
    setHasSelected(true);
  };

  return (
    <div className={styles.figureSelector}>
      {!hasSelected && (
        <div className={`${styles.welcomeMessage} fade-in`}>
          Choose a historical legend and start a conversation.
        </div>
      )}
      
      <h2 className={`${styles.title} fade-in`}>Select Your Historical Guide</h2>
      <p className={`${styles.subtitle} fade-in`}>
        Connect with the greatest minds in history
      </p>
      
      <div className={styles.cardsContainer}>
        {historicalFigures.map((figure, index) => (
          <div
            key={figure.id}
            className={`${styles.card} ${selectedFigure === figure.id ? styles.selected : ''} glow-hover fade-in`}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => handleCardClick(figure.id)}
          >
            <div className={styles.imageContainer}>
              <img 
                src={figure.image} 
                alt={figure.name}
                className={styles.image}
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(figure.name)}&background=6366f1&color=fff&size=150`;
                }}
              />
            </div>
            <h3 className={styles.name}>{figure.name}</h3>
            <p className={styles.title}>{figure.title}</p>
            <p className={styles.description}>{figure.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FigureSelector;