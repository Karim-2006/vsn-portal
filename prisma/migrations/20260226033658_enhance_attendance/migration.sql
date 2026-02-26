/*
  Warnings:

  - Added the required column `updated_at` to the `attendance` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_attendance" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "student_id" TEXT NOT NULL,
    "attendance_date" DATETIME NOT NULL,
    "status" TEXT NOT NULL,
    "session_type" TEXT NOT NULL DEFAULT 'TRAINING',
    "remarks" TEXT,
    "check_in_time" DATETIME,
    "check_out_time" DATETIME,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "attendance_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_attendance" ("attendance_date", "created_at", "id", "status", "student_id") SELECT "attendance_date", "created_at", "id", "status", "student_id" FROM "attendance";
DROP TABLE "attendance";
ALTER TABLE "new_attendance" RENAME TO "attendance";
CREATE UNIQUE INDEX "attendance_student_id_attendance_date_session_type_key" ON "attendance"("student_id", "attendance_date", "session_type");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
