import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search, Activity } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <div className="error-icon">
                    <Activity size={64} />
                </div>
                <h1 className="error-code">404</h1>
                <h2 className="error-title">Page Not Found</h2>
                <p className="error-message">
                    Sorry, the page you're looking for doesn't exist or has been moved.
                    Please check the URL or navigate back to the dashboard.
                </p>
                <div className="error-actions">
                    <Link to="/" className="btn btn-primary">
                        <Home size={18} />
                        Go to Dashboard
                    </Link>
                    <button onClick={() => window.history.back()} className="btn btn-outline">
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
                <div className="quick-links">
                    <p>Quick Links:</p>
                    <div className="links-list">
                        <Link to="/appointments">Appointments</Link>
                        <Link to="/patients">Patients</Link>
                        <Link to="/doctors">Doctors</Link>
                        <Link to="/departments">Departments</Link>
                    </div>
                </div>
            </div>
            <div className="error-decoration">
                <div className="pulse-ring"></div>
                <div className="pulse-ring delay-1"></div>
                <div className="pulse-ring delay-2"></div>
            </div>
        </div>
    );
};

export default NotFound;
