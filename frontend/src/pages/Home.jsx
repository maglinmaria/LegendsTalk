import { useState } from "react";
import Navbar from "../components/Navbar";
import FigureSelector from "../components/FigureSelector";
import ChatBox from "../components/ChatBox";
import styles from './Home.module.css';

function Home() {
  const [selectedFigure, setSelectedFigure] = useState("einstein");

  return (
    <div className={styles.homeContainer}>
      <Navbar />
      
      <div className={styles.content}>
        <FigureSelector
          selectedFigure={selectedFigure}
          setSelectedFigure={setSelectedFigure}
        />
        
        <ChatBox
          selectedFigure={selectedFigure}
        />
      </div>
    </div>
  );
}

export default Home;