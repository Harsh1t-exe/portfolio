'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AnimatedText = ({ text, className = "" }) => {
  return (
    <motion.h1
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {text}
    </motion.h1>
  );
};

export default AnimatedText;
