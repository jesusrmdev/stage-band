/*
  Warnings:

  - You are about to drop the column `linkSongsterr` on the `Song` table. All the data in the column will be lost.
  - You are about to drop the column `linkUltimateGuitar` on the `Song` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Song" DROP COLUMN "linkSongsterr",
DROP COLUMN "linkUltimateGuitar",
ADD COLUMN     "spotifyUrl" TEXT,
ADD COLUMN     "youtubeUrl" TEXT;
