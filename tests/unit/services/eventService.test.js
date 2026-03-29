const eventService = require("../../../src/services/eventService");
const AppError = require("../../../src/utils/AppError");

const fileHandler = require("../../../src/utils/fileHandler");
const emailUtils = require("../../../src/utils/email");
const Event = require("../../../src/models/eventModel");

jest.mock("../../../src/utils/fileHandler");
jest.mock("../../../src/utils/email");
jest.mock("../../../src/models/eventModel");

describe("Event Service", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("createEvent", () => {
        test("Should create event", async () => {
            fileHandler.readJSON.mockResolvedValue([]);
            fileHandler.writeJSON.mockResolvedValue();

            const newEvent = { id: "1", title: "Event" };
            Event.mockImplementation(() => newEvent);

            const result = await eventService.createEvent(
                {
                    title: "Event",
                    date: "2026-05-10",
                    time: "18:00",
                    description: "Test event"
                },
                "organizer1"
            );

            expect(result).toEqual(newEvent);
            expect(fileHandler.writeJSON).toHaveBeenCalled();
        });
    });

    describe("getEvents", () => {
        test("Should return events", async () => {
            fileHandler.readJSON.mockResolvedValue([{ id: "1" }]);

            const events = await eventService.getEvents();

            expect(events.length).toBe(1);
        });
    });

    describe("updateEvent", () => {
        test("Should throw error if event not found", async () => {
            fileHandler.readJSON.mockResolvedValue([]);

            await expect(
                eventService.updateEvent("1", {}, "user1")
            ).rejects.toThrow("Event not found.");
        });

        test("Should throw error if not authorized", async () => {
            fileHandler.readJSON.mockResolvedValue([
                { id: "1", organizerId: "otherUser" }
            ]);

            await expect(
                eventService.updateEvent("1", {}, "user1")
            ).rejects.toThrow("Not Authorized.");
        });

        test("Should update event", async () => {
            const event = { id: "1", organizerId: "user1", title: "Old" };

            fileHandler.readJSON.mockResolvedValue([event]);
            fileHandler.writeJSON.mockResolvedValue();

            const updated = await eventService.updateEvent(
                "1",
                { title: "New" },
                "user1"
            );

            expect(updated.title).toBe("New");
        });
    });

    describe("deleteEvent", () => {
        test("Should throw error if event not found", async () => {
            fileHandler.readJSON.mockResolvedValue([]);

            await expect(
                eventService.deleteEvent("1", "user1")
            ).rejects.toThrow("Event not found.");
        });

        test("Should throw error if not authorized", async () => {
            fileHandler.readJSON.mockResolvedValue([
                { id: "1", organizerId: "otherUser" }
            ]);

            await expect(
                eventService.deleteEvent("1", "user1")
            ).rejects.toThrow("Not Authorized.");
        });

        test("Should delete event", async () => {
            fileHandler.readJSON.mockResolvedValue([
                { id: "1", organizerId: "user1" }
            ]);

            fileHandler.writeJSON.mockResolvedValue();

            await eventService.deleteEvent("1", "user1");

            expect(fileHandler.writeJSON).toHaveBeenCalled();
        });
    });

    describe("registerForEvent", () => {
        test("Should throw error if event not found", async () => {
            fileHandler.readJSON
                .mockResolvedValueOnce([]) // events
                .mockResolvedValueOnce([]); // users

            await expect(
                eventService.registerForEvent("1", "user1")
            ).rejects.toThrow("Event not found");
        });

        test("Should throw error if already registered", async () => {
            fileHandler.readJSON
                .mockResolvedValueOnce([
                    { id: "1", participants: ["user1"] }
                ])
                .mockResolvedValueOnce([]);

            await expect(
                eventService.registerForEvent("1", "user1")
            ).rejects.toThrow("Already registered");
        });

        test("Should register user and send email", async () => {
            const event = { id: "1", title: "Event", participants: [] };
            const user = { id: "user1", email: "test@test.com" };

            fileHandler.readJSON
                .mockResolvedValueOnce([event])
                .mockResolvedValueOnce([user]);

            fileHandler.writeJSON.mockResolvedValue();
            emailUtils.sendEmail.mockResolvedValue(true);

            const result = await eventService.registerForEvent("1", "user1");

            expect(result.participants.includes("user1")).toBe(true);
            expect(emailUtils.sendEmail).toHaveBeenCalled();
        });

        test("Should register user even if email fails", async () => {
            const event = { id: "1", title: "Event", participants: [] };
            const user = { id: "user1", email: "test@test.com" };

            fileHandler.readJSON
                .mockResolvedValueOnce([event])
                .mockResolvedValueOnce([user]);

            fileHandler.writeJSON.mockResolvedValue();
            emailUtils.sendEmail.mockResolvedValue(false);

            const result = await eventService.registerForEvent("1", "user1");

            expect(result.participants.includes("user1")).toBe(true);
        });
    });

});