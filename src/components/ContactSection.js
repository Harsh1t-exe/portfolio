'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ContactSection = ({ personalData }) => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError(''); // Clear error when user starts typing
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        // Keep success message visible for 8 seconds
        setTimeout(() => setSubmitted(false), 8000);
      } else {
        setError(result.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setError('Connection error. Please check your internet and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-dark/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <motion.form
          className="bg-dark border border-primary/30 rounded-lg p-8 space-y-6"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {error && (
            <motion.div
              className="bg-yellow-500/30 border-2 border-yellow-500 text-yellow-100 p-6 rounded-lg text-center font-bold"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <p className="text-lg">⚠️ {error}</p>
              <p className="text-sm mt-2">Or email directly: <a href="mailto:hk817083@gmail.com" className="underline">hk817083@gmail.com</a></p>
            </motion.div>
          )}
          
          {submitted && (
            <motion.div
              className="bg-green-500/30 border-2 border-green-500 text-green-100 p-6 rounded-lg text-center font-bold text-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <p className="text-2xl mb-2">✓ Message Sent Successfully! 🎉</p>
              <p>Thank you for reaching out! I will get back to you soon at {formData.email}</p>
            </motion.div>
          )}
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-light font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark/50 border border-primary/30 rounded-lg text-light placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-light font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark/50 border border-primary/30 rounded-lg text-light placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-light font-semibold mb-2">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-dark/50 border border-primary/30 rounded-lg text-light placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
              placeholder="What's this about?"
            />
          </div>

          <div>
            <label className="block text-light font-semibold mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-3 bg-dark/50 border border-primary/30 rounded-lg text-light placeholder-gray-500 focus:border-primary focus:outline-none transition-colors resize-none"
              placeholder="Your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-3 bg-primary text-dark font-bold rounded-lg hover:bg-primary/80 transition-all disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
