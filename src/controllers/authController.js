const authService = require("../services/authService");
const catchAsync = require("../utils/catchAsync");


exports.register = catchAsync(async (req,res, next) => {
    const user = await authService.register(req.body);
    res.status(201).json(user);
});

exports.login = catchAsync(async (req,res,next) => {
    const token = await authService.login(
        req.body.email,
        req.body.password
    );
    res.json({ token });
});