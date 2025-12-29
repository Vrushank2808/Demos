import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search, Phone } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="notfound-page">
            <div className="notfound-content">
                <div className="notfound-code">404</div>
                <h1>Page Not Found</h1>
                <p>
                    Sorry, the page you're looking for doesn't exist or has been moved.
                    Please check the URL or navigate back to our homepage.
                </p>

                <div className="notfound-actions">
                    <Link to="/" className="btn btn-primary">
                        <Home size={18} />
                        Go to Homepage
                    </Link>
                    <button onClick={() => window.history.back()} className="btn btn-outline">
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>

                <div className="notfound-links">
                    <h3>Quick Links</h3>
                    <div className="links-grid">
                        <Link to="/services">Our Services</Link>
                        <Link to="/doctors">Find a Doctor</Link>
                        <Link to="/appointment">Book Appointment</Link>
                        <Link to="/contact">Contact Us</Link>
                    </div>
                </div>

                <div className="notfound-help">
                    <Phone size={20} />
                    <p>Need help? Call us at <a href="tel:+18001234567">+1 800 123 4567</a></p>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
