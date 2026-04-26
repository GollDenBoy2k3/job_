# Job Search Web Application

A complete job search platform built with React, Vite, TailwindCSS, Node.js, Express, MongoDB, JWT auth, and Cloudinary file upload.

## Structure

- `client/` - React frontend
- `server/` - Express backend

## Setup

1. Install backend dependencies
   ```bash
   cd server
   npm install
   ```

2. Install frontend dependencies
   ```bash
   cd ../client
   npm install
   ```

3. Create environment files
   - `server/.env` from `.env.example`
   - `client/.env`

4. Run MongoDB locally or update `MONGODB_URI`
5. Start backend
   ```bash
   cd server
   npm run dev
   ```

6. Start frontend
   ```bash
   cd ../client
   npm run dev
   ```

## Available Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/jobs`
- `POST /api/jobs`
- `GET /api/jobs/:id`
- `GET /api/users/me`
- `PUT /api/users/me`
- `POST /api/users/me/cv`
- `POST /api/applications/:jobId/apply`
- `GET /api/applications`
- `PUT /api/applications/:id/status`

## Notes

- Use Cloudinary credentials in `server/.env`
- Set `VITE_CLOUDINARY_CLOUD_NAME` in `client/.env`
- The frontend uses JWT stored in `localStorage`
