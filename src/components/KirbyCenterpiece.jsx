import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import kirbyImg from '../assets/KirbyOnStar.webp';
import kirbyBlinkImg from '../assets/KirbyOnStarBlink.webp';

const KirbyCenterpiece = () => {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const scheduleNextBlink = () => {
      const delay = 2000 + Math.random() * 4000;
      return setTimeout(() => {
        setBlinking(true);
        setTimeout(() => {
          setBlinking(false);
          scheduleNextBlink();
        }, 120);
      }, delay);
    };

    const timer = scheduleNextBlink();
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative inline-flex flex-col items-center pointer-events-none"
    >
      <img
        src={blinking ? kirbyBlinkImg : kirbyImg}
        alt="Kirby"
        className="w-24 h-24 object-contain"
      />
    </motion.div>
  );
};

export default KirbyCenterpiece;
