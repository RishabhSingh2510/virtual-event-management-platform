const authController = require("../../../src/controllers/authController");
const authService = require("../../../src/services/authService");

jest.mock("../../../src/services/authService");

describe("Auth Controller", () => {

    let req, res, next;

    beforeEach(() => {
        req = {
            body: {
                name: "John",
                email: "john@test.com",
                password: "pass123",
                role: "attendee"
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        next = jest.fn();

        jest.clearAllMocks();
    });

    describe("register", () => {

        test("Should register user and return 201", async () => {
            const mockUser = { id: "1", email: "john@test.com" };
            authService.register.mockResolvedValue(mockUser);

            await authController.register(req, res, next);

            expect(authService.register).toHaveBeenCalledWith(req.body);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(mockUser);
        });

        test("Should call next if service throws error", async () => {
            const error = new Error("Register error");
            authService.register.mockRejectedValue(error);

            await authController.register(req, res, next);

            await new Promise(resolve => setImmediate(resolve));

            expect(next).toHaveBeenCalledWith(error);
        });

    });

    describe("login", () => {

        test("Should login and return token", async () => {
            req.body = {
                email: "john@test.com",
                password: "pass123"
            };

            authService.login.mockResolvedValue("token123");

            await authController.login(req, res, next);

            expect(authService.login).toHaveBeenCalledWith(
                "john@test.com",
                "pass123"
            );

            expect(res.json).toHaveBeenCalledWith({
                token: "token123"
            });
        });

        test("Should call next if login fails", async () => {
            const error = new Error("Login error");
            authService.login.mockRejectedValue(error);

            await authController.login(req, res, next);

            await new Promise(resolve => setImmediate(resolve));

            expect(next).toHaveBeenCalledWith(error);
        });

    });

});