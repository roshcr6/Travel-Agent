# 🚀 Quick Setup Guide

Follow these steps to get TripStruct AI running in **5 minutes**:

---

## Step 1: Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This will install all required packages (~300MB, takes 2-3 minutes).

---

## Step 2: Get an OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-`)

---

## Step 3: Create Environment File

Create a new file named `.env.local` in the project root:

```env
OPENAI_API_KEY=sk-your-actual-key-here
```

Replace `sk-your-actual-key-here` with your real API key.

---

## Step 4: Start the Development Server

Run:

```bash
npm run dev
```

You should see:

```
▲ Next.js 14.2.0
- Local:        http://localhost:3000
- Ready in 2.3s
```

---

## Step 5: Open in Browser

Navigate to:

```
http://localhost:3000
```

---

## ✅ You're Done!

Try pasting this into the input:

```
need to visit paris next week
book hotel near eiffel tower
pack warm clothes
currency exchange euros
visit louvre museum
try croissants
```

Click **Generate Plan** and watch the magic happen! ✨

---

## 🆘 Quick Troubleshooting

**Problem:** `Module not found` errors  
**Fix:** Run `npm install` again

**Problem:** API errors  
**Fix:** Check your `.env.local` file has the correct OpenAI key

**Problem:** Port 3000 already in use  
**Fix:** Run `npm run dev -- -p 3001` to use port 3001

---

## 🎨 Optional: Deploy to Vercel (1 minute)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Add your `OPENAI_API_KEY` in Vercel dashboard

4. Your app is now live! 🎉

---

**Need help?** Check [README.md](README.md) for detailed documentation.
