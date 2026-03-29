const eventService = require("../services/eventService");
const catchAsync = require("../utils/catchAsync");

exports.createEvent = catchAsync(async (req,res,next) => {
    const event = await eventService.createEvent(
        req.body,
        req.user.id
    );
    res.status(201).json(event);
});

exports.getEvents = catchAsync(async (req,res,next) => {
    const events = await eventService.getEvents();
    res.json(events);
});

exports.updateEvent = catchAsync(async (req,res,next) => {
    const event = await eventService.updateEvent(
        req.params.id,
        req.body,
        req.user.id
    );
    res.json(event);
});

exports.deleteEvent = catchAsync(async (req,res,next) => {
    await eventService.deleteEvent(
        req.params.id,
        req.user.id
    );
    res.json({ message: "Deleted" });
});

exports.registerForEvent = catchAsync(async (req,res,next) => {
    const event = await eventService.registerForEvent(
        req.params.id,
        req.user.id
    );
    res.json(event);
});