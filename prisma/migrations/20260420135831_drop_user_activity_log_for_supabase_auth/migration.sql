-- Drop tables that depended on Supabase Auth replacing Prisma User
DROP TABLE IF EXISTS "ActivityLog";

DROP TABLE IF EXISTS "User";

DROP TYPE IF EXISTS "Role";
