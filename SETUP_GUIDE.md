# MTN UP2U Bundle Store - Setup Guide

## Overview
This is a complete bundle selling system with live Paystack payments. The frontend is ready, and the backend is built and waiting for deployment.

## Quick Start - 3 Steps

### Step 1: Set Up Backend Locally (Testing)
```bash
cd backend
npm install
```

Create/Update `.env` file in the `backend` folder:
```
PAYSTACK_SECRET_KEY=sk_live_YOUR_ACTUAL_SECRET_KEY_HERE
PAYSTACK_PUBLIC_KEY=pk_live_YOUR_ACTUAL_PUBLIC_KEY_HERE
MONGODB_URI=mongodb://localhost:27017/mtn-bundles
FRONTEND_URL=http://localhost:5500
PORT=3000
WEBHOOK_SECRET=your_webhook_secret
```

Get Paystack keys from: https://paystack.com/settings/api

**Run locally:**
```bash
npm run dev
```

You should see: `✅ Server running on port 3000` and `✅ Connected to MongoDB`

### Step 2: Test Locally
- Frontend needs to be served (use VS Code Live Server extension)
- Backend runs on http://localhost:3000
- Open `index.html` in your browser at http://localhost:5500
- Test a payment with phone number and see if it reaches backend

Check transaction received:
```
GET http://localhost:3000/api/transactions
```

### Step 3: Deploy Backend to Production

**Option A: Render.com (Easiest - Free Tier Available)**
1. Push your code to GitHub (entire `/backend` folder)
2. Go to https://render.com/
3. New → Web Service → Connect GitHub repo
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add environment variables in Render dashboard (copy from .env)
7. Deploy! (takes 2-3 minutes)
8. Copy your Render URL (e.g., `https://mtn-bundles.onrender.com`)

**Option B: Railway.app (Simple)**
1. Push code to GitHub
2. Go to https://railway.app/
3. New Project → Deploy from GitHub
4. Add environment variables
5. Done! Takes ~1 minute

**Option C: Heroku (Used to be free, now paid)**
- No longer offers free tier, but same process as before

## Update Frontend After Deployment

Once backend is deployed, update `js/payment.js` (line 11):

**Before:**
```javascript
this.backendURL = 'http://localhost:3000'; // Local testing
```

**After (Example for Render):**
```javascript
this.backendURL = 'https://mtn-bundles.onrender.com'; // Your deployed backend URL
```

## Configure Paystack Webhook (For Real-Time Payments)

1. Go to https://paystack.com/settings/developers/api-keys-webhooks
2. Scroll to "Webhooks"
3. Paste your webhook URL:
   - **Local Testing:** `http://YOUR_COMPUTER_IP:3000/api/webhooks/paystack`
   - **Production (Render):** `https://mtn-bundles.onrender.com/api/webhooks/paystack`
4. Leave Secret field empty (or set one and update in `.env`)
5. Select events: `charge.complete`
6. Add webhook

Test webhook in Paystack dashboard (Send test event) - should see 200 response.

## Database Setup

### Option 1: MongoDB Local (Testing)
1. Download MongoDB Community Edition
2. Start MongoDB service
3. Use `MONGODB_URI=mongodb://localhost:27017/mtn-bundles` in .env

### Option 2: MongoDB Atlas (Cloud - Recommended for Production)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string (replace password)
4. Update `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mtn-bundles
   ```

## Verify Everything Works

### 1. Health Check
```
GET /api/health
```
Should return: `{"status": "✅ Server running"}`

### 2. Get All Transactions
```
GET /api/transactions
```
Should return transaction list with statistics

### 3. Get Transactions by Phone
```
GET /api/transactions/phone/0501234567
```
Shows all purchases by that customer number

## Troubleshooting

**"Backend not responding"**
- Is backend running? Check port 3000 is accessible
- Update frontend `backendURL` with correct URL
- Check CORS is enabled in backend

**"MongoDB connection error"**
- Is MongoDB installed and running?
- Is connection string correct in .env?
- Reset password if using Atlas

**"Paystack key error"**
- Verify you used SECRET_KEY in backend and PUBLIC_KEY in frontend
- Make sure there are no spaces in keys
- Try regenerating keys in Paystack dashboard

**"Webhook not working"**
- Check webhook URL is correct in Paystack dashboard
- Backend must be publicly accessible (not localhost)
- Check CloudFlare/security settings not blocking webhooks

## File Structure
```
data bundles/
├── index.html              (Frontend interface)
├── index.js                (Bundle logic & checkout)
├── style.css               (Styling with MTN branding)
├── js/
│   └── payment.js          (Paystack integration)
├── backend/                (Node.js Express server)
│   ├── server.js           (API endpoints & webhooks)
│   ├── .env                (Configuration - KEEP PRIVATE)
│   ├── package.json        (Dependencies)
│   └── README.md           (Detailed backend docs)
└── SETUP_GUIDE.md          (This file)
```

## Next Steps

1. ✅ Frontend is ready (index.html, index.js, style.css)
2. ✅ Backend code is ready (backend/server.js)
3. 🔲 **Run `npm install` in backend folder**
4. 🔲 **Add Paystack keys to backend/.env**
5. 🔲 **Set up MongoDB connection**
6. 🔲 **Deploy backend to Render/Railway**
7. 🔲 **Update frontend backendURL with deployed URL**
8. 🔲 **Configure Paystack webhook**
9. 🔲 **Test complete payment flow**

## Support

For issues, check:
- Network tab in browser DevTools (see API calls)
- Backend server console (see error logs)
- Paystack dashboard (verify keys are correct)
- MongoDB connection string (test with MongoDB Compass)

**You've got this!** The hard part is done. Just deploy and configure. 🚀
