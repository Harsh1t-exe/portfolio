'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';

const GitHubProjects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        // Fetch repositories sorted by update time (recent first)
        const response = await fetch(
          'https://api.github.com/users/Harsh1t-exe/repos?sort=updated&order=desc&per_page=100'
        );
        const data = await response.json();
        
        // Featured projects to exclude from auto-fetch
        const featuredProjects = ['docs', 'whiteboardsharing', 'movie-booking-app'];
        
        // Filter out forks, empty repos, and featured projects
        const filtered = data
          .filter(repo => !repo.fork && repo.description && !featuredProjects.includes(repo.name.toLowerCase()))
          .slice(0, 6);

        // Fetch detailed info including README for each repo
        const reposWithDetails = await Promise.all(
          filtered.map(async (repo) => {
            let readmeContent = '';
            let features = [];
            
            try {
              // Try to fetch README
              const readmeResponse = await fetch(
                `https://raw.githubusercontent.com/Harsh1t-exe/${repo.name}/main/README.md`
              ).catch(() =>
                fetch(
                  `https://raw.githubusercontent.com/Harsh1t-exe/${repo.name}/master/README.md`
                )
              );

              if (readmeResponse.ok) {
                readmeContent = await readmeResponse.text();
                
                // Parse features from README - multiple strategies
                let featuresMatch = readmeContent.match(
                  /##\s*(?:Features|Key Features|Features List)\s*\n([\s\S]*?)(?=##|$)/i
                );
                
                if (featuresMatch) {
                  features = featuresMatch[1]
                    .split('\n')
                    .filter(line => line.trim().match(/^[-*✓•]/))
                    .slice(0, 4)
                    .map(line => line.replace(/^[-*✓•]\s*\*?\*?(\[?[\s\S]*?\]?)?\s*(.*?)\*?\*?\s*$/, '$2').trim())
                    .filter(f => f.length > 0);
                }
                
                // If no features found, try other sections
                if (features.length === 0) {
                  const capabilitiesMatch = readmeContent.match(
                    /##\s*(?:Capabilities|Functionality|What.*?Can.*?Do)\s*\n([\s\S]*?)(?=##|$)/i
                  );
                  if (capabilitiesMatch) {
                    features = capabilitiesMatch[1]
                      .split('\n')
                      .filter(line => line.trim().match(/^[-*✓•]/))
                      .slice(0, 4)
                      .map(line => line.replace(/^[-*✓•]\s*\*?\*?(.*?)\*?\*?\s*$/, '$1').trim())
                      .filter(f => f.length > 0);
                  }
                }
                
                // Fallback: extract first notable bullet points
                if (features.length === 0) {
                  features = readmeContent
                    .split('\n')
                    .filter(line => line.trim().match(/^[-*✓•]/))
                    .slice(0, 4)
                    .map(line => line.replace(/^[-*✓•]\s*\*?\*?(.*?)\*?\*?\s*$/, '$1').trim())
                    .filter(f => f.length > 0 && f.length < 150);
                }

                // Extract demo link
                const demoMatch = readmeContent.match(
                  /(?:demo|live|preview|deployed|hosted)\s*[:\-]?\s*(https?:\/\/[^\s\)]+)/i
                );
                if (demoMatch) {
                  repo.demo = demoMatch[1];
                }
              }
            } catch (err) {
              console.log(`Could not fetch README for ${repo.name}`);
            }

            return {
              id: repo.id,
              title: repo.name.replace(/-/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2'),
              description: repo.description || 'A GitHub project',
              content: repo.description,
              tags: repo.topics && repo.topics.length > 0 
                ? repo.topics 
                : [repo.language || 'JavaScript'],
              github: repo.html_url,
              demo: repo.demo || repo.homepage || repo.html_url,
              image: null,
              features: features.length > 0 
                ? features 
                : [
                    repo.language ? `Built with ${repo.language}` : 'Open source',
                    `⭐ ${repo.stargazers_count} Stars`,
                    repo.forks_count > 0 ? `Forked ${repo.forks_count} times` : 'Community project',
                  ],
              url: repo.html_url,
              updated: new Date(repo.updated_at).toLocaleDateString(),
            };
          })
        );

        setRepos(reposWithDetails);
      } catch (error) {
        console.error('Error fetching GitHub repos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-6 bg-dark">
        <div className="max-w-6xl mx-auto text-center">
          <motion.p 
            className="text-gray-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading projects from GitHub...
          </motion.p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 bg-dark">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">
            More <span className="text-primary">GitHub Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore my latest repositories and open-source contributions
          </p>
        </motion.div>

        {repos.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>

            <motion.div
              className="text-center mt-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <a
                href="https://github.com/Harsh1t-exe?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-primary/20 text-primary border border-primary rounded-lg hover:bg-primary/30 transition-all font-bold"
              >
                View All Projects on GitHub →
              </a>
            </motion.div>
          </>
        ) : (
          <div className="text-center text-gray-400">
            <p>Unable to load projects. <a href="https://github.com/Harsh1t-exe" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Check GitHub directly</a></p>
          </div>
        )}
      </div>
    </section>
  );
};

export default GitHubProjects;
