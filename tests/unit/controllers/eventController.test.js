const eventController = require("../../../src/controllers/eventController");
const eventService = require("../../../src/services/eventService");

jest.mock("../../../src/services/eventService");

describe("Event Controller", () => {

    let req, res, next;

    beforeEach(() => {
        req = {
            body: {
                title: "Event",
                date: "2026-05-10",
                time: "18:00",
                description: "Test event"
            },
            params: { id: "1" },
            user: { id: "user1" }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        next = jest.fn();

        jest.clearAllMocks();
    });

    describe("createEvent", () => {
        test("Should create event and return 201", async () => {
            const mockEvent = { id: "1", title: "Event" };
            eventService.createEvent.mockResolvedValue(mockEvent);

            await eventController.createEvent(req, res, next);

            expect(eventService.createEvent).toHaveBeenCalledWith(
                req.body,
                req.user.id
            );
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(mockEvent);
        });

        test("Should call next on error", async () => {
            const error = new Error("Create error");
            eventService.createEvent.mockRejectedValue(error);

            await eventController.createEvent(req, res, next);

            await new Promise(resolve => setImmediate(resolve));

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe("getEvents", () => {
        test("Should return events", async () => {
            const events = [{ id: "1" }];
            eventService.getEvents.mockResolvedValue(events);

            await eventController.getEvents(req, res, next);

            expect(res.json).toHaveBeenCalledWith(events);
        });
    });

    describe("updateEvent", () => {
        test("Should update event", async () => {
            const updatedEvent = { id: "1", title: "Updated" };
            eventService.updateEvent.mockResolvedValue(updatedEvent);

            await eventController.updateEvent(req, res, next);

            expect(eventService.updateEvent).toHaveBeenCalledWith(
                req.params.id,
                req.body,
                req.user.id
            );
            expect(res.json).toHaveBeenCalledWith(updatedEvent);
        });
    });

    describe("deleteEvent", () => {
        test("Should delete event", async () => {
            eventService.deleteEvent.mockResolvedValue();

            await eventController.deleteEvent(req, res, next);

            expect(eventService.deleteEvent).toHaveBeenCalledWith(
                req.params.id,
                req.user.id
            );
            expect(res.json).toHaveBeenCalledWith({ message: "Deleted" });
        });
    });

    describe("registerForEvent", () => {
        test("Should register for event", async () => {
            const event = { id: "1" };
            eventService.registerForEvent.mockResolvedValue(event);

            await eventController.registerForEvent(req, res, next);

            expect(eventService.registerForEvent).toHaveBeenCalledWith(
                req.params.id,
                req.user.id
            );
            expect(res.json).toHaveBeenCalledWith(event);
        });
    });

});