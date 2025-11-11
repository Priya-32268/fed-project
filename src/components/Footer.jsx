import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content container py-16">
        <div className="footer-nav">
          {/* Brand Section */}
          <div>
            <div className="footer-brand">
              <div className="footer-logo">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="footer-title">
                FEDF-PSI 9
              </h3>
            </div>
            <p className="footer-description">
              Promoting awareness of the Indian Constitution through innovative education and community engagement.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="footer-social-link">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="footer-social-link">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="footer-social-link">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-section-title">Quick Links</h4>
            <ul className="footer-links">
              <li className="footer-link">
                <a href="/">Home</a>
              </li>
              <li className="footer-link">
                <a href="/about">About</a>
              </li>
              <li className="footer-link">
                <a href="/learn">Learn</a>
              </li>
              <li className="footer-link">
                <a href="/quiz">Quiz</a>
              </li>
              <li className="footer-link">
                <a href="/discussion">Discussion</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="footer-section-title">Resources</h4>
            <ul className="footer-links">
              <li className="footer-link">
                <a href="#">Constitution PDF</a>
              </li>
              <li className="footer-link">
                <a href="#">Study Materials</a>
              </li>
              <li className="footer-link">
                <a href="#">Video Lectures</a>
              </li>
              <li className="footer-link">
                <a href="#">Practice Tests</a>
              </li>
              <li className="footer-link">
                <a href="#">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="footer-section-title">Stay Connected</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <Mail className="footer-contact-icon" />
                <span>info@fedf-psi9.edu</span>
              </div>
              <div className="footer-contact-item">
                <Phone className="footer-contact-icon" />
                <span>+91 1800-XXX-XXXX</span>
              </div>
              <div className="footer-contact-item">
                <MapPin className="footer-contact-icon" />
                <span>New Delhi, India</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="footer-newsletter">
              <h5 className="footer-newsletter-title">Newsletter</h5>
              <div className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Your email"
                  className="footer-newsletter-input"
                />
                <button className="footer-newsletter-btn">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-bottom-text">
              <Heart className="footer-bottom-heart" />
              Made with love for democracy and education
            </div>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">Privacy Policy</a>
              <a href="#" className="footer-bottom-link">Terms of Service</a>
              <a href="#" className="footer-bottom-link">Accessibility</a>
            </div>
          </div>
          <div className="footer-copyright">
            <p>&copy; 2024 FEDF-PSI 9. All rights reserved. Empowering citizens through constitutional knowledge.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;