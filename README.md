# Virtual Event Management Platform API

A RESTful API built using **Node.js and Express** for managing virtual events.
The system supports user authentication, event management, participant registration,
email notifications, validation, logging, and automated testing.

This backend follows **MVC architecture with layered service structure** and uses
**JSON file storage** instead of a database.

---

## Features

### User Authentication
- User registration
- User login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization (Organizer / Attendee)

### Event Management
- Create events (Organizer only)
- Get all events
- Update events (Organizer only)
- Delete events (Organizer only)

### Participant Management
- Users can register for events
- Prevent duplicate event registration
- Email notification on event registration

### Validation
Custom validation middleware for:
- User registration fields
- Email format
- Password strength
- Event fields
- Date and time format

### Middleware
- Authentication middleware
- Authorization middleware
- Validation middleware
- Request logging middleware
- Global error handling middleware

### Persistence
- File-based storage using JSON files
- Data stored in `users.json` and `events.json`

### Testing
- Jest for unit testing
- Supertest for integration testing
- Unit tests for services and middleware
- Integration tests for API endpoints

---

## Tech Stack

### Backend
- Node.js
- Express.js

### Authentication
- bcrypt
- jsonwebtoken (JWT)

### Testing
- Jest
- Supertest

### Data Storage
- File System (fs/promises)
- JSON files

### Utilities
- dotenv
- uuid
- nodemailer

---

## Project Architecture

The project follows **MVC + Service Layer Architecture**.

```
src
│
├── controllers
│   ├── authController.js
│   └── eventController.js
│
├── services
│   ├── authService.js
│   └── eventService.js
│
├── models
│   ├── userModel.js
│   └── eventModel.js
│
├── routes
│   ├── authRoutes.js
│   └── eventRoutes.js
│
├── middleware
│   ├── authMiddleware.js
│   ├── validationMiddleware.js
│   ├── loggerMiddleware.js
│   └── errorMiddleware.js
│
├── utils
│   ├── AppError.js
│   ├── catchAsync.js
│   ├── jwt.js
│   ├── email.js
│   └── fileHandler.js
│
├── data
│   ├── users.json
│   └── events.json
│
├── app.js
└── server.js
```

---

## Installation

Clone the repository
```
git clone https://github.com/RishabhSingh2510/virtual-event-management-platform
cd virtual-event-management-platform
```

Install dependencies
```
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.
```
PORT=3000
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

---

## Running the Server

Start the application:
```
npm start
```

Run in development mode:
```
npm run dev
```

Server will run on:
```
http://localhost:3000
```

---

## API Endpoints

### Authentication Routes

#### Register User
```
POST /register
```

#### Login
```
POST /login
```

### Event Routes

#### Create Event (Organizer Only)
```
POST /events
```

#### Get All Events
```
GET /events
```

#### Update Event
```
PUT /events/:id
```

#### Delete Event
```
DELETE /events/:id
```

#### Register For Event
```
POST /events/:id/register
```

---

## Testing

Run tests:
```
npm test
```

Example output:
```
PASS tests/integration/authRoutes.test.js
PASS tests/integration/eventRoutes.test.js
PASS tests/unit/services/authService.test.js
PASS tests/unit/services/eventService.test.js
```

---

## Future Improvements
- Database integration (MongoDB / PostgreSQL)
- Event search and filtering
- Pagination
- Refresh tokens
- Docker deployment
- CI/CD pipeline

---