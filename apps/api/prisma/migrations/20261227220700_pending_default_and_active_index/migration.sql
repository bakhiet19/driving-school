ALTER TABLE "Booking" ALTER COLUMN "status" SET DEFAULT 'PENDING';

DROP INDEX IF EXISTS "Booking_availabilityId_confirmed_key";

CREATE UNIQUE INDEX "Booking_availabilityId_active_key"
ON "Booking" ("availabilityId")
WHERE status IN ('PENDING', 'CONFIRMED');