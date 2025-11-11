import { motion } from 'framer-motion';
import { Target, Users, BookOpen, Award, Shield, Heart, Lightbulb, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="about-hero-icon">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="about-hero-title">
              About <span>FEDF-PSI 9</span>
            </h1>
            <p className="about-hero-description">
              Promoting awareness and understanding of the Indian heritage through
              innovative educational platforms and vibrant community engagement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="mission-cards">
        <div className="container">
          <div className="mission-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="mission-card"
            >
              <div className="text-center">
                <div className="mission-icon mission-icon-saffron">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="mission-title">Our Mission</h3>
                <p className="mission-description">
                  To educate citizens about their Cultural roots and Tradition,
                  fostering a deeper understanding of Indian Heritage and responsibility.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="mission-card"
            >
              <div className="text-center">
                <div className="mission-icon mission-icon-green">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="mission-title">Community Focus</h3>
                <p className="mission-description">
                  Building a vibrant community of informed citizens who actively participate
                  in meaningful discussions about constitutional matters and democratic values.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -10 }}
              className="mission-card"
            >
              <div className="text-center">
                <div className="mission-icon mission-icon-blue">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3 className="mission-title">Educational Approach</h3>
                <p className="mission-description">
                  Using interactive tools, engaging quizzes, and multimedia content to make
                  constitutional learning accessible, enjoyable, and impactful for everyone.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="why-matters-section">
        <div className="why-matters-content container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="why-matters-title">
              Why Constitutional Awareness <span>Matters</span>
            </h2>
            <p className="why-matters-subtitle">
              Understanding the culture isn't just academic—it's the foundation of our Ancestral roots and civic participation.
            </p>
          </motion.div>

          <div className="why-matters-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="why-matters-card">
                <div className="why-matters-item">
                  <div className="why-matters-icon why-matters-icon-saffron">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="why-matters-text">
                    <h3>Democratic Foundation</h3>
                    <p>
                      
                    </p>
                  </div>
                </div>
              </div>

              <div className="why-matters-card">
                <div className="why-matters-item">
                  <div className="why-matters-icon why-matters-icon-green">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="why-matters-text">
                    <h3>Citizen Empowerment</h3>
                    <p>
                    
                The Constitution is a cornerstone of India’s rich heritage, embodying the timeless values, cultural diversity,
                 and collective wisdom that have guided our civilization through the ages.
                     </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="why-matters-card">
                <div className="why-matters-item">
                  <div className="why-matters-icon why-matters-icon-blue">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div className="why-matters-text">
                    <h3>Social Harmony</h3>
                    <p>
                     Constitutional awareness celebrates India’s heritage of unity in diversity, nurturing respect for varied traditions, viewpoints, and 
                     the shared values that bind our pluralistic society.
                    </p>
                  </div>
                </div>
              </div>

              <div className="why-matters-card">
                <div className="why-matters-item">
                  <div className="why-matters-icon why-matters-icon-purple">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div className="why-matters-text">
                    <h3>Future Generations</h3>
                    <p>
                      Educating youth about constitutional values ensures the continuity
                      of democratic traditions and prepares them for active citizenship.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-content">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="cta-title">
              Join Our Mission
            </h2>
            <p className="cta-description">
              Be part of the movement to preserve and celebrate India’s rich heritage through constitutional awareness.
Together, we can uphold the timeless values that unite our nation and inspire every citizen.
            </p>
            <div className="cta-buttons">
              <button className="cta-btn cta-btn-primary">
                Start Learning Today
              </button>
              <button className="cta-btn cta-btn-secondary">
                Join Our Community
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;