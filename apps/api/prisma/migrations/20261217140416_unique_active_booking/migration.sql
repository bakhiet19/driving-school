CREATE UNIQUE INDEX "Booking_availabilityId_confirmed_key"
ON "Booking" ("availabilityId")
WHERE status = 'CONFIRMED';