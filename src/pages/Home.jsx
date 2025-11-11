import { motion } from 'framer-motion';
import { BookOpen, Shield, Users, ChevronRight } from 'lucide-react';
import { Sparkles } from 'lucide-react';

const Home = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <div className="hero-icon">
                <Sparkles className="w-16 h-16" />
              </div>
              <h1 className="hero-title">
                FEDF-PSI 5
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-subtitle"
            >
              Promote Awareness of the Indian Heritage
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-description"
            >
              Discover the foundation of India's Heritage through interactive learning,
              engaging quizzes, and vibrant community discussions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10"
            >
              <button className="hero-cta">
                Start Learning
                <ChevronRight className="inline w-5 h-5 ml-2" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" className="w-full h-12 md:h-20">
            <path fill="#ffffff" d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Animated Cards Section */}
      <section className="cards-section">
        <div className="cards-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="cards-title">
              Explore Key Aspects
            </h2>
            <p className="cards-subtitle">
              Dive deep into the fundamental elements that shape India's Cultural framework
            </p>
          </motion.div>

          <div className="cards-grid">
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, delay: 0 }}
              className="feature-card"
            >
              <div className="text-center">
                <div className="feature-icon feature-icon-saffron">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h3 className="feature-title">
                  Heritage-Focused
                </h3>
                <p className="feature-description">
                 Discover the essence of Indian heritage reflected in the Constitution’s vision of justice, liberty, equality, and fraternity.
                </p>
               
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
              className="feature-card"
            >
              <div className="text-center">
                <div className="feature-icon feature-icon-green">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="feature-title">
                  Fundamental Rights
                </h3>
                <p className="feature-description">
                 Explore the fundamental rights that uphold India’s age-old ideals of justice, equality, and dignity for every citizen.
                </p>
                
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
              className="feature-card"
            >
              <div className="text-center">
                <div className="feature-icon feature-icon-blue">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="feature-title">
                  Fundamental Duties
                </h3>
                <p className="feature-description">
                 Discover the timeless responsibilities rooted in India’s cultural and constitutional heritage.
                </p>
               
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;