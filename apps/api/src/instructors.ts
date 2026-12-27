import { Router } from "express";
import { prisma } from "./lib/prisma";
import { HttpError } from "./errors";

export const instructorsRouter = Router();

// GET /instructors
instructorsRouter.get("/", async (req, res) => {
    const instructors = await prisma.user.findMany({
        where: { role: "INSTRUCTOR" },
        select: { id: true, name: true, email: true },
    });
    res.json(instructors);
});

// GET /instructors/:id
instructorsRouter.get("/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        throw new HttpError(400, "Invalid id");
    }

    const instructor = await prisma.user.findFirst({
        where: { role: "INSTRUCTOR", id },
        select: { id: true, name: true, email: true },
    });

    if (!instructor) {
        throw new HttpError(404, "Instructor not found");
    }

    res.json(instructor);
});



instructorsRouter.get("/:id/availability", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        throw new HttpError(400, "Invalid id");
    }

    const from = new Date(String(req.query.from));
    const to = new Date(String(req.query.to));

    if (isNaN(from.getTime()) || isNaN(to.getTime())) {
        throw new HttpError(400, "from and to must be valid dates");
    }

    if (from > to) {
        throw new HttpError(400, "from is after to");
    }

    const instructor = await prisma.user.findFirst({
        where: { id, role: "INSTRUCTOR" },
        select: { id: true },
    });

    if (!instructor) {
        throw new HttpError(404, "Instructor not found");
    }

    const slots = await prisma.availability.findMany({
        where: {
            instructorId: id,
            startsAt: { gte: from, lte: to },
            // بس المواعيد اللي ما إلها حجز فعّال
            bookings: { none: { status: { in: ["PENDING", "CONFIRMED"] } } },
        },
        orderBy: { startsAt: "asc" },
    });

    res.json(slots);
});