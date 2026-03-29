const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const { readJSON, writeJSON } = require("../utils/fileHandler");
const { generateToken } = require("../utils/jwt");
const AppError = require("../utils/AppError");


exports.register = async(data) => {
    const users = await readJSON("users.json");

    const existingUser = users.find( u => u.email === data.email);
    if(existingUser){
        throw new AppError("User already exists",400);
    }

    const hashedPassword = await bcrypt.hash(data.password,10);

    const user = new User(
        data.name,
        data.email,
        hashedPassword,
        data.role
    );

    users.push(user);
    await writeJSON("users.json",users);

    return user;
};

exports.login = async (email,password) => {
    const users = await readJSON("users.json");

    const user = users.find(u => u.email === email);
    if (!user) throw new AppError("User not found", 404);

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new AppError("Invalid password", 401);

    const token = generateToken(user);
    return token;
};