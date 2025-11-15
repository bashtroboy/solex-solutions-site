# OT Solex Setup Guide

Complete step-by-step guide for setting up and deploying the OT Solex Partner Solutions Platform.

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Firebase Configuration](#firebase-configuration)
3. [Data Migration](#data-migration)
4. [GCP Deployment](#gcp-deployment)
5. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Prerequisites
- Node.js 18+ (check with `node --version`)
- npm or yarn
- Git
- Google Cloud account (free tier available)

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 16
- React 19
- Firebase SDK
- NextAuth.js
- Tailwind CSS

### Step 2: Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env.local
```

You now have a `.env.local` file. Keep this file secure and never commit it to git.

### Step 3: Firebase Setup

#### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project" or select existing project
3. Enable required services:
   - **Firestore Database**: Build → Firestore Database → Create Database
     - Choose production mode
     - Select region (e.g., `us-central1`)
   - **Cloud Storage**: Build → Cloud Storage → Create Bucket
     - Choose same region as Firestore
     - Allow public read access initially (update later for security)

#### Get Your Credentials

1. Go to **Project Settings** (gear icon)
2. Click **General** tab
3. Scroll down and copy these values into `.env.local`:
   - `NEXT_PUBLIC_FIREBASE_API_KEY` → Copy `apiKey`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` → Copy `authDomain`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID` → Copy `projectId`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` → Copy `storageBucket`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` → Copy `messagingSenderId`
   - `NEXT_PUBLIC_FIREBASE_APP_ID` → Copy `appId`

#### Create Service Account (for migrations)

1. In Firebase Console: **Project Settings** → **Service Accounts**
2. Click "Generate New Private Key"
3. Save the JSON file as `firebase-admin-key.json` in your project root
4. Add this to your `.env.local`:
   ```env
   FIREBASE_ADMIN_KEY_PATH=./firebase-admin-key.json
   ```

**IMPORTANT**: Add `firebase-admin-key.json` to `.gitignore` (already done). Never commit this file!

### Step 4: NextAuth Configuration

Add these to `.env.local`:

```env
# Generate a random secret (minimum 32 characters)
# You can use: openssl rand -base64 32
NEXTAUTH_SECRET=your_generated_secret_here

# Your development URL
NEXTAUTH_URL=http://localhost:3000

# Admin email(s) with access to admin panel (comma-separated)
ADMIN_EMAILS=admin@example.com

# Admin password for credential login (set something secure)
ADMIN_PASSWORD=your_secure_password_here
```

### Step 5: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

#### Test the Setup

- **Public Site**: Navigate to `/` , `/products`, `/companies`
- **Admin Login**: Go to `/admin` (should redirect to login page)
  - Use email from `ADMIN_EMAILS` and `ADMIN_PASSWORD` to log in

---

## Data Migration

### Overview

The migration script reads from the seed.json file and imports all companies and products into Firestore.

### Before Migration

Ensure:
1. Firestore is enabled and accessible
2. `firebase-admin-key.json` exists in project root
3. `FIREBASE_ADMIN_KEY_PATH` is set in `.env.local`
4. Seed file exists at one of these paths:
   - `./data/seed.json` (if you copied the seed file)
   - `../solex-products-catalog/data/seed.json` (default location)

### Run Migration

```bash
npm run migrate
```

Expected output:
```
Starting migration...

Migrating companies...
✓ Created company: Cad-Capture (abc123xyz)
✓ Created company: Cassia (def456uvw)
... (6 more companies)

Migrating products...
✓ Created product: Asset Navigation (prod001)
... (21 more products)

✅ Migration completed successfully!

Summary:
  Companies: 8
  Products: 22
```

### Verify Migration

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Navigate to **Firestore Database**
4. You should see:
   - `companies` collection with 8 documents
   - `products` collection with 22 documents
5. Try browsing `/products` on your dev site to see the data

### Troubleshooting Migration

**"FIREBASE_ADMIN_KEY_PATH environment variable is required"**
- Ensure `.env.local` has `FIREBASE_ADMIN_KEY_PATH=./firebase-admin-key.json`

**"seed.json not found"**
- Copy seed file to `./data/seed.json`, or
- Update path in script to match your actual location

**"Permission denied" errors**
- Verify `firebase-admin-key.json` has correct permissions
- Check that service account has Editor role in GCP

---

## GCP Deployment

### Prerequisites

- GCP Project with billing enabled
- `gcloud` CLI installed (`gcloud --version`)
- Docker installed (`docker --version`)
- Authenticated with GCP: `gcloud auth login`

### Step 1: Configure GCP Project

```bash
# Set your project ID
gcloud config set project YOUR_PROJECT_ID

# Enable required APIs
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
gcloud services enable artifactregistry.googleapis.com
```

### Step 2: Prepare Production Secrets

Create a `.env.production.local` file with production values:

```env
# Firebase (same as development)
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

# NextAuth (use strong values for production)
NEXTAUTH_SECRET=generate_strong_secret_with_openssl_rand_-base64_32
NEXTAUTH_URL=https://yourdomain.com

# Admin access
ADMIN_EMAILS=admin@yourdomain.com
ADMIN_PASSWORD=your_strong_admin_password
```

### Step 3: Build and Test Docker Image

```bash
# Build the Docker image
docker build -t solex-solutions-site:latest .

# Test locally (optional)
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_FIREBASE_API_KEY=xxx \
  -e NEXTAUTH_SECRET=your_secret \
  solex-solutions-site:latest
```

### Step 4: Push to Container Registry

Option A: Using Artifact Registry (recommended)

```bash
# Configure Docker for Artifact Registry
gcloud auth configure-docker us-central1-docker.pkg.dev

# Tag image
docker tag solex-solutions-site:latest \
  us-central1-docker.pkg.dev/YOUR_PROJECT_ID/solex/solex-solutions-site:latest

# Push image
docker push us-central1-docker.pkg.dev/YOUR_PROJECT_ID/solex/solex-solutions-site:latest
```

Option B: Using Container Registry (legacy)

```bash
# Tag image
docker tag solex-solutions-site:latest \
  gcr.io/YOUR_PROJECT_ID/solex-solutions-site:latest

# Push image
docker push gcr.io/YOUR_PROJECT_ID/solex-solutions-site:latest
```

### Step 5: Deploy to Cloud Run

Using Artifact Registry:

```bash
gcloud run deploy solex-solutions-site \
  --image us-central1-docker.pkg.dev/YOUR_PROJECT_ID/solex/solex-solutions-site:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NEXT_PUBLIC_FIREBASE_API_KEY=xxx,\
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx,\
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx,\
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx,\
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx,\
NEXT_PUBLIC_FIREBASE_APP_ID=xxx,\
NEXTAUTH_SECRET=your_secret,\
NEXTAUTH_URL=https://yourdomain.com,\
ADMIN_EMAILS=admin@yourdomain.com,\
ADMIN_PASSWORD=your_password \
  --memory 512Mi \
  --cpu 1 \
  --timeout 3600 \
  --max-instances 100
```

### Step 6: Set Custom Domain (Optional)

1. In Cloud Run console, select your service
2. Click "Manage Custom Domains"
3. Add your domain
4. Update DNS records as instructed by Google
5. SSL certificate is auto-provisioned

### Step 7: Verify Deployment

```bash
# Get service URL
gcloud run services describe solex-solutions-site \
  --region us-central1 \
  --format='value(status.url)'

# Test the service
curl https://your-cloud-run-url/api/health
```

---

## Troubleshooting

### Local Development

**"Module not found" errors**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

**Firestore connection errors**
- Verify `.env.local` has correct Firebase credentials
- Check Firestore is enabled in Firebase Console
- Ensure Firestore rules allow reads/writes (development mode)

**NextAuth login not working**
- Verify `NEXTAUTH_SECRET` is set (minimum 32 characters)
- Check `ADMIN_EMAILS` includes your email
- Clear browser cookies and try again

### Migration Issues

**Port already in use**
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

**Firestore quota exceeded**
- Check project quota in GCP Console
- Free tier has limits; upgrade if needed

### Deployment Issues

**Docker build fails**
```bash
# Check Node version in Dockerfile
# Ensure all dependencies are installed
docker build --progress=plain -t solex-solutions-site:latest .
```

**Cloud Run deployment fails**
```bash
# Check service account permissions
# Ensure APIs are enabled:
gcloud services list --enabled

# View deployment logs
gcloud run services logs read solex-solutions-site --region us-central1
```

**Environment variables not working**
- Use `--set-env-vars` flag in deployment command
- Or set in Cloud Run Console > Select Service > Edit > Connections
- Restart service after updating

---

## Next Steps

After successful setup:

1. **Customize Branding**
   - Update colors in `tailwind.config.ts`
   - Modify Header/Footer components

2. **Complete Admin Features**
   - Add company creation form (`app/admin/companies/new/page.tsx`)
   - Add product creation form (`app/admin/products/new/page.tsx`)
   - Implement file upload to Cloud Storage

3. **Add More Features**
   - Categories/tags for products
   - Search and faceted filtering
   - Product reviews/ratings
   - Newsletter integration

4. **Monitor Production**
   - Set up Cloud Logging
   - Configure alerts
   - Monitor Firestore usage
   - Track Cloud Run costs

---

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Firebase Docs**: https://firebase.google.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **GCP Cloud Run**: https://cloud.google.com/run/docs
- **NextAuth.js**: https://next-auth.js.org/

---

## Security Checklist

- [ ] Never commit `.env.local` or `firebase-admin-key.json`
- [ ] Use strong `NEXTAUTH_SECRET` (32+ characters)
- [ ] Use HTTPS in production (`NEXTAUTH_URL`)
- [ ] Update Cloud Storage CORS and access rules
- [ ] Configure Firestore security rules for production
- [ ] Enable Cloud Audit Logging
- [ ] Regularly update dependencies: `npm audit`
- [ ] Use strong admin password
- [ ] Rotate admin credentials periodically
