const authService = require("../../../src/services/authService");
const AppError = require("../../../src/utils/AppError");

const fileHandler = require("../../../src/utils/fileHandler");
const bcrypt = require("bcrypt");
const jwtUtils = require("../../../src/utils/jwt");
const User = require("../../../src/models/userModel");

jest.mock("../../../src/utils/fileHandler");
jest.mock("bcrypt");
jest.mock("../../../src/utils/jwt");
jest.mock("../../../src/models/userModel");

describe("Auth Service", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("register", () => {

        test("Should register new user", async () => {
            fileHandler.readJSON.mockResolvedValue([]);

            bcrypt.hash.mockResolvedValue("hashedpassword");

            const newUser = { id: "1", email: "test@test.com" };
            User.mockImplementation(() => newUser);

            const result = await authService.register({
                name: "Test",
                email: "test@test.com",
                password: "pass123",
                role: "attendee"
            });

            expect(result).toEqual(newUser);
            expect(fileHandler.writeJSON).toHaveBeenCalled();
        });

        test("Should throw error if user already exists", async () => {
            fileHandler.readJSON.mockResolvedValue([
                { email: "test@test.com" }
            ]);

            await expect(
                authService.register({
                    name: "Test",
                    email: "test@test.com",
                    password: "pass123",
                    role: "attendee"
                })
            ).rejects.toThrow(AppError);
        });

    });

    describe("login", () => {

        test("Should throw error if user not found", async () => {
            fileHandler.readJSON.mockResolvedValue([]);

            await expect(
                authService.login("nouser@test.com", "pass123")
            ).rejects.toThrow("User not found");
        });

        test("Should throw error if password invalid", async () => {
            fileHandler.readJSON.mockResolvedValue([
                { email: "test@test.com", password: "hashedpassword" }
            ]);

            bcrypt.compare.mockResolvedValue(false);

            await expect(
                authService.login("test@test.com", "wrongpass")
            ).rejects.toThrow("Invalid password");
        });

        test("Should login successfully and return token", async () => {
            fileHandler.readJSON.mockResolvedValue([
                { id: "1", email: "test@test.com", password: "hashedpassword" }
            ]);

            bcrypt.compare.mockResolvedValue(true);
            jwtUtils.generateToken.mockReturnValue("token123");

            const token = await authService.login("test@test.com", "pass123");

            expect(token).toBe("token123");
            expect(jwtUtils.generateToken).toHaveBeenCalled();
        });

    });

});