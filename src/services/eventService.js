const Event = require("../models/eventModel");
const { readJSON, writeJSON } = require("../utils/fileHandler");
const { sendEmail } = require("../utils/email");
const AppError = require("../utils/AppError");
// const { use } = require("react");

exports.createEvent = async (data,organizerId) => {
    const events = await readJSON("events.json");

    const event = new Event(
        data.title,
        data.date,
        data.time,
        data.description,
        organizerId
    );

    events.push(event);
    await writeJSON("events.json",events);

    return event;
};

exports.getEvents = async () => {
    return await readJSON("events.json");
};

exports.updateEvent = async (id, data, userid) => {
    const events = await readJSON("events.json");

    const event = events.find( e => e.id === id);
    if(!event){
        throw new AppError("Event not found.",404);
    }

    if(event.organizerId !== userid){
        throw new AppError("Not Authorized.",403);
    }

    Object.assign(event,data);
    await writeJSON("events.json",events);

    return event;
};

exports.deleteEvent = async (id,userid) => {
    const events = await readJSON("events.json");

    const event = events.find(e => e.id === id);
    if(!event) throw new AppError("Event not found.",404);

    if(event.organizerId !== userid) throw new AppError("Not Authorized.",403);

    const filtered = events.filter( e => e.id !== id);
    await writeJSON("events.json",filtered);
};

exports.registerForEvent = async (eventId, userId) => {
    const events = await readJSON("events.json");
    const users = await readJSON("users.json");

    const event = events.find(e => e.id === eventId);
    if (!event) throw new AppError("Event not found", 404);

    if (event.participants.includes(userId)) {
        throw new AppError("Already registered", 400);
    }

    event.participants.push(userId);
    await writeJSON("events.json", events);

    const user = users.find(u => u.id === userId);

    // Try sending email but do not fail registration
    const emailSent = await sendEmail(
        user.email,
        "Event Registration",
        `You registered for event: ${event.title}`
    );

    if (!emailSent) {
        console.log("Registration successful but email failed");
    }

    return event;
};