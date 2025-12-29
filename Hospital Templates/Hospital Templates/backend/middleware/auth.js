const jwt = require('jsonwebtoken');

// Verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
};

// Require admin role
const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

// Require staff or admin role
const requireStaff = (req, res, next) => {
    if (!['admin', 'staff', 'doctor', 'nurse'].includes(req.user.role)) {
        return res.status(403).json({ error: 'Staff access required' });
    }
    next();
};

// Require doctor role
const requireDoctor = (req, res, next) => {
    if (!['admin', 'doctor'].includes(req.user.role)) {
        return res.status(403).json({ error: 'Doctor access required' });
    }
    next();
};

module.exports = { authenticateToken, requireAdmin, requireStaff, requireDoctor };
