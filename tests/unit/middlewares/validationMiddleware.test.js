const {
    validateRegister,
    validateEvent
} = require("../../../src/middleware/validationMiddleware");

describe("Validation Middleware - Register", () => {

    let req, res, next;

    beforeEach(() => {
        req = {
            body: {
                name: "John Doe",
                email: "john@test.com",
                password: "pass123",
                role: "attendee"
            }
        };
        res = {};
        next = jest.fn();
    });

    test("Should pass for valid input", () => {
        validateRegister(req, res, next);
        expect(next).toHaveBeenCalledWith();
    });

    test("Should fail when fields missing", () => {
        req.body = {};
        validateRegister(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail when name too short", () => {
        req.body.name = "Jo";
        validateRegister(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail invalid email", () => {
        req.body.email = "invalidemail";
        validateRegister(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail weak password", () => {
        req.body.password = "12345";
        validateRegister(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail invalid role", () => {
        req.body.role = "admin";
        validateRegister(req, res, next);
        expect(next).toHaveBeenCalled();
    });

});


describe("Validation Middleware - Event", () => {

    let req, res, next;

    beforeEach(() => {
        req = {
            body: {
                title: "Tech Event",
                date: "2026-05-10",
                time: "18:00",
                description: "This is a valid event description"
            }
        };
        res = {};
        next = jest.fn();
    });

    test("Should pass for valid event", () => {
        validateEvent(req, res, next);
        expect(next).toHaveBeenCalledWith();
    });

    test("Should fail missing fields", () => {
        req.body = {};
        validateEvent(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail short title", () => {
        req.body.title = "AB";
        validateEvent(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail invalid date format", () => {
        req.body.date = "10-05-2026";
        validateEvent(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail invalid time format", () => {
        req.body.time = "25:61";
        validateEvent(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test("Should fail short description", () => {
        req.body.description = "Short";
        validateEvent(req, res, next);
        expect(next).toHaveBeenCalled();
    });

});