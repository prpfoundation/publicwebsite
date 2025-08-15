# _ngo_

A full-stack application for managing NGO content and donations. The codebase
combines a React frontend built with Vite and an Express backend powered by
Drizzle ORM.

## Project structure

```
.
├── README.md              # Project documentation
└── backend/               # Node.js application source
    ├── src/               # React UI and client-side logic
    ├── public/            # Static assets served by Vite
    ├── plugins/           # Custom Vite plugins
    ├── tools/             # Build and utility scripts
    ├── server.js          # Express server entry point
    ├── dev.js             # Development server helper
    ├── index.html         # HTML entry for the frontend
    ├── package.json       # npm scripts and dependencies
    ├── tailwind.config.js # Tailwind CSS configuration
    └── ...                # Other configuration files
```

## Deployment

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment**
   Create a `.env` file in `backend` with required values:
   ```env
   DATABASE_URL=
   JWT_SECRET=secret
   PORT=3000
   ```

3. **Database setup**
   ```bash
   npm run migrate   # push schema to the database
   npm run seed      # populate initial data (optional)
   ```

4. **Build and start**
   ```bash
   npm run build     # compile the frontend
   npm run start     # launch the Express server
   ```

During development you can use:
```bash
npm run dev        # run Vite dev server with backend
npm run preview    # preview the built site
```

The application will be available at `http://localhost:PORT` where `PORT`
matches the value in your `.env` file.

## API Endpoints

- `POST /api/signup` – Register a new user (role `user`). Body: `{ firstName, lastName, email, password }`. Returns `{ role, redirect }`.
- `POST /api/login` – Authenticate an existing user. Body: `{ email, password }`. Returns `{ role, redirect }`.

