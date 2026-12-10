-- Existing rows receive stable usernames derived from their immutable UUID.
ALTER TABLE "User" ADD COLUMN "username" VARCHAR(64);

UPDATE "User"
SET "username" = 'student_' || REPLACE("id"::text, '-', '')
WHERE "username" IS NULL;

-- Do not silently merge accounts when legacy emails differ only by case.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "User"
    GROUP BY LOWER("email")
    HAVING COUNT(*) > 1
  ) THEN
    RAISE EXCEPTION 'Cannot enforce case-insensitive email uniqueness: duplicate email accounts need manual resolution.';
  END IF;
END $$;

CREATE UNIQUE INDEX "User_username_lower_key" ON "User" (LOWER("username"));
CREATE UNIQUE INDEX "User_email_lower_key" ON "User" (LOWER("email"));
