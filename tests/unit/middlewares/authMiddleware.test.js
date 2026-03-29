const { authenticate, authorizeOrganizer } = require("../../../src/middleware/authMiddleware");
const AppError = require("../../../src/utils/AppError");
const jwtUtils = require("../../../src/utils/jwt");

jest.mock("../../../src/utils/jwt");

describe("Auth Middleware - authenticate", () => {

    let req, res, next;

    beforeEach(() => {
        req = {
            headers: {}
        };
        res = {};
        next = jest.fn();
    });

    test("Should fail if no token provided", () => {
        authenticate(req, res, next);

        const error = next.mock.calls[0][0];
        expect(error).toBeInstanceOf(AppError);
        expect(error.message).toBe("No token provided");
        expect(error.statusCode).toBe(401);
    });

    test("Should pass with valid token", () => {
        req.headers.authorization = "validtoken";

        jwtUtils.verifyToken.mockReturnValue({
            id: "123",
            role: "organizer"
        });

        authenticate(req, res, next);

        expect(req.user).toEqual({
            id: "123",
            role: "organizer"
        });

        expect(next).toHaveBeenCalledWith();
    });

    test("Should fail with invalid token", () => {
        req.headers.authorization = "invalidtoken";

        jwtUtils.verifyToken.mockImplementation(() => {
            throw new Error("Invalid token");
        });

        authenticate(req, res, next);

        const error = next.mock.calls[0][0];
        expect(error).toBeInstanceOf(AppError);
        expect(error.message).toBe("Invalid or expired token");
        expect(error.statusCode).toBe(401);
    });

});