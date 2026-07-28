# Hotel Le' Confidentiel

A next-generation digital hospitality experience for Hotel Le' Confidentiel in Arua, Uganda.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Services

Copy the required values into `.env.local`:

- `MONGODB_URI` for application and operational data
- Cloudinary cloud name, API key and API secret for images, video and documents
- `AUTH_SECRET` for session signing

The checked-in `.env.example` documents every required variable without exposing secrets.

After configuring MongoDB, create or update the initial super administrator:

```bash
npm run seed:superadmin
```

The seed is idempotent and hashes the password with bcrypt before it is stored.

## Content provenance

The original Hotel Le' Confidentiel logo, hotel photography, public hotel information and published room rates were collected from the hotel's existing public website on 28 July 2026. Local media under `public/images` is ready to be migrated to Cloudinary; MongoDB models store Cloudinary URLs and public IDs instead of media binaries.

Published rates should be treated as indicative until the hotel connects a live inventory and pricing source.
