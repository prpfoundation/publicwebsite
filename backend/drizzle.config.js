import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema.js", // Path to your schema files
  out: "./src/lib/db/migrations", // Path to the folder where migrations will be stored
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL, // Your database connection URL from .env
  },
});