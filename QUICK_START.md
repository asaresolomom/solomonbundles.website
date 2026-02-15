# ⚡ QUICK START - Run Your MTN Bundle Store NOW

## 🎯 In 3 Steps

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Create `.env` File in Backend Folder
Copy this into `backend/.env`:

```
# Get these from https://paystack.com/settings/api-keys-webhooks
PAYSTACK_PUBLIC_KEY=pk_live_ae6e4053a84a33d802ef561a3e62af667f69231e
PAYSTACK_SECRET_KEY=sk_live_YOUR_SECRET_KEY_HERE

# Database
MONGODB_URI=mongodb://localhost:27017/mtn-bundles

# Server
PORT=3000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Step 3: Start Server
```bash
npm run dev
```

✅ **DONE!** Open: **http://localhost:3000**

---

## 🧪 Test It

1. **Open browser** → http://localhost:3000
2. **Click a bundle** (e.g., "MTN Basic - 2GB")
3. **Enter phone** (e.g., `0501234567`)
4. **Click "Buy Now"**
5. **Complete Paystack payment**
6. **See success message!** ✅

---

## 📊 Check Transactions

Open in browser:
```
http://localhost:3000/api/transactions
```

You'll see all transactions with stats (total, success rate, revenue, etc.)

---

## 🚀 Deploy to Production (5 minutes)

When ready to go live:

1. Go to https://render.com
2. New Web Service → Connect GitHub
3. Build: `npm install`
4. Start: `node backend/server.js`
5. Add `.env` variables
6. Deploy!

Your live URL: **https://your-app-name.onrender.com**

---

## 📁 What You Have

```
data bundles/
├── index.html              ← Customer interface
├── index.js                ← Bundle logic
├── style.css               ← Styling (MTN branding)
├── js/payment.js           ← Payment processing
└── backend/
    ├── server.js           ← API server
    ├── package.json        ← Dependencies
    ├── .env                ← Configuration (create this)
    └── README.md           ← Full documentation
```

---

## 🔑 Important Files

- **SETUP_GUIDE.md** - Complete setup instructions
- **DEPLOYMENT_CHECKLIST.md** - Step-by-step deployment  
- **INTEGRATION_COMPLETE.md** - How files are connected
- **backend/README.md** - Full backend documentation

---

## ⚠️ Common Issues

**"Cannot connect to MongoDB"**
→ Is MongoDB installed and running? Or update MONGODB_URI to cloud version

**"Paystack key error"**
→ Make sure you used SECRET_KEY in backend/.env, not PUBLIC_KEY

**"Port 3000 in use"**
→ Change PORT in .env or kill process: `lsof -ti :3000 | xargs kill -9`

**"Frontend not loading"**
→ Check console for errors. Backend must be running.

---

## 📞 Need Help?

1. Check error messages in console
2. Read `backend/README.md` for detailed API docs
3. Verify all `.env` variables are set
4. Test health endpoint: `http://localhost:3000/api/health`

---

**Status**: ✅ Ready to run!

**Next**: `cd backend && npm install && npm run dev`

🎉
