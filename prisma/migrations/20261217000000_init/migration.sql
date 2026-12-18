-- CreateTable
CREATE TABLE "UserProfile" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "xp" INTEGER NOT NULL DEFAULT 0,
    "level" INTEGER NOT NULL DEFAULT 1,
    "currentStreak" INTEGER NOT NULL DEFAULT 0,
    "longestStreak" INTEGER NOT NULL DEFAULT 0,
    "weeklyRerollTickets" INTEGER NOT NULL DEFAULT 1,
    "lastTicketWeek" TEXT NOT NULL DEFAULT '',
    "redemptionPending" BOOLEAN NOT NULL DEFAULT false,
    "lastActiveDate" TEXT,
    "simulatedDate" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserSettings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "priorityCategories" TEXT NOT NULL DEFAULT '[]',
    "maxDifficulty" TEXT NOT NULL DEFAULT 'HuyenThoai',
    "maxMinutes" INTEGER NOT NULL DEFAULT 60,
    "morningReminder" TEXT NOT NULL DEFAULT '08:00',
    "noonReminder" TEXT NOT NULL DEFAULT '12:30',
    "eveningReminder" TEXT NOT NULL DEFAULT '20:30',
    "soundEnabled" BOOLEAN NOT NULL DEFAULT true,
    "effectsEnabled" BOOLEAN NOT NULL DEFAULT true,
    "darkMode" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DailyMission" (
    "id" TEXT NOT NULL,
    "dateKey" TEXT NOT NULL,
    "ideaId" TEXT NOT NULL,
    "isEasierVersion" BOOLEAN NOT NULL DEFAULT false,
    "isBoss" BOOLEAN NOT NULL DEFAULT false,
    "isRedemption" BOOLEAN NOT NULL DEFAULT false,
    "xpPotential" INTEGER NOT NULL,
    "xpEarned" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "stepsCompleted" TEXT NOT NULL DEFAULT '[false,false,false]',
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "evidence" TEXT NOT NULL DEFAULT '',
    "moodBefore" INTEGER,
    "moodAfter" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DailyMission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FreeRandomLog" (
    "id" TEXT NOT NULL,
    "ideaId" TEXT NOT NULL,
    "moodFilter" TEXT,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "xpEarned" INTEGER NOT NULL DEFAULT 0,
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FreeRandomLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IdeaPreference" (
    "ideaId" TEXT NOT NULL,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "isMarkedDone" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "IdeaPreference_pkey" PRIMARY KEY ("ideaId")
);

-- CreateTable
CREATE TABLE "JournalEntry" (
    "dateKey" TEXT NOT NULL,
    "gratitude" TEXT NOT NULL DEFAULT '',
    "lesson" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JournalEntry_pkey" PRIMARY KEY ("dateKey")
);

-- CreateTable
CREATE TABLE "UnlockedBadge" (
    "badgeId" TEXT NOT NULL,
    "unlockedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UnlockedBadge_pkey" PRIMARY KEY ("badgeId")
);

-- CreateTable
CREATE TABLE "CategoryStat" (
    "categoryId" TEXT NOT NULL,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "completedCount" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CategoryStat_pkey" PRIMARY KEY ("categoryId")
);

-- CreateIndex
CREATE UNIQUE INDEX "DailyMission_dateKey_key" ON "DailyMission"("dateKey");

