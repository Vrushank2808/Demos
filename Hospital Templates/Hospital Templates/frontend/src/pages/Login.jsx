import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Stethoscope, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../App';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate login - In production, call actual API
        setTimeout(() => {
            if (formData.email && formData.password) {
                const userData = {
                    id: '1',
                    name: 'John Doe',
                    email: formData.email,
                    phone: '+1 234 567 890',
                    dateOfBirth: '1990-05-15',
                    gender: 'male',
                    address: '123 Main Street, New York, NY 10001',
                    bloodGroup: 'O+',
                    emergencyContact: '+1 234 567 891'
                };
                localStorage.setItem('patient_token', 'demo_token_12345');
                login(userData);
                navigate('/');
            } else {
                setError('Please enter valid credentials');
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header">
                    <div className="logo">
                        <div className="logo-icon">
                            <Stethoscope size={28} />
                        </div>
                        <span>MediCare</span>
                    </div>
                    <h1>Welcome Back</h1>
                    <p>Sign in to access your patient portal</p>
                </div>

                {error && (
                    <div className="auth-error">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Email Address</label>
                        <div className="input-wrapper">
                            <Mail size={18} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <Lock size={18} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input type="checkbox" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="forgot-link">Forgot password?</a>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Don't have an account? <Link to="/register">Register here</Link></p>
                </div>

                <div className="auth-demo">
                    <p>Demo credentials: any email & password</p>
                </div>
            </div>

            <div className="auth-banner">
                <div className="banner-content">
                    <h2>Your Health, Our Priority</h2>
                    <p>Access your medical records, book appointments, and manage your healthcare journey all in one place.</p>
                    <ul>
                        <li>✓ View and manage appointments</li>
                        <li>✓ Access medical records securely</li>
                        <li>✓ Book appointments online</li>
                        <li>✓ Track your health history</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Login;
