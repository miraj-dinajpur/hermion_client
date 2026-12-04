# ImpactHub

ImpactHub is a community-driven social development events platform. It helps people discover upcoming community activities, create events, join initiatives, and manage the events they organize.

## Live Website

[Visit ImpactHub](https://hermionefrontend.vercel.app)

## Features

- **Discover Upcoming Events:** Browse upcoming community events with their images, locations, categories, and dates.
- **Create Community Events:** Signed-in users can publish events with a title, description, event type, image URL, location, and future date.
- **Join Events:** Authenticated users can join upcoming events and view the events they have joined.
- **Manage Your Events:** Event creators can view, update, and delete their own events.
- **Authentication:** Sign up and sign in with email and password, or continue with Google.
- **Recent Events:** The homepage displays the six nearest upcoming events from the database.
- **Light and Dark Theme:** Switch between light and dark appearance.
- **Responsive Interface:** Layouts adapt to desktop, tablet, and mobile screens.

## Technologies Used

- Next.js (App Router)
- JavaScript
- Tailwind CSS
- HeroUI
- Better Auth
- MongoDB
- Express.js
- JWT and JOSE
- React Hot Toast
- Lucide React

## Run Locally

### 1. Clone the repository

```bash
git clone <YOUR_CLIENT_REPOSITORY_URL>
cd <YOUR_CLIENT_FOLDER>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the client folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=<YOUR_BETTER_AUTH_SECRET>
MONGODB_URI=<YOUR_MONGODB_CONNECTION_STRING>
GOOGLE_CLIENT_ID=<YOUR_GOOGLE_CLIENT_ID>
GOOGLE_CLIENT_SECRET=<YOUR_GOOGLE_CLIENT_SECRET>
```

Never commit real secrets or `.env.local` to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Goal

ImpactHub aims to bring people together through meaningful social development activities and community initiatives.
