'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = ({ personalData }) => {
  return (
    <section id="about" className="py-20 px-6 bg-dark">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-gray-400 mb-6 text-lg leading-relaxed">
              {personalData.aboutme}
            </p>

            {/* Experience */}
            <div className="space-y-6">
              {personalData.experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  className="border-l-4 border-primary pl-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <h3 className="text-xl font-bold text-light">{exp.position}</h3>
                  <p className="text-primary">{exp.company}</p>
                  <p className="text-gray-500 text-sm">{exp.duration}</p>
                  <ul className="mt-3 space-y-2">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-gray-400 text-sm flex gap-2">
                        <span className="text-primary">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Stats & Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-gray-400 text-sm">DSA Problems Solved</p>
              </div>
              <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
                <p className="text-3xl font-bold text-primary">3</p>
                <p className="text-gray-400 text-sm">Major Projects</p>
              </div>
              <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
                <p className="text-3xl font-bold text-primary">Top 1.8%</p>
                <p className="text-gray-400 text-sm">JEE Main 2022</p>
              </div>
              <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
                <p className="text-3xl font-bold text-primary">NIT-K</p>
                <p className="text-gray-400 text-sm">B.Tech ECE</p>
              </div>
            </div>

            {/* Education */}
            <div className="bg-dark border border-primary/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-primary mb-4">Education</h3>
              {personalData.education.map((edu, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="font-semibold text-light">{edu.degree}</p>
                  <p className="text-gray-400">{edu.school}</p>
                  <p className="text-sm text-primary">{edu.year}</p>
                  <p className="text-sm text-gray-300">CGPA: {edu.gpa}</p>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="bg-dark border border-primary/30 rounded-lg p-6">
              <h3 className="text-lg font-bold text-primary mb-4">Achievements</h3>
              <ul className="space-y-3">
                {personalData.achievements.map((achievement, idx) => (
                  <li key={idx} className="text-gray-400 text-sm flex gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
