-- AlterTable
ALTER TABLE "students" ADD COLUMN "batting_style" TEXT;
ALTER TABLE "students" ADD COLUMN "bowling_style" TEXT;

-- CreateTable
CREATE TABLE "matches" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "date" DATETIME NOT NULL,
    "venue" TEXT NOT NULL,
    "match_type" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "home_team_name" TEXT NOT NULL,
    "away_team_name" TEXT NOT NULL,
    "toss_winner" TEXT,
    "toss_decision" TEXT,
    "winner" TEXT,
    "margin" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "match_squads" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "match_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "team_side" TEXT NOT NULL,
    "is_captain" BOOLEAN NOT NULL DEFAULT false,
    "is_wicket_keeper" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "match_squads_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "matches" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "match_squads_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "innings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "match_id" TEXT NOT NULL,
    "team_side" TEXT NOT NULL,
    "inning_number" INTEGER NOT NULL,
    "total_runs" INTEGER NOT NULL DEFAULT 0,
    "wickets" INTEGER NOT NULL DEFAULT 0,
    "overs" REAL NOT NULL DEFAULT 0.0,
    CONSTRAINT "innings_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "matches" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "overs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "inning_id" TEXT NOT NULL,
    "over_number" INTEGER NOT NULL,
    "bowler_name" TEXT NOT NULL,
    CONSTRAINT "overs_inning_id_fkey" FOREIGN KEY ("inning_id") REFERENCES "innings" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "balls" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "over_id" TEXT NOT NULL,
    "ball_number" INTEGER NOT NULL,
    "batsman_name" TEXT NOT NULL,
    "non_striker_name" TEXT NOT NULL,
    "bowler_name" TEXT NOT NULL,
    "runs_scored" INTEGER NOT NULL DEFAULT 0,
    "extras" INTEGER NOT NULL DEFAULT 0,
    "extra_type" TEXT,
    "is_wicket" BOOLEAN NOT NULL DEFAULT false,
    "wicket_type" TEXT,
    "dismissed_player_name" TEXT,
    "commentary" TEXT,
    CONSTRAINT "balls_over_id_fkey" FOREIGN KEY ("over_id") REFERENCES "overs" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
