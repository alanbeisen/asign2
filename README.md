# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System

**Student:** Beisen Alan  
**Group:** SE-2512

## 1. Objective

Build a small REST API that manages portfolio profiles. The project uses Node.js, Express, JavaScript and CommonJS. It has no frontend or database.

## 2. Install and start

Use Node.js 18 or newer and npm. Open a terminal in the `portfolio-management` folder:

```bash
npm install
npm start
```

The API starts at `http://localhost:3000`. Open `http://localhost:3000/api/profiles` or call it in Postman to see two fictional profiles. Stop the server with Ctrl+C. Use `npm ci` instead of `npm install` if you want the exact dependency versions in the lock file.

## 3. Project structure

```text
portfolio-management/
├── app.js
├── models/profileModel.js
├── controllers/profileController.js
├── routes/profileRoutes.js
├── middleware/validateProfile.js
├── postman/Portfolio.postman_collection.json
├── screenshots/
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 4. Implementation steps

1. **Set up the project.** Run `npm init -y`, install Express with `npm install express`, and define `npm start`.
2. **Set up the server.** `app.js` uses `express.json()`, mounts the profile router, and starts port 3000.
3. **Create the model.** `profileModel.js` stores two fictional profiles in an array. It adds, finds, updates and removes profiles. Each profile field is assigned directly. New IDs start at 3 and increase by one. PUT changes only the four editable fields, and DELETE does not reset the counter.
4. **Create the controller and router.** The controller reads request data, checks IDs and calls the model. Express catches errors thrown by these synchronous functions, so repeated try/catch blocks are not needed. The router maps HTTP methods and paths to controller functions. The API returns JSON, so no view templates are needed.
5. **Add validation.** POST and PUT require four non-empty strings. The middleware trims whitespace, checks the email format and only keeps the four accepted fields. A client-supplied `id` or another extra field is ignored.
6. **Add error handling.** An unmatched route returns JSON with 404. The last middleware handles malformed JSON and other unexpected errors without showing stack traces.
7. **Run the tests.** Use the Postman collection for HTTP status and JSON checks. The results and screenshot instructions are below.

Request flow: **Express JSON parser → router → validation for POST/PUT → controller → model → JSON response**.

## 5. Endpoints

| Method | Path | Result |
|---|---|---|
| GET | `/api/profiles` | 200, an array of profiles |
| GET | `/api/profiles/:id` | 200, one profile |
| POST | `/api/profiles` | 201, the created profile and a Location header |
| PUT | `/api/profiles/:id` | 200, the updated profile; send all four fields |
| DELETE | `/api/profiles/:id` | 200, a message and the deleted ID |

An ID in the URL must be a positive integer written as decimal digits without leading zeroes (for example, 1 or 12). In the JSON, `title` means professional title.

### Example POST body

Set `Content-Type: application/json`. Do not send an ID.

```json
{
  "name": "Alan Beisen",
  "email": "alan@example.com",
  "title": "Software Engineering Student",
  "biography": "I am interested in web development and programming."
}
```

### Example PUT body

Send to `/api/profiles/3` only if 3 is the ID returned by POST. PUT replaces the four editable fields, not the ID.

```json
{
  "name": "Alan Beisen",
  "email": "alan@example.com",
  "title": "Junior Web Developer",
  "biography": "I am learning to build REST APIs."
}
```

### Error responses

| Status | When it is returned |
|---|---|
| 400 Bad Request | Missing, empty or mistyped fields, invalid email or ID, or malformed JSON |
| 404 Not Found | Profile does not exist or URL does not match a route |
| 500 Internal Server Error | Unexpected server error |

```json
{"error":"Profile not found"}
```

## 6. Run the Postman collection

1. Leave `npm start` running.
2. In the Postman desktop app, select **Import** and choose `postman/Portfolio.postman_collection.json`.
3. Check the collection variable `baseUrl`: it should be `http://localhost:3000`.
4. Open **Run collection** and run the 14 requests in the default order. `POST valid profile` saves `createdProfileId`, which the existing-profile PUT and DELETE requests use. For manual screenshots, send those requests in that order. If PUT is sent after DELETE, send POST again first.
5. For a command-line run, use `npx --yes newman run postman/Portfolio.postman_collection.json`. Newman is not an application dependency. See [Postman's Newman documentation](https://learning.postman.com/docs/collections/using-newman-cli/installing-running-newman).

## 7. Actual test results

- After simplifying the code, `npm start` ran on port 3000 with Node.js 24.24.0 and Express 5.3.0.
- 48 real HTTP checks passed, including all 14 requests and expected responses from the existing Postman collection. The other checks covered invalid IDs, missing and invalid data, whitespace-only fields, allowed fields, preservation of IDs, no ID reuse and generic 500 handling.
- The 500 check used a temporary model stub outside the final application. There is no test-only route in the app.
- The original implementation passed all 14 Newman requests and 28 assertions. The simplified version was verified with direct HTTP requests; the Postman GUI was unavailable. Capture real Postman screenshots on your computer as described below.

## 8. Screenshot checklist

Save real images in `screenshots/`. For API requests, show the method, URL, response status and JSON body. For POST and PUT, include the request JSON if it fits. After saving a file, add its image below the matching title with syntax like `![Project setup](screenshots/01-project-setup.png)`.

### 01. Project setup
**Pending:** `01-project-setup.png`. Capture the terminal showing the npm setup commands. If the project is already generated, capture `node -v`, `npm -v`, and `npm install` in the project folder.

### 02. Project structure
**Pending:** `02-project-structure.png`. Capture your editor’s file explorer with the four source folders expanded; collapse `node_modules`.

### 03. Server running
**Pending:** `03-server-running.png`. Capture `npm start` and the listening message for port 3000.

### 04. Get all profiles
**Pending:** `04-get-all-profiles.png`. Send **GET all profiles**; expect 200 and the profile array.

### 05. Get profile by ID
**Pending:** `05-get-profile-by-id.png`. Send **GET existing profile**; expect 200 and profile 1.

### 06. Create profile
**Pending:** `06-create-profile.png`. Send **POST valid profile**; expect 201 and a new ID.

### 07. Update profile
**Pending:** `07-update-profile.png`. Send **PUT existing profile** after POST and before DELETE; expect 200, the same ID and the updated title.

### 08. Delete profile
**Pending:** `08-delete-profile.png`. Send **DELETE existing profile** after PUT; expect 200 and the deleted ID.

### 09. Invalid request
**Pending:** `09-invalid-request.png`. Send **POST missing biography**; expect 400.

### 10. Profile not found
**Pending:** `10-profile-not-found.png`. Send **GET missing profile**; expect 404 and `Profile not found`.

### 11. Unknown route
**Pending:** `11-unknown-route.png`. Send **GET unknown route**; expect 404 and `Route not found`.

### 12. Malformed JSON
**Pending:** `12-malformed-json.png`. Send **POST malformed JSON**; expect 400 and `Malformed JSON`.

## 9. Storage limitations and scope

Data and the ID counter are stored in memory. Changes are lost when the server restarts, and the two seed profiles return. The grading table mentions skills, but the main requirements only define profile endpoints. No separate skills routes are implemented.

## 10. Conclusion and AI assistance

This project separates HTTP routing, validation, request handling and data storage. The two most important checks are that failed validation stops the request before editing data and that an update does not change the ID.

ChatGPT assisted with interpreting the assignment, generating and simplifying the implementation, writing documentation and running automated checks. The student should run the tests in Postman, add real screenshots, update the reflection with their own observations, and follow the course's disclosure rules before submission.
