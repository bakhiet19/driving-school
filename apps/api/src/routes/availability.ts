import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../errors";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole } from "../middleware/requireAuth";
import { requirePasswordChanged } from "../middleware/requirePasswordChanged"; // جديد

export const availabilityRouter = Router();

const createAvailabilitySchema = z
    .object({
        startsAt: z.coerce.date(),
        endsAt: z.coerce.date(),
    })
    .refine((d) => d.endsAt > d.startsAt, {
        message: "endsAt must be after startsAt",
    });

// POST /availability
availabilityRouter.post("/", requireAuth, requirePasswordChanged, requireRole("INSTRUCTOR"), async (req, res) => {
    const result = createAvailabilitySchema.safeParse(req.body);
    if (!result.success) {
        throw new HttpError(400, result.error.issues[0].message);
    }
    const { startsAt, endsAt } = result.data;
    const instructorId = req.user!.userId;

    const instructor = await prisma.user.findFirst({
        where: { id: instructorId, role: "INSTRUCTOR" },
        select: { id: true },
    });
    if (!instructor) {
        throw new HttpError(404, "Instructor not found");
    }

    const slot = await prisma.availability.create({
        data: { instructorId, startsAt, endsAt },
    });

    res.status(201).json(slot);
});


// DELETE /availability/:id
availabilityRouter.delete("/:id", requireAuth, requirePasswordChanged, requireRole("INSTRUCTOR"), async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid id");
    }

    // only my own slots, not already deleted
    const slot = await prisma.availability.findFirst({
        where: { id, instructorId: req.user!.userId, deletedAt: null },
    });
    if (!slot) {
        throw new HttpError(404, "Slot not found");
    }

    const activeCount = await prisma.booking.count({
        where: { availabilityId: id, status: { in: ["PENDING", "CONFIRMED"] } },
    });
    if (activeCount > 0) {
        throw new HttpError(409, "Slot has an active booking");
    }

    // soft delete
    await prisma.availability.update({
        where: { id },
        data: { deletedAt: new Date() },
    });

    res.status(204).send();
});