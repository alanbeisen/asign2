
# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System

**Student:** Beisen Alan  
**Group:** SE-2512

## 1. Objective

The objective of this project is to create a REST API for managing personal portfolio profiles using Node.js and Express.js.

The application supports CRUD operations: creating, reading, updating and deleting profiles. It uses a JavaScript array to store data without a database or frontend.

## 2. Technologies

- Node.js
- Express.js
- JavaScript
- CommonJS
- Postman
- Git and GitHub

## 3. Installation and running

Install the dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```

To stop the server, press Ctrl+C.

## 4. Project structure

```text
portfolio-management/
├── controllers/
│   └── profileController.js
├── middleware/
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

The project uses MVC architecture to separate routing, request handling and data management.

| File | Description |
|---|---|
| app.js | Configures and starts the server |
| profileModel.js | Stores and manages profiles |
| profileController.js | Handles requests and responses |
| profileRoutes.js | Defines API endpoints |
| validateProfile.js | Validates profile data |

The application returns JSON responses instead of HTML views.

## 5. Implementation steps

### Step 1. Project setup

The project was initialized using:

```bash
npm init -y
npm install express
```

The npm start command was added to package.json.

### Step 2. Server setup

The Express application was created in app.js.

The server uses express.json() to process JSON request bodies and listens on port 3000.

### Step 3. Model

The model stores profiles in a JavaScript array.

It contains functions for:

- Getting all profiles
- Finding a profile by ID
- Creating a profile
- Updating a profile
- Deleting a profile

New profiles receive unique numeric IDs. Updating a profile does not change its ID. Deleted IDs are not reused during the same server session.

### Step 4. Controller

The controller receives HTTP requests, checks profile IDs, calls model functions and returns JSON responses.

### Step 5. Routes

The routes are created using express.Router().

Each route connects an HTTP method and URL to the corresponding controller function.

### Step 6. Validation middleware

The validation middleware checks the following required fields:

- name
- email
- title
- biography

All fields must be non-empty strings. The middleware also checks the email format and removes unnecessary whitespace.

Invalid requests return status 400. Valid requests continue to the controller using next().

### Step 7. Error handling

The application handles invalid requests, missing profiles, unknown routes and unexpected server errors.

Centralized error-handling middleware is located in app.js.

### Request flow

```text
Client (Postman)
       |
     app.js
       |
     Router
       |
   Middleware (POST and PUT)
       |
   Controller
       |
     Model
       |
   JSON Response
```

## 6. API endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/profiles | Get all profiles | 200 |
| GET | /api/profiles/:id | Get a profile by ID | 200 |
| POST | /api/profiles | Create a profile | 201 |
| PUT | /api/profiles/:id | Update a profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

### POST request example

URL:

```text
http://localhost:3000/api/profiles
```

Body:

```json
{
  "name": "Alan Beisen",
  "email": "alan@example.com",
  "title": "Software Engineering Student",
  "biography": "I study web development."
}
```

The server creates a new profile and assigns a unique ID.

### PUT request example

URL:

```text
http://localhost:3000/api/profiles/3
```

Body:

```json
{
  "name": "Alan Beisen",
  "email": "alan@example.com",
  "title": "Web Developer",
  "biography": "I develop web applications."
}
```

The profile information is updated, but the ID remains unchanged.

### Error responses

| Status code | Description |
|---|---|
| 200 OK | Successful request |
| 201 Created | Profile successfully created |
| 400 Bad Request | Invalid input or malformed JSON |
| 404 Not Found | Profile or route does not exist |
| 500 Internal Server Error | Unexpected server error |

Example error response:

```json
{
  "error": "Profile not found"
}
```

## 7. Postman testing

The API was manually tested using Postman.

For POST and PUT requests, Body was set to raw JSON with Content-Type: application/json.

The following requests were tested:

| Test | Expected status | Result |
|---|---|---|
| Get all profiles | 200 | Passed |
| Get profile by ID | 200 | Passed |
| Create profile | 201 | Passed |
| Update profile | 200 | Passed |
| Delete profile | 200 | Passed |
| Missing required field | 400 | Passed |
| Profile not found | 404 | Passed |
| Unknown route | 404 | Passed |
| Malformed JSON | 400 | Passed |

All five CRUD operations returned the expected response bodies. Validation and error handling also returned the expected error messages.

Some screenshots show the response body without the full HTTP status because of image cropping.

The 500 error handler is implemented but was not manually tested in Postman.

## 8. Screenshots

### 01. Project setup

Installing project dependencies using npm install.

![Project setup](screenshots/01-project-setup.png)

### 02. Project structure

The project structure with separate models, controllers, routes and middleware.

![Project structure](screenshots/02-project-structure.png)

### 03. Server running

The Express server running on port 3000.

![Server running](screenshots/03-server-running.png)

### 04. Get all profiles

GET /api/profiles returns all existing profiles.

![Get all profiles](screenshots/04-get-all-profiles.png)

### 05. Get profile by ID

GET /api/profiles/1 returns the profile with ID 1.

![Get profile by ID](screenshots/05-get-profile-by-id.png)

### 06. Create profile

POST /api/profiles creates a new profile with ID 3.

![Create profile](screenshots/06-create-profile.png)

### 07. Update profile

PUT /api/profiles/3 updates the professional title and biography while keeping the same ID.

![Update profile](screenshots/07-update-profile.png)

### 08. Delete profile

DELETE /api/profiles/3 removes the profile and returns a confirmation message.

![Delete profile](screenshots/08-delete-profile.png)

### 09. Invalid request

A POST request without the biography field returns 400 Bad Request.

![Invalid request](screenshots/09-invalid-request.png)

### 10. Profile not found

GET /api/profiles/999 returns a Profile not found error.

![Profile not found](screenshots/10-profile-not-found.png)

### 11. Unknown route

GET /api/students returns 404 Not Found because the route does not exist.

![Unknown route](screenshots/11-unknown-route.png)

### 12. Malformed JSON

A request with incorrect JSON syntax returns 400 Bad Request.

![Malformed JSON](screenshots/12-malformed-json.png)

## 9. Limitations

The application stores data in a JavaScript array instead of a database.

All changes are lost when the server restarts. The original example profiles are restored.

The application manages personal profiles only. Separate skills endpoints are not implemented because they are not defined in the main endpoint requirements.

## 10. Conclusion

The Personal Portfolio Management System demonstrates how to build a REST API using Node.js and Express.js.

The project includes CRUD operations, MVC architecture, modular routing, validation middleware and centralized error handling.

The API was tested using Postman, and the screenshots demonstrate the main functionality.

## 11. AI assistance

ChatGPT and Codex assisted with understanding the assignment, generating and simplifying the code, and preparing documentation. The application was manually tested in Postman by the student.
