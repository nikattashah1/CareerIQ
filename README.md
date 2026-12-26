# CareerIQ

A MERN job application tracker. Job seekers often lose track of where they applied, what stage each application is at and when to follow up. CareerIQ keeps this in one private dashboard.

**Live demo:** ADD_VERCEL_LINK

## Features
- Register, log in and log out
- Each user can only see and change their own applications
- Add, edit and delete applications
- Status tracking: Applied, Interview, Offer, Rejected
- Dashboard counts by status
- Search by company or position, and filter by status
- Optional follow-up date, highlighted when due today or within 3 days
- Optional job posting link (http or https only)
- Loading, empty and error states

## User workflow
1. Create an account or log in.
2. Add an application with its company, position and status.
3. Set a follow-up date and job link if useful.
4. Update the status as the process moves on.
5. Search or filter to find an application.

## Technologies
- Frontend: React, Vite
- Backend: Node.js, Express
- Database: MongoDB Atlas, Mongoose
- Authentication: JSON Web Tokens, bcryptjs
- Hosting: Vercel (frontend), Render (backend)

## Architecture
React (client) -> api.js -> Express routes -> auth middleware -> controllers -> Mongoose models -> MongoDB Atlas

    client/src/            App, API helper, components
    server/config/         database connection
    server/routes/         API routes
    server/middleware/     token check
    server/controllers/    request logic
    server/models/         User and Application schemas

## API
| Method | Endpoint | Action |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in |
| GET | /api/applications | List own applications |
| GET | /api/applications/:id | Get one |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

Application routes require the header `Authorization: Bearer <token>`.

## Setup
Requires Node.js 20.19 or newer (or 22.12+) and a MongoDB Atlas database.

    git clone https://github.com/nikattashah1/CareerIQ.git
    cd CareerIQ

Create `server/.env`:

    MONGO_URI=your_connection_string
    JWT_SECRET=a_long_random_string
    PORT=5000

## Run locally
Backend:

    cd server
    npm install
    npm run dev

Frontend, in a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Screenshots
![Login](docs/screenshots/login.png)
![Dashboard](docs/screenshots/dashboard.png)
![Mobile view](docs/screenshots/mobile.png)

## Testing
Manual tests (fill in Pass or Fail after testing):

| Workflow | Result |
|---|---|
| Register and log in | |
| Wrong password shows an error | |
| Add, edit and delete an application | |
| Data remains after refresh | |
| Second user cannot see the first user's data | |
| Search and status filter | |
| Follow-up date: save, highlight, clear | |
| Invalid job URL is rejected | |

## AI development experience
I used AI tools and reviewed their output. Claude (Anthropic) wrote the initial application CRUD code and helped with Git, debugging and this README.

### Code0 tasks
**1. Understanding the application**
- How it helped: Code0 first reported that the form, routes and model were missing. After I added the new files, it traced a request from the React form to MongoDB.
- What I verified: FILL_IN
- Outcome: FILL_IN

**2. TASK_NAME**
- How it helped: FILL_IN
- What I verified: FILL_IN
- Outcome: FILL_IN

**3. TASK_NAME**
- How it helped: FILL_IN
- What I verified: FILL_IN
- Outcome: FILL_IN

### Other AI tools
- GitHub Copilot: FILL_IN_OR_REMOVE

## Known limitations
- No automated tests
- No password reset or email verification
- The login token is kept in localStorage, which a malicious script on the page could read
- No limit on repeated login attempts
- Follow-ups are highlighted on screen only; no email or push reminders
- A free Render service sleeps when idle, so the first request can be slow

## Future improvements
User name and profile page, separate pages, follow-up summary on the dashboard
