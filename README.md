# OT Solex Partner Solutions Platform

A consolidated, single Next.js application for showcasing OpenText partner products and services with integrated Firestore database, media galleries, and admin management.

## Features

- **Public Showcase**: Browse partners, products, and services
- **Enhanced Partner Profiles**: Rich company pages with social links, websites, and media
- **Product Galleries**: Multi-image and video support for each product
- **Admin Dashboard**: Manage companies, products, and content
- **Authentication**: NextAuth.js with Google OAuth and admin-only access
- **Cloud-Native**: Built for deployment on GCP Cloud Run
- **Responsive Design**: Mobile-first Tailwind CSS styling
- **Data Persistence**: Google Cloud Firestore for reliable data storage
- **File Upload**: Google Cloud Storage integration for images and media

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Database**: Google Cloud Firestore
- **Storage**: Google Cloud Storage
- **Authentication**: NextAuth.js
- **Hosting**: GCP Cloud Run

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn
- Google Cloud Project with:
  - Firestore enabled
  - Cloud Storage bucket created
  - Service account with appropriate permissions

### 1. Clone and Install

```bash
npm install
```

### 2. Firebase Configuration

#### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or use existing
3. Enable Firestore Database
4. Create Cloud Storage bucket
5. Create service account (Project Settings > Service Accounts > Generate new private key)

#### Set Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your Firebase credentials:

```env
# From Firebase Console > Project Settings
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

# NextAuth
NEXTAUTH_SECRET=your_random_secret_min_32_chars
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (optional, for login)
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx

# Admin Emails (comma-separated)
ADMIN_EMAILS=admin@example.com,admin2@example.com

# Admin password
ADMIN_PASSWORD=your_admin_password

# Firebase Admin (for migrations)
FIREBASE_ADMIN_KEY_PATH=./firebase-admin-key.json
```

#### Download Firebase Admin Key

1. Firebase Console > Project Settings > Service Accounts
2. Click "Generate new private key"
3. Save as `firebase-admin-key.json` in project root
4. Add to `.gitignore` (already included)

### 3. Data Migration

Import existing data from seed.json:

```bash
npm run migrate
```

This will:
- Create Firestore collections (companies, products, media)
- Import all 8 companies and 22 products
- Generate URL-friendly slugs
- Parse value propositions, supported products, and customer lists

### 4. Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

#### Public Pages Available
- `/` - Homepage
- `/products` - Product listing and search
- `/products/[slug]` - Product detail
- `/companies` - Company listing
- `/companies/[slug]` - Company profile

#### Admin Pages (Protected)
- `/admin` - Dashboard (login required)
- `/admin/companies` - Manage companies
- `/admin/products` - Manage products

### 5. Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
solex-solutions-site/
├── app/
│   ├── (public)/          # Public routes
│   ├── admin/             # Protected admin routes
│   ├── api/               # API routes and auth
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── layout/            # Header, Footer
│   ├── ui/                # Reusable UI components
│   └── forms/             # Admin forms
├── lib/
│   ├── firebase.ts        # Firebase client
│   ├── firestore.ts       # Firestore operations
│   ├── auth.ts            # NextAuth config
│   └── utils.ts           # Helper functions
├── scripts/
│   └── migrate.ts         # Data migration script
├── public/                # Static assets
├── .env.example           # Environment template
└── README.md              # This file
```

## Deployment to GCP

### Prerequisites
- GCP Project with Cloud Run enabled
- Docker installed locally
- `gcloud` CLI configured

### Steps

1. **Build Docker Image**
   ```bash
   docker build -t solex-solutions-site .
   ```

2. **Push to Container Registry**
   ```bash
   docker tag solex-solutions-site gcr.io/YOUR_PROJECT_ID/solex-solutions-site
   docker push gcr.io/YOUR_PROJECT_ID/solex-solutions-site
   ```

3. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy solex-solutions-site \
     --image gcr.io/YOUR_PROJECT_ID/solex-solutions-site \
     --platform managed \
     --region us-central1 \
     --set-env-vars "NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx,..." \
     --allow-unauthenticated
   ```

4. **Set Custom Domain**
   - Cloud Run > Services > solex-solutions-site > Manage Custom Domains
   - Add your domain and complete DNS verification

## API Routes

### Companies
- `GET /api/companies` - List all companies
- `GET /api/companies/[id]` - Get company details
- `POST /api/companies` - Create company (admin)
- `PUT /api/companies/[id]` - Update company (admin)
- `DELETE /api/companies/[id]` - Delete company (admin)

### Products
- `GET /api/products` - List published products
- `GET /api/products/[id]` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Upload
- `POST /api/upload` - Upload image to Cloud Storage (admin)

## Firestore Schema

### Companies Collection
```typescript
{
  slug: string              // URL-friendly identifier
  name: string             // Company name
  description: string      // Company description
  logo_url?: string        // Cloud Storage URL
  website_url?: string
  linkedin?: string
  twitter?: string
  youtube?: string
  contact_email?: string
  contact_phone?: string
  founded_year?: number
  headquarters?: string
  created_at: timestamp
  updated_at: timestamp
}
```

### Products Collection
```typescript
{
  slug: string                    // URL-friendly identifier
  company_id: string             // Reference to company
  company_name: string           // Denormalized for queries
  name: string
  tagline: string
  description: string
  value_propositions: string[]   // Parsed array
  supported_products: string[]   // Parsed array
  pricing_model: string
  customers: string[]
  contact_person?: string
  contact_email?: string
  contact_phone?: string
  images: string[]               // Cloud Storage URLs
  video_url?: string            // YouTube/Vimeo embed URL
  featured_image?: string
  categories: string[]
  status: 'draft' | 'published'
  created_at: timestamp
  updated_at: timestamp
}
```

## Development Notes

### Adding a New Feature

1. **Database Changes**: Update Firestore schema in `lib/firestore.ts`
2. **API Endpoints**: Add to `app/api/` routes
3. **UI Components**: Create in `components/`
4. **Pages**: Add to `app/` with (public) or admin routes
5. **Tests**: Add test files alongside components

### Admin Authentication

The application uses two auth methods:

1. **Google OAuth**: For easy login (recommended)
   - Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - Users with emails in `ADMIN_EMAILS` get admin access

2. **Credentials**: For backup/development
   - Email must be in `ADMIN_EMAILS`
   - Password must match `ADMIN_PASSWORD`

### File Upload

Images are stored in Cloud Storage with public access. The app handles:

- Image validation (JPEG, PNG, GIF, WebP, SVG)
- File size limits (5MB default)
- Automatic resizing via Next.js Image component
- Signed URLs for secure access

## Troubleshooting

### Migration Script Fails
- Ensure `firebase-admin-key.json` exists
- Check `FIREBASE_ADMIN_KEY_PATH` environment variable
- Verify Firestore is enabled in your GCP project

### Images Not Loading
- Check Cloud Storage bucket permissions
- Verify bucket is public or URLs are signed
- Check CORS configuration

### Admin Login Not Working
- Verify email is in `ADMIN_EMAILS`
- Check `NEXTAUTH_SECRET` is set (min 32 chars)
- Clear browser cookies and try again

### Firestore Connection Issues
- Verify Firebase configuration in `.env.local`
- Check project ID matches Firestore project
- Ensure Firestore is not in production mode with restricted rules

## Support & Contributions

For issues or questions, please refer to:
- Firebase Documentation: https://firebase.google.com/docs
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs

## License

Private - OT Solex Partner Program
