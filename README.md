# Private Photo Site

A private Next.js + Supabase photo site for two people.

## Features
- private login
- admin-only uploads
- viewer-only gallery access
- private Supabase storage

## Setup
1. Copy `.env.local.example` to `.env.local`
2. Add your Supabase URL and anon key
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run:
   ```bash
   npm run dev
   ```

## Supabase notes
Create:
- a private bucket named `photos`
- a `profiles` table with roles: `admin`, `viewer`
- a `photos` table
- RLS policies to restrict access

## Accounts
- your account = `admin`
- your girlfriend's account = `viewer`
