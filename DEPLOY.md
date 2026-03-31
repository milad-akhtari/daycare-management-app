# Deployment Guide (Vercel + Render + Supabase)

This app is set up for:
- Frontend: Vercel (Next.js)
- Backend: Render (Express)
- Database: Supabase (Postgres)
- Storage: Supabase Storage (kid photos)

---

## 0) Prerequisites
- A GitHub account
- A Supabase account
- A Render account
- A Vercel account

---

## 1) Create the Supabase Project
1. Go to https://supabase.com
2. Create a new project
3. Save these values (you will need them):
   - Project URL (looks like https://xxxx.supabase.co)
   - Anon Public Key
   - Service Role Key (optional, not used right now)

---

## 2) Create Supabase Storage Bucket
1. Go to Storage
2. Create a bucket named: `kid-photos`
3. Make it **Public**

---

## 3) Create the Database
1. Go to SQL Editor
2. Run your schema:
   - Open `schema.sql` from this repo
   - Copy/paste and run it

---

## 4) Push Project to GitHub
From your machine:
```
cd C:\daycare-pwa

git init
# create a repo on GitHub and add it as origin
# git remote add origin https://github.com/you/daycare-pwa.git

git add .
git commit -m "Initial deploy"
git push -u origin main
```

---

## 5) Deploy Backend on Render
1. Go to https://render.com
2. Create a **Web Service**
3. Connect your GitHub repo
4. Settings:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Environment variables:
   - `PORT` = `3001`
   - `DATABASE_URL` = Supabase database connection string
     (Supabase ? Project Settings ? Database ? Connection string)
   - `APP_URL` = your Vercel frontend URL (for password reset links)
   - `RESEND_API_KEY` = your Resend API key (for password reset emails)
   - `RESEND_FROM_EMAIL` = sender email address (e.g. `no-reply@yourdomain.com`)

Deploy and copy the backend URL (e.g. https://your-backend.onrender.com)

---

## 6) Deploy Frontend on Vercel
1. Go to https://vercel.com
2. Import your GitHub repo
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL` = your Render backend URL
   - `NEXT_PUBLIC_SUPABASE_URL` = Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Supabase Anon key
   - `NEXT_PUBLIC_SUPABASE_BUCKET` = `kid-photos`

Deploy.

---

## 7) Verify
- Visit the Vercel URL
- Login
- Add a kid with a photo
- Check that the image shows everywhere

---

## Notes
- Photo uploads go directly to Supabase Storage (public bucket).
- If you change the bucket name, update `NEXT_PUBLIC_SUPABASE_BUCKET`.

---

## Updating later
1. Make code changes
2. `git add .` ? `git commit -m "update"` ? `git push`
3. Vercel/Render will redeploy automatically

