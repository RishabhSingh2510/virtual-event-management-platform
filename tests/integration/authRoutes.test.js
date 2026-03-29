const request = require("supertest");
const app = require("../../src/app");

const fs = require("fs");

beforeAll(() => {
    fs.writeFileSync("src/data/users.json", "[]");
    fs.writeFileSync("src/data/events.json", "[]");
});

describe("Auth Routes Integration Tests", () => {

    test("Register user successfully", async () => {
        const res = await request(app)
            .post("/register")
            .send({
                name: "Integration User",
                email: "integration@test.com",
                password: "pass123",
                role: "attendee"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.email).toBe("integration@test.com");
    });

    test("Register duplicate user should fail", async () => {
        const res = await request(app)
            .post("/register")
            .send({
                name: "Integration User",
                email: "integration@test.com",
                password: "pass123",
                role: "attendee"
            });

        expect(res.statusCode).toBe(400);
    });

    test("Login successfully", async () => {
        const res = await request(app)
            .post("/login")
            .send({
                email: "integration@test.com",
                password: "pass123"
            });

        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBeDefined();
    });

    test("Login wrong password", async () => {
        const res = await request(app)
            .post("/login")
            .send({
                email: "integration@test.com",
                password: "wrongpass"
            });

        expect(res.statusCode).toBe(401);
    });

    test("Login user not found", async () => {
        const res = await request(app)
            .post("/login")
            .send({
                email: "nouser@test.com",
                password: "pass123"
            });

        expect(res.statusCode).toBe(404);
    });

});