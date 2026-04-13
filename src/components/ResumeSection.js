'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 px-6 bg-dark">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">
            My <span className="text-primary">Resume</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Download my complete resume to see my full professional background, experience, and qualifications.
          </p>
        </motion.div>

        <motion.div
          className="bg-dark border border-primary/30 rounded-lg p-12 text-center hover:border-primary/60 transition-colors"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-8">
            <p className="text-5xl mb-4">📄</p>
            <h3 className="text-2xl font-bold text-light mb-2">Harshit Kumar - Resume</h3>
            <p className="text-gray-400 mb-6">Full Stack Developer | NIT Kurukshetra</p>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="/Harshit-Resume.pdf"
              download="Harshit-Kumar-Resume.pdf"
              className="px-8 py-3 bg-primary text-dark font-bold rounded-lg hover:bg-primary/80 transition-all flex items-center gap-2"
            >
              📥 Download PDF
            </a>
            <a
              href="/Harshit-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/10 transition-all flex items-center gap-2"
            >
              👁️ View PDF
            </a>
          </div>

          {/* Resume Preview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-dark/50 rounded-lg p-6 border border-primary/20">
              <p className="text-3xl mb-2">🎓</p>
              <p className="font-semibold text-light mb-2">Education</p>
              <p className="text-gray-400 text-sm">B.Tech ECE from NIT Kurukshetra</p>
              <p className="text-primary text-sm font-bold mt-2">CGPA: 8.48</p>
            </div>
            <div className="bg-dark/50 rounded-lg p-6 border border-primary/20">
              <p className="text-3xl mb-2">💼</p>
              <p className="font-semibold text-light mb-2">Experience</p>
              <p className="text-gray-400 text-sm">2 Internships - Web & Frontend Development</p>
              <p className="text-primary text-sm font-bold mt-2">Planet Stays & IBM</p>
            </div>
            <div className="bg-dark/50 rounded-lg p-6 border border-primary/20">
              <p className="text-3xl mb-2">🏆</p>
              <p className="font-semibold text-light mb-2">Achievements</p>
              <p className="text-gray-400 text-sm">500+ DSA Problems, Top 1.8% JEE</p>
              <p className="text-primary text-sm font-bold mt-2">Published Paper</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
