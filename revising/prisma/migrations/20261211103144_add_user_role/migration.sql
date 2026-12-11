-- CreateEnum
CREATE TYPE "Roles" AS ENUM ('admin', 'teacher', 'student');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "Roles" NOT NULL DEFAULT 'student';
