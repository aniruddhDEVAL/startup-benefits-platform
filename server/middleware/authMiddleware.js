const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // Get token from header
    const tokenHeader = req.header('Authorization');
    let token;

    if (tokenHeader && tokenHeader.startsWith('Bearer ')) {
        token = tokenHeader.split(' ')[1];
    } else {
        token = req.header('x-auth-token');
    }

    // Check if not token
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // Verify token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};
