# Vansh Media - Social Media Agency Website

## STEP 1 — MongoDB Atlas (Free Database)
1. Go to https://mongodb.com/atlas → Create free account
2. Build a Database → Choose FREE M0
3. Set username & password
4. Network Access → Add IP → 0.0.0.0/0 (Allow from anywhere)
5. Connect → Get connection string:
   `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/vanshmedia`

## STEP 2 — Upload to GitHub
```bash
git init
git add .
git commit -m "Vansh Media Website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vansh-media.git
git push -u origin main
```

## STEP 3 — Deploy on Render
1. render.com → Sign up with GitHub
2. New + → Web Service → Select vansh-media repo
3. Build Command: npm install
4. Start Command: npm start
5. Environment Variables:
   - MONGODB_URI = your MongoDB string
   - SESSION_SECRET = VanshMedia2024Key
   - RENDER_URL = https://vansh-media.onrender.com
6. Create Web Service → Wait 3-5 min

## STEP 4 — Create Super Admin
Visit: https://vansh-media.onrender.com/auth/setup
- Email: superadmin@vanshmedia.com
- Password: VanshMedia@2024
