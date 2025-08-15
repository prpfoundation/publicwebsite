import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  'With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve. — Quaid-e-Azam Muhammad Ali Jinnah',
  'Silence is the best reply to a fool. — Hazrat Ali',
  'The best among you are those who have the best manners and character. — Prophet Muhammad (PBUH)',
];

const QuoteWidget = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="p-8 md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 text-white flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="text-lg md:text-xl italic text-center max-w-sm"
        >
          {quotes[index]}
        </motion.blockquote>
      </AnimatePresence>
    </div>
  );
};

export default QuoteWidget;
