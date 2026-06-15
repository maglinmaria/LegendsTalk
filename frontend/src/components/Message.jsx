import { motion } from 'framer-motion';
import styles from './ChatBox.module.css';

function Message({ sender, text, avatar, timestamp, figureName }) {
  const isBot = sender === 'bot';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`${styles.message} ${isBot ? styles.bot : styles.user}`}
    >
      {/* Bot Avatar (Shown on Left) */}
      {isBot && (
        <div className={styles.avatarContainer}>
          <img
            src={avatar}
            alt={figureName || "AI Legend"}
            className={styles.avatarImage}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(figureName || "L")}&background=7c3aed&color=fff&size=80`;
            }}
          />
        </div>
      )}

      {/* Message Bubble Container */}
      <div className={styles.bubbleWrapper}>
        <div className={styles.messageContent}>
          <p className={styles.messageText}>{text}</p>
        </div>
        
        {/* Timestamp */}
        {timestamp && (
          <span className={styles.timestamp}>
            {timestamp}
          </span>
        )}
      </div>

      {/* User Avatar (Shown on Right) */}
      {!isBot && (
        <div className={`${styles.avatarContainer} ${styles.userAvatar}`}>
          <span>U</span>
        </div>
      )}
    </motion.div>
  );
}

export default Message;