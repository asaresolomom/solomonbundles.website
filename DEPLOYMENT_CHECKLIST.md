# MTN UP2U Bundle Store - Deployment Checklist

## ✅ Frontend Setup (Already Done)
- [x] index.html - Main interface
- [x] index.js - Bundle logic
- [x] style.css - MTN branding styling
- [x] js/payment.js - Paystack integration with backend connection

## 🔲 Backend Deployment Checklist

### Phase 1: Local Testing
- [ ] **Install Node.js** from https://nodejs.org (LTS version)
- [ ] **Navigate to backend folder**: `cd backend`
- [ ] **Install dependencies**: `npm i @paystack/inline-js`
- [ ] **Get Paystack Keys**:
  - [ ] Go to https://paystack.com/settings/api-keys-webhooks
  - [ ] Copy `pk_live_ae6e4053a84a33d802ef561a3e62af667f69231e` (sk_live_...)
  - [ ] Copy `pk_live_ae6e4053a84a33d802ef561a3e62af667f69231e` (pk_live_...)
  - [ ] Keep them safe!
- [ ] **Create `.env` file** in `/backend` folder with:
  ```
  PAYSTACK_SECRET_KEY=sk_live_YOUR_KEY_HERE
  PAYSTACK_PUBLIC_KEY=pk_live_YOUR_KEY_HERE
  MONGODB_URI=mongodb://localhost:27017/mtn-bundles
  FRONTEND_URL=http://localhost:5500
  PORT=3000
  WEBHOOK_SECRET=test_webhook
  ```
- [ ] **Install MongoDB** (if testing locally):
  - https://www.mongodb.com/try/download/community
  - Start MongoDB service
- [ ] **Run backend locally**: `npm i @paystack/inline-js`
  - Should see ✅ messages in console
- [ ] **Update frontend** `js/payment.js` (line 11):
  ```javascript
  this.backendURL = 'http://localhost:3000';
  ```
- [ ] **Test locally**:
  - [ ] Serve frontend with Live Server
  - [ ] Try payment with test phone: 0501234567
  - [ ] Check browser console for success messages
  - [ ] Verify transaction appears in console logs

### Phase 2: Cloud Deployment

#### Option A: Deploy to Render.com (Recommended)
- [ ] Create GitHub account if needed
- [ ] Push your code to GitHub:
  ```
  git init
  git add .
  git commit -m "MTN Bundle Store"
  git push origin main
  ```
- [ ] Go to https://render.com/
- [ ] Click "New" → "Web Service"
- [ ] Connect GitHub (authorize & select repo)
- [ ] **Settings**:
  - Name: `mtn-bundle-store`
  - Environment: `Node`
  - Build command: `npm i @paystack/inline-js`
  - Start command: `node backend/server.js`
  - Confirm Deploy
- [ ] **Add Environment Variables** (in Render dashboard):
  - [ ] PAYSTACK_SECRET_KEY
  - [ ] PAYSTACK_PUBLIC_KEY
  - [ ] MONGODB_URI (from Atlas)
  - [ ] FRONTEND_URL (your frontend domain)
  - [ ] PORT=3000
- [ ] Wait for deployment (2-3 minutes)
- [ ] Copy your Render URL (e.g., `https://mtn-bundle.onrender.com`)
- [ ] Test health endpoint: `GET https://mtn-bundle.onrender.com/api/health`

#### Option B: Deploy to Railway.app
- [ ] Go to https://railway.app/
- [ ] New Project → Deploy from GitHub
- [ ] Select repo and branch
- [ ] Add environment variables same as above
- [ ] Deploy

### Phase 3: Database Setup

**Option 1: Local MongoDB** (for testing)
- [ ] Install MongoDB Community Edition
- [ ] Start service: `mongodb`
- [ ] Connection string: `mongodb://localhost:27017/mtn-bundles`

