# WorkManager

A simple task management app where users can sign up, log in, and manage their tasks.

Built with **Next.js**, **MongoDB**, and **Tailwind CSS**.

---

## Setup

**1. Install dependencies**
```bash
npm install
```

**2. Create a `.env.local` file in the project root**
```env
MONGO_DB_URL=your_mongodb_connection_string
JWT_KEY=your_secret_key
BCRYPT_SALT=10
```

**3. Run the app**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Features

- Sign up and log in securely
- Create, view, and delete tasks
- Mark tasks as pending or completed
- Personal dashboard with task stats
- Protected routes — only logged in users can access tasks

---

## Deploying to Vercel

1. Push your code to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add your `.env.local` variables under **Settings → Environment Variables**
4. Deploy

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 13, React, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | MongoDB Atlas |
| Auth | JWT + bcryptjs |