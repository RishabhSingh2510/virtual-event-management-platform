const { v4: uuid } = require("uuid");

class Event {
    constructor(title, date, time, description, organizerId) {
        this.id = uuid();
        this.title = title;
        this.date = date;
        this.time = time;
        this.description = description;
        this.organizerId = organizerId;
        this.participants = [];
    }
}

module.exports = Event;