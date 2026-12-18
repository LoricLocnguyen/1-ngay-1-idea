-- Auth.js (NextAuth) adapter tables
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");
CREATE INDEX "Account_userId_idx" ON "Account"("userId");
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");
CREATE INDEX "Session_userId_idx" ON "Session"("userId");
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");
CREATE UNIQUE INDEX "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Legacy shared profile owner. Existing data keeps userId = 'default'.
-- The first Google sign-in claims it (see src/lib/authService.ts) and deletes this row.
INSERT INTO "User" ("id", "name", "email", "createdAt")
VALUES ('default', 'Hồ sơ dùng chung cũ', NULL, CURRENT_TIMESTAMP);

-- UserProfile: primary key becomes userId (rename keeps existing 'default' row)
ALTER TABLE "UserProfile" RENAME COLUMN "id" TO "userId";
ALTER TABLE "UserProfile" ALTER COLUMN "userId" DROP DEFAULT;
ALTER TABLE "UserProfile" ADD CONSTRAINT "UserProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- UserSettings: primary key becomes userId (rename keeps existing 'default' row)
ALTER TABLE "UserSettings" RENAME COLUMN "id" TO "userId";
ALTER TABLE "UserSettings" ALTER COLUMN "userId" DROP DEFAULT;
ALTER TABLE "UserSettings" ADD CONSTRAINT "UserSettings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- DailyMission: keep id PK, add userId and scope dateKey uniqueness per user
ALTER TABLE "DailyMission" ADD COLUMN "userId" TEXT NOT NULL DEFAULT 'default';
ALTER TABLE "DailyMission" ALTER COLUMN "userId" DROP DEFAULT;
DROP INDEX "DailyMission_dateKey_key";
CREATE UNIQUE INDEX "DailyMission_userId_dateKey_key" ON "DailyMission"("userId", "dateKey");
CREATE INDEX "DailyMission_userId_idx" ON "DailyMission"("userId");
ALTER TABLE "DailyMission" ADD CONSTRAINT "DailyMission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- FreeRandomLog: add userId
ALTER TABLE "FreeRandomLog" ADD COLUMN "userId" TEXT NOT NULL DEFAULT 'default';
ALTER TABLE "FreeRandomLog" ALTER COLUMN "userId" DROP DEFAULT;
CREATE INDEX "FreeRandomLog_userId_idx" ON "FreeRandomLog"("userId");
ALTER TABLE "FreeRandomLog" ADD CONSTRAINT "FreeRandomLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- IdeaPreference: composite PK (userId, ideaId)
ALTER TABLE "IdeaPreference" ADD COLUMN "userId" TEXT NOT NULL DEFAULT 'default';
ALTER TABLE "IdeaPreference" ALTER COLUMN "userId" DROP DEFAULT;
ALTER TABLE "IdeaPreference" DROP CONSTRAINT "IdeaPreference_pkey";
ALTER TABLE "IdeaPreference" ADD CONSTRAINT "IdeaPreference_pkey" PRIMARY KEY ("userId", "ideaId");
ALTER TABLE "IdeaPreference" ADD CONSTRAINT "IdeaPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- JournalEntry: composite PK (userId, dateKey)
ALTER TABLE "JournalEntry" ADD COLUMN "userId" TEXT NOT NULL DEFAULT 'default';
ALTER TABLE "JournalEntry" ALTER COLUMN "userId" DROP DEFAULT;
ALTER TABLE "JournalEntry" DROP CONSTRAINT "JournalEntry_pkey";
ALTER TABLE "JournalEntry" ADD CONSTRAINT "JournalEntry_pkey" PRIMARY KEY ("userId", "dateKey");
ALTER TABLE "JournalEntry" ADD CONSTRAINT "JournalEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- UnlockedBadge: composite PK (userId, badgeId)
ALTER TABLE "UnlockedBadge" ADD COLUMN "userId" TEXT NOT NULL DEFAULT 'default';
ALTER TABLE "UnlockedBadge" ALTER COLUMN "userId" DROP DEFAULT;
ALTER TABLE "UnlockedBadge" DROP CONSTRAINT "UnlockedBadge_pkey";
ALTER TABLE "UnlockedBadge" ADD CONSTRAINT "UnlockedBadge_pkey" PRIMARY KEY ("userId", "badgeId");
ALTER TABLE "UnlockedBadge" ADD CONSTRAINT "UnlockedBadge_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CategoryStat: composite PK (userId, categoryId)
ALTER TABLE "CategoryStat" ADD COLUMN "userId" TEXT NOT NULL DEFAULT 'default';
ALTER TABLE "CategoryStat" ALTER COLUMN "userId" DROP DEFAULT;
ALTER TABLE "CategoryStat" DROP CONSTRAINT "CategoryStat_pkey";
ALTER TABLE "CategoryStat" ADD CONSTRAINT "CategoryStat_pkey" PRIMARY KEY ("userId", "categoryId");
ALTER TABLE "CategoryStat" ADD CONSTRAINT "CategoryStat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
