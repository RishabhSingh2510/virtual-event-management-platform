const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");
const { authenticate,authorizeOrganizer} = require("../middleware/authMiddleware");
const { validateEvent } = require("../middleware/validationMiddleware");

router.get("/",authenticate,eventController.getEvents);

router.post(
    "/",
    authenticate,
    authorizeOrganizer,
    validateEvent,
    eventController.createEvent
);

router.put(
    "/:id",
    authenticate,
    authorizeOrganizer,
    eventController.updateEvent
);

router.delete(
    "/:id",
    authenticate,
    authorizeOrganizer,
    eventController.deleteEvent
);

router.post(
    "/:id/register",
    authenticate,
    eventController.registerForEvent
);

module.exports = router;