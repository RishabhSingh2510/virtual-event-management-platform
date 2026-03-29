const AppError = require("../utils/AppError");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

exports.validateRegister = (req, res, next) => {
    let { name, email, password, role } = req.body;

    // Trim inputs
    name = name?.trim();
    email = email?.trim();
    role = role?.trim();

    if (!name || !email || !password || !role) {
        return next(new AppError("All fields are required", 400));
    }

    if (name.length < 3) {
        return next(new AppError("Name must be at least 3 characters", 400));
    }

    if (!emailRegex.test(email)) {
        return next(new AppError("Invalid email format", 400));
    }

    if (!passwordRegex.test(password)) {
        return next(
            new AppError(
                "Password must be at least 6 characters and contain letters and numbers",
                400
            )
        );
    }

    if (!["organizer", "attendee"].includes(role)) {
        return next(
            new AppError("Role must be either organizer or attendee", 400)
        );
    }

    next();
};

exports.validateEvent = (req, res, next) => {
    let { title, date, time, description } = req.body;

    title = title?.trim();
    description = description?.trim();

    if (!title || !date || !time || !description) {
        return next(new AppError("All event fields are required", 400));
    }

    if (title.length < 3) {
        return next(new AppError("Title must be at least 3 characters", 400));
    }

    if (!dateRegex.test(date)) {
        return next(new AppError("Date must be in YYYY-MM-DD format", 400));
    }

    if (!timeRegex.test(time)) {
        return next(new AppError("Time must be in HH:MM format", 400));
    }

    if (description.length < 10) {
        return next(
            new AppError("Description must be at least 10 characters", 400)
        );
    }

    next();
};