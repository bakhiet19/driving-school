-- CreateIndex
CREATE INDEX "Availability_instructorId_idx" ON "Availability"("instructorId");

-- CreateIndex
CREATE INDEX "Booking_studentId_idx" ON "Booking"("studentId");


-- CREATE UNIQUE INDEX "Booking_availabilityId_confirmed_key"
-- ON "Booking" ("availabilityId")
-- WHERE status = 'CONFIRMED';