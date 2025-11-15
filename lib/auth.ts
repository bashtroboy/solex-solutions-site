import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import { db } from './firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'

// Admin emails allowed to access the admin panel
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim()).filter(Boolean)

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
    CredentialsProvider({
      name: 'Admin Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Check if email is in admin list
        if (!ADMIN_EMAILS.includes(credentials.email)) {
          return null
        }

        // In production, verify password against database
        // For now, we'll just check if password matches an environment variable
        if (credentials.password !== process.env.ADMIN_PASSWORD) {
          return null
        }

        return {
          id: credentials.email,
          email: credentials.email,
          name: credentials.email,
          role: 'admin',
        }
      },
    }),
  ],
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.role = ADMIN_EMAILS.includes(user.email || '') ? 'admin' : 'user'
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = (token.role as string) || 'user'
        session.user.email = token.email as string
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
