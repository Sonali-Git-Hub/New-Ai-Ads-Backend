import jwt from 'jsonwebtoken';
import userModel from '../models/User.js';

/**
 * Middleware to verify admin access
 * Only allows ADMIN_EMAIL to access protected routes
 */
export const verifyAdmin = async (req, res, next) => {
  try {
    let userId = req.user?.id || req.user?._id;
    let userRole = req.user?.role;
    let userEmail = req.user?.email;

    // If req.user is not yet populated by upstream middleware, extract and verify token
    if (!userId) {
      let token = null;
      if (req.headers.authorization) {
        token = req.headers.authorization.split(' ')[1];
      } else if (req.cookies?.token) {
        token = req.cookies.token;
      }

      if (!token || token === 'undefined' || token === 'null') {
        return res.status(401).json({ error: 'No token provided' });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      userId = decoded.id || decoded._id;
      userRole = decoded.role;
      userEmail = decoded.email;
      req.user = decoded;
    }

    if (!userId) {
      return res.status(401).json({ error: 'Invalid token payload' });
    }

    const PRIMARY_ADMIN_EMAIL = 'admin@uwo24.com';

    // Verify user role in DB if connected
    const user = await userModel.findById(userId);

    if (user) {
      userRole = user.role;
      userEmail = user.email;
      req.adminUser = user;
    }

    const isAdmin =
      userRole === 'admin' || (userEmail && userEmail.toLowerCase() === PRIMARY_ADMIN_EMAIL);

    if (isAdmin) {
      return next();
    } else {
      console.warn(
        `[ADMIN AUTH DENIED] User ${userEmail || userId} (role: ${userRole}) attempted admin access.`
      );
      return res.status(403).json({ error: 'Access denied. Admin access required.' });
    }
  } catch (error) {
    console.error(`[ADMIN AUTH ERROR] ${error.message}`);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};
