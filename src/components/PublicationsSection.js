'use client';

import React from 'react';
import { motion } from 'framer-motion';

const PublicationsSection = () => {
  const publications = [
    {
      id: 1,
      title: "Para-QNet: Parallel Quantum Circuits for Scalable Edge AI in Plant Disease Diagnosis",
      authors: "Harshit Kumar, et al.",
      conference: "EEITE 2026 International Conference",
      location: "Greece",
      year: 2026,
      status: "Accepted for Oral Presentation",
      description: "Proposed a parallel quantum circuit approach for efficient plant disease diagnosis in edge AI systems.",
      keywords: ["Quantum Computing", "Edge AI", "Plant Disease Diagnosis", "Parallel Circuits"],
    },
  ];

  return (
    <section id="publications" className="py-12 px-6 bg-dark/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">
            Research & <span className="text-primary">Publications</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My published research and academic contributions in the field of quantum computing and AI
          </p>
        </motion.div>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.id}
              className="bg-dark border-2 border-primary/40 rounded-lg p-8 hover:border-primary/80 transition-all"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Status Badge */}
              <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                <div>
                  <motion.div
                    className="inline-block px-4 py-2 bg-primary/30 text-primary rounded-full text-sm font-bold mb-4"
                    whileHover={{ scale: 1.05 }}
                  >
                    ✓ {pub.status}
                  </motion.div>
                </div>
                <div className="text-right">
                  <p className="text-primary font-bold text-2xl">{pub.year}</p>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-light mb-3">{pub.title}</h3>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">{pub.description}</p>

              {/* Publication Details */}
              <div className="grid md:grid-cols-2 gap-6 mb-6 text-sm">
                <div>
                  <p className="text-gray-500 font-semibold mb-1">Authors</p>
                  <p className="text-light">{pub.authors}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-semibold mb-1">Conference</p>
                  <p className="text-light">{pub.conference}, {pub.location}</p>
                </div>
              </div>

              {/* Keywords */}
              <div className="mb-6">
                <p className="text-gray-500 font-semibold mb-3">Keywords</p>
                <div className="flex flex-wrap gap-2">
                  {pub.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-medium"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="bg-dark/50 border border-primary/20 rounded-lg p-4 mb-6">
                <p className="text-gray-400 text-sm">
                  <span className="text-primary font-semibold">🎯 Research Focus:</span> Combining quantum computing with edge AI for practical plant disease diagnosis applications in agriculture.
                </p>
              </div>

              {/* Call to Action */}
              <motion.div className="flex gap-3">
                <motion.a
                  href="/Para-QNet-Research.pdf"
                  download="Para-QNet-Parallel-Quantum-Circuits-Research.pdf"
                  className="px-6 py-2 bg-primary text-dark font-bold rounded-lg hover:bg-primary/80 transition-all text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📥 Download Paper
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Publication Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
            <p className="text-4xl font-bold text-primary mb-2">1</p>
            <p className="text-gray-400">Published Paper</p>
          </div>
          <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
            <p className="text-4xl font-bold text-primary mb-2">EEITE</p>
            <p className="text-gray-400">International Conference</p>
          </div>
          <div className="bg-dark border border-primary/30 rounded-lg p-6 text-center hover:border-primary/60 transition-colors">
            <p className="text-4xl font-bold text-primary mb-2">2026</p>
            <p className="text-gray-400">Oral Presentation</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PublicationsSection;