**Option 2: MongoDB Atlas** (cloud - recommended for production)
- [ ] Sign up at https://www.mongodb.com/cloud/atlas
- [ ] Create free cluster
- [ ] *Get connection string:*
  ```
  mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mtn-bundles
  ```
- [ ] Add to `.env`: `MONGODB_URI=mongodb+srv://...`
- [ ] Whitelist your IP in Atlas dashboard

### Phase 4: Update Frontend Configuration
- [ ] Update `js/payment.js` line 11 with deployed backend URL:
  ```javascript
  this.backendURL = 'https://your-render-url.onrender.com'; // Your deployed URL
  ```
- [ ] Also update Paystack public key in `js/payment.js` if using different keys

### Phase 5: Configure Paystack Webhooks
- [ ] Go to https://paystack.com/settings/developers/api-keys-webhooks
- [ ] Find "Webhooks" section
- [ ] Add webhook URL:
  ```
  https://your-backend-url/api/webhooks/paystack
  ```
  (Replace with your Render/Railway URL)
- [ ] Select events to listen for: `charge.complete`
- [ ] Click "Add Webhook"
- [ ] Test: Click "Send Test Event" - should see 200 response

## 🧪 Testing After Deployment

### Test 1: Health Check
```
curl https://your-backend-url/api/health
```
Expected response: `{"status": "✅ Server running"}`

### Test 2: Get All Transactions
```
curl https://your-backend-url/api/transactions
```
Should return JSON with transaction data

### Test 3: Complete Payment Flow
1. Open your frontend (index.html served on web)
2. Select a bundle (e.g., "MTN Basic" - 2GB for ₵8.50)
3. Click "Buy Now"
4. Enter phone: `0501234567`
5. Complete payment in Paystack popup
6. Should see success message
7. Check backend: `GET /api/transactions/phone/0501234567`
8. Should show your transaction

### Test 4: Webhook Verification
1. In Paystack dashboard, send test webhook
2. Check backend server logs
3. Should see transaction marked as verified

## 📊 Monitor Backend

### View All Transactions
```
curl https://your-backend-url/api/transactions
```

### Get Customer History
```
curl https://your-backend-url/api/transactions/phone/0501234567
```

### Get Single Transaction
```
curl https://your-backend-url/api/transactions/[TRANSACTION_ID]
```

## 🚨 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Backend not responding" | 1. Check Render/Railway logs<br>2. Verify `.env` variables<br>3. Test health endpoint |
| "CORS error" | Backend URL might be wrong in `js/payment.js`<br>Update to full URL not localhost |
| "MongoDB connection failed" | 1. Check connection string<br>2. Verify IP whitelist in Atlas<br>3. Test locally first |
| "Paystack key rejected" | 1. Verify you used SECRET_KEY in backend<br>2. No extra spaces in keys<br>3. Make sure keys are for correct account |
| "Webhook not triggering" | 1. Webhook URL must be public (not localhost)<br>2. Check webhook URL in Paystack dashboard<br>3. Verify backend is running |

## 📝 Important Notes

1. **Never share .env file** - it contains secret keys
2. **Keep Paystack keys private** - regenerate if accidentally exposed
3. **Test with small amounts first** - use ₵4.60 test transaction
4. **Backup MongoDB** - set up automatic backups in Atlas
5. **Monitor transactions** - check backend logs regularly
6. **Update phone number** - WhatsApp button needs your actual number (in index.html)

## 🎯 Next Steps After Deployment

1. ✅ Backend running on cloud
2. ✅ Frontend pointing to cloud backend
3. ✅ Database storing transactions
4. ✅ Webhooks verified working
5. 🔲 Switch to live Paystack keys (when ready)
6. 🔲 Add SMS automation for bundle delivery
7. 🔲 Create admin dashboard to manage orders
8. 🔲 Add customer notifications via WhatsApp

---

**Deployment Status**: Ready for production ✨

Need help? Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.
