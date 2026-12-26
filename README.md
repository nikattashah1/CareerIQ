# CareerIQ

A MERN job application tracker. Job seekers often lose track of where they applied, what stage each application is at and when to follow up. CareerIQ keeps this in one private dashboard and shows what needs attention next.

**Live demo:** https://careeriq-v5mw.vercel.app/
(The free backend sleeps when idle, so the first request can take about a minute.)

## Features
- Register, log in and log out
- Private data: each user sees and changes only their own applications
- Dashboard with a time-based greeting, pipeline bar and 5 latest applications
- "Needs your attention": overdue and next-3-days follow-ups (rejected ones excluded)
- Add, edit and delete applications
- Status tracking: Applied, Interview, Offer, Rejected
- Search by company or position, and filter by status
- Optional follow-up date and job posting link
- Profile page to update name, email and password
- Separate pages with navigation, plus loading, empty and error states

## User workflow
1. Create an account, then log in.
2. Add an application with its company, position and status.
3. Set a follow-up date and job link if useful.
4. Check the dashboard for follow-ups that are due.
5. Update the status as the process moves on.

## Screenshots
| Register | Login |
|---|---|
| ![Register](docs/screenshots/register.jpg) | ![Login](docs/screenshots/login.jpg) |

**Dashboard**
![Dashboard](docs/screenshots/dashboard.jpg)

**Applications**
![Applications](docs/screenshots/applications.jpg)

**Add application**
![Add application](docs/screenshots/add-application.jpg)

**Profile**
![Profile](docs/screenshots/profile.jpg)

## Technologies
- Frontend: React, React Router, Vite, CSS
- Backend: Node.js, Express
- Database: MongoDB Atlas, Mongoose
- Authentication: JSON Web Tokens, bcryptjs
- Hosting: Vercel (frontend), Render (backend)

## Architecture
React pages -> api.js -> Express routes -> auth middleware -> controllers -> Mongoose models -> MongoDB Atlas

    client/src/pages/        screens
    client/src/components/   reusable UI
    client/src/context/      login state
    server/routes/           API routes
    server/middleware/       token check
    server/controllers/      request logic
    server/models/           User and Application schemas

## API
| Method | Endpoint | Action |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in |
| GET, PUT | /api/auth/profile | View or update profile |
| GET, POST | /api/applications | List or create |
| GET, PUT, DELETE | /api/applications/:id | View, update or delete |

Profile and application routes require `Authorization: Bearer <token>`.

## Setup
Requires Node.js 20.19+ or 22.12+ and a MongoDB Atlas database.

    git clone https://github.com/nikattashah1/careeriq.git
    cd careeriq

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

## Testing
The frontend production build and lint check pass.

| Manual workflow | Result |
|---|---|
| Register and log in | |
| Wrong password shows an error | |
| Add, edit and delete an application | |
| Data remains after refresh | |
| Second user cannot see the first user's data | |
| Search and status filter | |
| Follow-up date and dashboard reminder | |
| Profile update | |

## AI development experience
I used AI tools and reviewed their output.

### Code0 tasks
**1. Understanding the data flow**
- How it helped: it first reported that the form, routes and model were missing. After I added the new files, it traced a request from the React form to MongoDB.
- Outcome: I found that my new files had not been in place at first, and confirmed the flow afterwards.

**2. First draft of authentication**
- How it helped: it planned register and login with bcryptjs and JWT on a separate branch and generated draft files.
- Outcome: the tokens ran out, so I removed that branch and did not ship the draft.


## Known limitations
- No automated tests
- No password reset or email verification
- No limit on repeated login attempts
- The login token is kept in localStorage
- Reminders appear in the app only, with no email or push notifications
- The allowed frontend address is written in `server/server.js`
