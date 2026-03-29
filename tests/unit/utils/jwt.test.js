const { generateToken, verifyToken } = require("../../../src/utils/jwt");

describe("JWT Utils", () => {
    test("Generate and verify token", () => {
        const token = generateToken({ id: "123", role: "organizer" });
        const decoded = verifyToken(token);

        expect(decoded.id).toBe("123");
        expect(decoded.role).toBe("organizer");
    });
});