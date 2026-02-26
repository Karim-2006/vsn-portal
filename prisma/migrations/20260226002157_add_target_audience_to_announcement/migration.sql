-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_announcements" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "admin_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "priority" TEXT NOT NULL DEFAULT 'NORMAL',
    "target_audience" TEXT NOT NULL DEFAULT 'ALL',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "announcements_admin_id_fkey" FOREIGN KEY ("admin_id") REFERENCES "admins" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_announcements" ("admin_id", "content", "created_at", "id", "priority", "title", "updated_at") SELECT "admin_id", "content", "created_at", "id", "priority", "title", "updated_at" FROM "announcements";
DROP TABLE "announcements";
ALTER TABLE "new_announcements" RENAME TO "announcements";
CREATE INDEX "announcements_created_at_idx" ON "announcements"("created_at");
CREATE TABLE "new_balls" (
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
    CONSTRAINT "balls_over_id_fkey" FOREIGN KEY ("over_id") REFERENCES "overs" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_balls" ("ball_number", "batsman_name", "bowler_name", "commentary", "dismissed_player_name", "extra_type", "extras", "id", "is_wicket", "non_striker_name", "over_id", "runs_scored", "wicket_type") SELECT "ball_number", "batsman_name", "bowler_name", "commentary", "dismissed_player_name", "extra_type", "extras", "id", "is_wicket", "non_striker_name", "over_id", "runs_scored", "wicket_type" FROM "balls";
DROP TABLE "balls";
ALTER TABLE "new_balls" RENAME TO "balls";
CREATE TABLE "new_innings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "match_id" TEXT NOT NULL,
    "team_side" TEXT NOT NULL,
    "inning_number" INTEGER NOT NULL,
    "total_runs" INTEGER NOT NULL DEFAULT 0,
    "wickets" INTEGER NOT NULL DEFAULT 0,
    "overs" REAL NOT NULL DEFAULT 0.0,
    CONSTRAINT "innings_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "matches" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_innings" ("id", "inning_number", "match_id", "overs", "team_side", "total_runs", "wickets") SELECT "id", "inning_number", "match_id", "overs", "team_side", "total_runs", "wickets" FROM "innings";
DROP TABLE "innings";
ALTER TABLE "new_innings" RENAME TO "innings";
CREATE TABLE "new_match_squads" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "match_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "team_side" TEXT NOT NULL,
    "is_captain" BOOLEAN NOT NULL DEFAULT false,
    "is_wicket_keeper" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "match_squads_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "matches" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "match_squads_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_match_squads" ("id", "is_captain", "is_wicket_keeper", "match_id", "student_id", "team_side") SELECT "id", "is_captain", "is_wicket_keeper", "match_id", "student_id", "team_side" FROM "match_squads";
DROP TABLE "match_squads";
ALTER TABLE "new_match_squads" RENAME TO "match_squads";
CREATE TABLE "new_overs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "inning_id" TEXT NOT NULL,
    "over_number" INTEGER NOT NULL,
    "bowler_name" TEXT NOT NULL,
    CONSTRAINT "overs_inning_id_fkey" FOREIGN KEY ("inning_id") REFERENCES "innings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_overs" ("bowler_name", "id", "inning_id", "over_number") SELECT "bowler_name", "id", "inning_id", "over_number" FROM "overs";
DROP TABLE "overs";
ALTER TABLE "new_overs" RENAME TO "overs";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
