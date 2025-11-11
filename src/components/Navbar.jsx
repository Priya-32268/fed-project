import { Link } from 'react-router-dom';
import { Menu, X, BookOpen } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="navbar-brand">
            <div className="navbar-logo">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="navbar-title">
              FEDF-PSI 9
            </span>
          </Link>

          <div className="navbar-nav">
            <Link to="/" className="navbar-link navbar-link-home">
              Home
            </Link>
            <Link to="/about" className="navbar-link navbar-link-about">
              About
            </Link>
            <Link to="/learn" className="navbar-link navbar-link-learn">
              Learn
            </Link>
            <Link to="/quiz" className="navbar-link navbar-link-quiz">
              Quiz
            </Link>
            <Link to="/discussion" className="navbar-link navbar-link-discussion">
              Discussion
            </Link>
            <Link to="/admin" className="navbar-link navbar-link-admin">
              Admin
            </Link>
          </div>

          <div className="navbar-actions">
            <Link to="/login" className="navbar-btn navbar-btn-primary">
              Login
            </Link>
            <Link to="/signup" className="navbar-btn navbar-btn-secondary">
              Signup
            </Link>
          </div>

          <button
            className="navbar-mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="navbar-mobile-menu open"
          >
            <div className="navbar-mobile-nav">
              <Link to="/" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link to="/about" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Link to="/learn" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
                Learn
              </Link>
              <Link to="/quiz" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
                Quiz
              </Link>
              <Link to="/discussion" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
                Discussion
              </Link>
              <Link to="/admin" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
                Admin
              </Link>
              <div className="navbar-mobile-actions">
                <Link to="/login" className="navbar-mobile-btn navbar-mobile-btn-primary" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
                <Link to="/signup" className="navbar-mobile-btn navbar-mobile-btn-secondary" onClick={() => setIsOpen(false)}>
                  Signup
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;