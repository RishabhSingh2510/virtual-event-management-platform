const request = require("supertest");
const app = require("../../src/app");

const fs = require("fs");

beforeAll(() => {
    fs.writeFileSync("src/data/users.json", "[]");
    fs.writeFileSync("src/data/events.json", "[]");
});

let organizerToken;
let attendeeToken;
let eventId;

describe("Event Routes Integration Tests", () => {

    beforeAll(async () => {
        // Register organizer
        await request(app)
            .post("/register")
            .send({
                name: "Organizer",
                email: "organizer@test.com",
                password: "pass123",
                role: "organizer"
            });

        // Login organizer
        const orgLogin = await request(app)
            .post("/login")
            .send({
                email: "organizer@test.com",
                password: "pass123"
            });

        organizerToken = orgLogin.body.token;

        // Register attendee
        await request(app)
            .post("/register")
            .send({
                name: "Attendee",
                email: "attendee@test.com",
                password: "pass123",
                role: "attendee"
            });

        // Login attendee
        const attLogin = await request(app)
            .post("/login")
            .send({
                email: "attendee@test.com",
                password: "pass123"
            });

        attendeeToken = attLogin.body.token;
    });

    test("Organizer should create event", async () => {
        const res = await request(app)
            .post("/events")
            .set("Authorization", organizerToken)
            .send({
                title: "Tech Conference",
                date: "2026-05-10",
                time: "18:00",
                description: "Tech event description"
            });

        expect(res.statusCode).toBe(201);
        eventId = res.body.id;
    });

    test("Attendee should NOT create event", async () => {
        const res = await request(app)
            .post("/events")
            .set("Authorization", attendeeToken)
            .send({
                title: "Hackathon",
                date: "2026-05-10",
                time: "18:00",
                description: "Hackathon event"
            });

        expect(res.statusCode).toBe(403);
    });

    test("Get events", async () => {
        const res = await request(app)
            .get("/events")
            .set("Authorization", attendeeToken);

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    test("Organizer updates event", async () => {
        const res = await request(app)
            .put(`/events/${eventId}`)
            .set("Authorization", organizerToken)
            .send({ title: "Updated Event" });

        expect(res.statusCode).toBe(200);
    });

    test("Attendee cannot update event", async () => {
        const res = await request(app)
            .put(`/events/${eventId}`)
            .set("Authorization", attendeeToken)
            .send({ title: "Hacked Event" });

        expect(res.statusCode).toBe(403);
    });

    test("Attendee registers for event", async () => {
        const res = await request(app)
            .post(`/events/${eventId}/register`)
            .set("Authorization", attendeeToken);

        expect(res.statusCode).toBe(200);
    });

    test("Duplicate event registration should fail", async () => {
        const res = await request(app)
            .post(`/events/${eventId}/register`)
            .set("Authorization", attendeeToken);

        expect(res.statusCode).toBe(400);
    });

    test("Organizer deletes event", async () => {
        const res = await request(app)
            .delete(`/events/${eventId}`)
            .set("Authorization", organizerToken);

        expect(res.statusCode).toBe(200);
    });

});