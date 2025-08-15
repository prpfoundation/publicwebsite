CREATE TYPE "order_status" AS ENUM ('pending','processing','fulfilled','canceled');

CREATE TABLE "profiles" (
  "id" serial PRIMARY KEY,
  "user_id" integer NOT NULL UNIQUE REFERENCES "users"("id"),
  "full_name" text,
  "phone" text,
  "address" text,
  "avatar_url" text,
  "created_at" timestamp DEFAULT now(),
  "updated_at" timestamp DEFAULT now()
);

ALTER TABLE "orders"
  ALTER COLUMN "status" TYPE "order_status" USING "status"::"order_status",
  ALTER COLUMN "status" SET DEFAULT 'pending';

ALTER TABLE "orders" ADD COLUMN "worker_id" integer REFERENCES "users"("id");
