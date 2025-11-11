import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Citizen'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const roles = ['Citizen', 'Educator', 'Legal Expert'];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // Placeholder for Firebase Auth
      // const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      // await updateProfile(userCredential.user, { displayName: formData.name });
      //
      // // Create user profile in Firestore
      // await setDoc(doc(db, 'users', userCredential.user.uid), {
      //   name: formData.name,
      //   email: formData.email,
      //   role: formData.role,
      //   createdAt: new Date()
      // });

      console.log('Signup attempt:', formData);
      // Simulate API call
      setTimeout(() => {
        alert('Firebase Authentication and Firestore will handle user registration once configured.');
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Signup error:', error);
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      // Placeholder for Google Auth
      // const provider = new GoogleAuthProvider();
      // const result = await signInWithPopup(auth, provider);
      //
      // // Create user profile in Firestore
      // await setDoc(doc(db, 'users', result.user.uid), {
      //   name: result.user.displayName,
      //   email: result.user.email,
      //   role: 'Citizen',
      //   createdAt: new Date()
      // });

      alert('Google Sign-up will be implemented with Firebase Auth.');
    } catch (error) {
      console.error('Google signup error:', error);
    }
  };

  return (
    <div className="signup-container">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="signup-card"
      >
        <div className="signup-header">
          <h1 className="signup-title">Join FEDF-PSI 9</h1>
          <p className="signup-subtitle">Create your account to start learning</p>
        </div>

        <form onSubmit={handleSignup} className="signup-form">
          <div className="form-group">
            <label className="form-label">
              Full Name
            </label>
            <div className="input-container">
              <User className="input-icon" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Email Address
            </label>
            <div className="input-container">
              <Mail className="input-icon" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Role
            </label>
            <div className="input-container">
              <Shield className="input-icon" />
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="form-input role-select"
              >
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Password
            </label>
            <div className="input-container">
              <Lock className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input password-input"
                placeholder="Create a password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="toggle-password"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Confirm Password
            </label>
            <div className="input-container">
              <Lock className="input-icon" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="form-input password-input"
                placeholder="Confirm your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="toggle-password"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="signup-button"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="divider">
          <div className="divider-text">
            <span>Or continue with</span>
          </div>

          <button
            onClick={handleGoogleSignup}
            className="google-button"
          >
            <svg className="google-icon" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign up with Google
          </button>
        </div>

        <div className="login-link">
          <p>
            Already have an account?{' '}
            <Link to="/login">
              Sign in
            </Link>
          </p>
        </div>

        <div className="info-box">
          <p className="info-text">
            Firebase Authentication and Firestore will manage user profiles and roles.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;