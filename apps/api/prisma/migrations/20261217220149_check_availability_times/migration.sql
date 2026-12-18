ALTER TABLE "Availability"
ADD CONSTRAINT "Availability_endsAt_after_startsAt"
CHECK ("endsAt" > "startsAt");