# Quick Start Guide - OT Solex

Get the app running locally in 5 minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up Firebase

### Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create new project "OT Solex"
3. Enable **Firestore Database** (Production mode, pick region)
4. Enable **Cloud Storage** (same region)

### Get Credentials
1. Project Settings → General tab
2. Copy `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`
3. Create `firebase-admin-key.json`:
   - Project Settings → Service Accounts
   - Click "Generate New Private Key"
   - Save as `firebase-admin-key.json` in project root

## 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:
- Firebase credentials (from step 2)
- Generate `NEXTAUTH_SECRET`: `openssl rand -base64 32`
- Set `ADMIN_EMAILS=your-email@example.com`
- Set `ADMIN_PASSWORD=something-secure`

## 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 5. Import Sample Data (Optional)

```bash
npm run migrate
```

This imports 8 companies and 22 products from the seed file.

## 6. Access Admin Panel

Go to http://localhost:3000/admin
- Login with your email and password
- Browse companies and products

---

## Next Steps

- **Customize**: Edit `tailwind.config.ts` for colors
- **Add Forms**: Create company/product creation forms
- **Upload**: Implement file upload to Cloud Storage
- **Deploy**: Follow SETUP.md for GCP deployment

---

## Troubleshooting

**Firestore connection error?**
- Check `.env.local` Firebase credentials
- Verify Firestore is enabled in Firebase Console

**Login not working?**
- Verify `NEXTAUTH_SECRET` is set (min 32 chars)
- Check email is in `ADMIN_EMAILS`
- Clear browser cookies

**Data migration failed?**
- Ensure `firebase-admin-key.json` exists
- Check `FIREBASE_ADMIN_KEY_PATH` in `.env.local`

---

See [SETUP.md](./SETUP.md) for detailed instructions and deployment guide.
