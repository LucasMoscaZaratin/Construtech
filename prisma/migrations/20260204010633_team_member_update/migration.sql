/*
  Warnings:

  - You are about to drop the column `email` on the `team_member` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `team_member` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `team_member_email_key` ON `team_member`;

-- AlterTable
ALTER TABLE `team_member` DROP COLUMN `email`,
    DROP COLUMN `password`;

-- AlterTable
ALTER TABLE `user` MODIFY `role` ENUM('ENGENHEIRO', 'ARQUITETO', 'ADMIN', 'FINANCEIRO', 'COMPRAS') NOT NULL;
