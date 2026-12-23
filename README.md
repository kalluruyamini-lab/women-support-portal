# Women Support and Awareness Portal (MERN)

Visitors browse, search and filter information on women's rights, government schemes, helplines
and support organizations. An admin logs in to add, edit and delete it.

## Technologies
MongoDB Atlas, Express, React (Vite), Node.js, Mongoose, JWT, bcrypt, React Router, Fetch API

## Setup
1. `cd server`, copy `.env.example` to `.env`, fill the values
2. `npm install`, then `npm run seed` (once), then `npm run dev`
3. In a second terminal: `cd client`, copy `.env.example` to `.env`
4. `npm install`, then `npm run dev`, open http://localhost:5173

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, CLIENT_URL
Client: VITE_API_URL

## API endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/login | Public |
| GET | /api/resources | Public |
| GET | /api/resources/:id | Public |
| POST | /api/resources | Admin |
| PUT | /api/resources/:id | Admin |
| DELETE | /api/resources/:id | Admin |

Admin routes need the header `Authorization: Bearer <token>`.

## Deployment
- Backend (for example Render): root `server`, start command `npm start`, add the server variables
- Frontend (for example Vercel/Netlify): root `client`, build `npm run build`, output `dist`, set VITE_API_URL
- Set CLIENT_URL to the frontend URL (no trailing slash)

## Test admin login
(fill in your demo email and password)

## Live link and screenshots
(add yours)

## AI prompts used
(add at least three prompts you used, each with one line on what you checked or corrected)
