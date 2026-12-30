CREATE TABLE "Document" ("key" TEXT NOT NULL PRIMARY KEY,"data" TEXT NOT NULL,"updatedAt" DATETIME NOT NULL);
CREATE TABLE "Admin" ("id" TEXT NOT NULL PRIMARY KEY,"email" TEXT NOT NULL,"passwordHash" TEXT NOT NULL,"totpSecret" TEXT,"pendingTotp" TEXT);
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");
CREATE TABLE "Session" ("tokenHash" TEXT NOT NULL PRIMARY KEY,"adminId" TEXT NOT NULL,"expiresAt" DATETIME NOT NULL,"csrf" TEXT NOT NULL,CONSTRAINT "Session_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin" ("id") ON DELETE CASCADE);
CREATE INDEX "Session_expiresAt_idx" ON "Session"("expiresAt");
CREATE TABLE "MediaFile" ("id" TEXT NOT NULL PRIMARY KEY,"filename" TEXT NOT NULL,"urlKey" TEXT NOT NULL,"mime" TEXT NOT NULL,"size" INTEGER NOT NULL,"kind" TEXT NOT NULL,"storage" TEXT NOT NULL,"createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE UNIQUE INDEX "MediaFile_urlKey_key" ON "MediaFile"("urlKey");
CREATE TABLE "Booking" ("id" TEXT NOT NULL PRIMARY KEY,"name" TEXT NOT NULL,"email" TEXT NOT NULL,"phone" TEXT NOT NULL,"type" TEXT NOT NULL,"date" TEXT NOT NULL,"location" TEXT NOT NULL,"message" TEXT NOT NULL,"language" TEXT NOT NULL,"status" TEXT NOT NULL DEFAULT 'new',"emailState" TEXT NOT NULL DEFAULT 'not_configured',"createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX "Booking_createdAt_idx" ON "Booking"("createdAt");
