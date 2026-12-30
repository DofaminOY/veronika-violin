-- Additive migration. Preserve owner credentials, media and bookings.
ALTER TABLE "Admin" ADD COLUMN "pendingTotpExpiresAt" DATETIME;
ALTER TABLE "Admin" ADD COLUMN "lastTotpCounter" INTEGER NOT NULL DEFAULT -1;
-- Invalidate old sessions, not admin accounts: require fresh login after upgrade.
DELETE FROM "Session";
ALTER TABLE "Session" ADD COLUMN "lastSeenAt" DATETIME NOT NULL DEFAULT '1970-01-01 00:00:00';
CREATE INDEX "Session_adminId_idx" ON "Session"("adminId");
CREATE TABLE "RecoveryCode" ("digest" TEXT NOT NULL PRIMARY KEY, "adminId" TEXT NOT NULL, CONSTRAINT "RecoveryCode_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE CASCADE ON UPDATE CASCADE);
CREATE INDEX "RecoveryCode_adminId_idx" ON "RecoveryCode"("adminId");
CREATE TABLE "AuthAttempt" ("key" TEXT NOT NULL PRIMARY KEY, "count" INTEGER NOT NULL, "expiresAt" DATETIME NOT NULL);
CREATE INDEX "AuthAttempt_expiresAt_idx" ON "AuthAttempt"("expiresAt");
CREATE TABLE "SecurityEvent" ("id" TEXT NOT NULL PRIMARY KEY, "type" TEXT NOT NULL, "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX "SecurityEvent_createdAt_idx" ON "SecurityEvent"("createdAt");
