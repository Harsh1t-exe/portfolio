'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const ProjectCard = ({ project, index }) => {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.1 },
    },
  };

  return (
    <motion.div
      className="bg-dark border border-primary/30 rounded-lg overflow-hidden hover:border-primary transition-all duration-300 group"
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Project Header */}
      <div className="p-6 border-b border-primary/20">
        <h3 className="text-xl font-bold text-light mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{project.description}</p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs bg-primary/20 text-primary rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="px-6 py-4 bg-dark/50 border-y border-primary/20">
        <h4 className="text-sm font-semibold text-primary mb-3">📌 Key Features:</h4>
        <ul className="text-sm text-gray-300 space-y-2">
          {project.features.slice(0, 4).map((feature, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Links */}
      <div className="p-6 flex gap-4">
        <Link
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors text-center text-sm font-medium"
        >
          GitHub
        </Link>
        <Link
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 bg-secondary/20 text-secondary rounded-lg hover:bg-secondary/30 transition-colors text-center text-sm font-medium"
        >
          Demo
        </Link>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
