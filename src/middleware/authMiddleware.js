const { verifyToken } = require("../utils/jwt");
const AppError = require("../utils/AppError");

exports.authenticate = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return next(new AppError("No token provided", 401));
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (err) {
        return next(new AppError("Invalid or expired token", 401));
    }
};

exports.authorizeOrganizer = (req, res, next) => {
    if (req.user.role !== "organizer") {
        return next(new AppError("Only organizers allowed", 403));
    }

    next();
};