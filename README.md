# Lauren Portfolio — Full Stack MERN Project

Yeh aapke React (Vite + Tailwind) portfolio ko ek **full MERN stack app** bana deta hai, jismein admin panel se Hero, About, Services, Testimonials, Content Images, aur Videos — sab kuch add/edit/delete kiya ja sakta hai.

## 📁 Project Structure

```
project/
  backend/        → Express + MongoDB API
  client/         → Aapka React (Vite + Tailwind) frontend + Admin Panel
```

---

## 1️⃣ Apna existing React code copy karein

`client/` folder mein aapki React app ka basic setup (Vite config, tailwind config, index.html, package.json) already exist karna chahiye — vahi jo aapne bheja tha. Neeche diye gaye steps follow karein:

1. Apne **purane Vite project** (jo aapne pehle banaya tha) ka poora folder copy karein `client/` mein — yaani `vite.config.js`, `tailwind.config.js` (agar hai), `index.html`, `package.json`, `public/` (images/videos jaise profile.jpeg, vlog.mp4 wagera) — sab kuch.
2. Phir humare naye files inko **overwrite/add** karengi:
   - `src/main.jsx` ✅ (naya — Router add kiya gaya hai)
   - `src/App.jsx` ✅ (naya — Admin routes add kiye gaye hain)
   - `src/api/api.js` ✅ (naya — backend se baat karne ke liye)
   - `src/admin/*` ✅ (naya — poora admin panel)
   - `src/components/Hero.jsx`, `About.jsx`, `Services.jsx`, `Content.jsx`, `Beauty.jsx`, `Travel.jsx`, `Contact.jsx` ✅ (updated — API se data fetch karte hain)
   - `src/components/Navbar.jsx`, `Why.jsx` — yeh apne original wale hi rakhein (unmein koi change nahi kiya, static hi theek hain)

3. `src/styles/globals.css` aur `src/index.css` apni asal files hi rakhein.

## 2️⃣ Client dependencies install karein

`client/` folder mein yeh naye packages chahiye honge:

```bash
cd client
npm install axios react-router-dom react-icons
```

Phir `.env.example` ko `.env` mein rename karke rakh dein (default value theek hai local development ke liye):

```bash
cp .env.example .env
```

## 3️⃣ Backend setup karein

```bash
cd backend
npm install
cp .env.example .env
```

Ab `.env` file open karke yeh values apni MongoDB Atlas se replace karein:

```
MONGO_URI=<apka MongoDB Atlas connection string>
JWT_SECRET=<koi bhi lamba random string>
ADMIN_EMAIL=<jis email se aap admin panel login karna chahte hain>
ADMIN_PASSWORD=<apna chosen password>
```

> **MongoDB Atlas free hai** — agar account nahi hai to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) par free cluster bana sakte hain (5 min lagenge). Connection string "Connect → Drivers" se milega.

Backend start karein:

```bash
npm run dev
```

Pehli dafa run hone par yeh automatically ek admin account bana dega (`.env` mein diye gaye email/password se) — koi separate seed script chalane ki zaroorat nahi.

## 4️⃣ Client start karein

```bash
cd client
npm run dev
```

Ab aapki site `http://localhost:5173` par chalegi, aur admin panel yahan milega:

```
http://localhost:5173/admin/login
```

Login karne ke liye wahi email/password use karein jo aapne backend `.env` mein set kiya tha.

## 5️⃣ Admin panel se pehli baar data add karein

Shuru mein Services, Testimonials, Content Images aur Videos **khaali** honge (koi static data nahi hai) — kyunke ab sab kuch database se aa raha hai. Admin panel se:

1. **Hero** → apna naam aur profile photo set karein
2. **About** → bio text, location, socials set karein
3. **Services** → apne 6 services add karein (jo aapke purane code mein thay)
4. **Testimonials** → client reviews add karein
5. **Content Images** → gallery photos upload karein
6. **Videos** → beauty aur travel category ke videos upload karein (category dropdown se select karein)

Har cheez turant frontend par reflect ho jayegi kyunke woh sab API se live fetch hoti hai.

## 6️⃣ Deployment (jab ready ho)

- **Backend**: Render, Railway, ya Fly.io par deploy kar sakte hain (free tiers available)
- **Frontend**: Vercel ya Netlify
- **Database**: MongoDB Atlas (already cloud-hosted)
- Deploy karte waqt `client/.env` mein `VITE_API_URL` ko apne live backend URL se update karna na bhulein
- Backend `.env` mein `CLIENT_URL` ko apne live frontend URL se update karein (CORS ke liye)

## 📝 Notes

- File uploads abhi backend server ke `uploads/` folder mein locally store hote hain. Production deployment ke liye (Render jaisi services par disk persist nahi hoti), behtar hoga ke **Cloudinary** ya **AWS S3** use karein — agar chahen to main woh integration bhi bana sakta hoon.
- Contact form submissions admin panel ke "Messages" section mein dikhengi.
