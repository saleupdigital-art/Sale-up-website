# Sale Up Digital — Backend (Node.js + Express + PostgreSQL)

Yeh guide mobile (Android) se Render.com par website live karne ke liye hai.

---

## STEP 1: GitHub par code daalna

1. Play Store se **GitHub** app install karo
2. Account banao / login karo (free)
3. New Repository banao:
   - Name: `saleup-website`
   - Public rakho
4. Repository khol kar **Add file → Upload files** se ye files upload karo:
   - `server.js`
   - `package.json`
   - `README.md`
   - `.env.example`
   - Aur ek `public` folder banao usme `index.html` daalo

   (GitHub app mein folder banane ka tareeqa: file upload karte waqt naam `public/index.html` likh do, GitHub khud folder bana dega)

---

## STEP 2: Render.com par PostgreSQL Database banana

1. Phone browser mein `render.com` kholo
2. GitHub se sign up / login karo
3. Dashboard mein **"New +"** → **"PostgreSQL"** select karo
4. Naam do: `saleup-db`
5. Region: kisi bhi (Singapore ya jo qareeb ho) select karo
6. Plan: **Free** select karo
7. **Create Database** dabao
8. 1-2 minute wait karo, phir database ka page khulega
9. Yahan **"Internal Database URL"** ya **"External Database URL"** copy kar lo (baad mein chahiye hoga — Render khud bhi connect kar dega agar same account mein ho)

---

## STEP 3: Web Service banana (asal website)

1. Render dashboard mein **"New +"** → **"Web Service"**
2. Apni GitHub repo `saleup-website` select karo
3. Settings:

| Setting | Value |
|---|---|
| Name | `saleup-digital` |
| Region | wahi jo database ke liye chuna |
| Branch | `main` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | **Free** |

4. Niche **Environment Variables** section mein:
   - Key: `DATABASE_URL`
   - Value: wahi Internal Database URL jo Step 2 mein copy kiya tha
   (Agar dono — database aur web service — same Render account mein hain, Render kabhi khud bhi suggest kar deta hai "Add from saleup-db")

5. **Create Web Service** dabao

---

## STEP 4: Deploy hone ka wait karo

2-5 minute mein Render build karega. Jab "Live" green status dikhe, to upar ek link milega jaisa:

```
https://saleup-digital.onrender.com
```

Yehi link duniya mein kahin se bhi khulega — yehi apne clients/customers ko bhej sakte ho.

---

## Test karna

1. Link kholo browser mein
2. Contact form fill karo, Send Message dabao
3. Green success message dikhna chahiye
4. Check karne ke liye: `https://saleup-digital.onrender.com/api/contact` kholo — saare saved messages JSON mein dikhenge

---

## ⚠️ Free Plan ki 2 important baatein

1. **Web Service free plan** 15 minute tak koi visit na aaye to "sleep" ho jata hai. Agle visitor ko 30-50 second wait karna pad sakta hai jab tak yeh wapas "wake up" ho. Yeh sirf free plan ka mamla hai.
2. **PostgreSQL free database** Render par **90 din** tak free rehta hai, uske baad naya banana padega ya paid plan lena padega. SQLite ke mukable yeh phir bhi zyada permanent aur professional hai jab tak service chal rahi hai.

---

## Local PC par test karne ke liye (optional)

```
npm install
```
`.env` file banao (`.env.example` se copy karo) aur apna local PostgreSQL URL daalo, phir:
```
npm start
```

---

## Files

```
saleup-website/
├── server.js          → Backend logic (Express + PostgreSQL)
├── package.json       → Dependencies
├── .env.example        → Sample environment variable
├── public/
│   └── index.html      → Website (form fix ke sath)
└── README.md
```
