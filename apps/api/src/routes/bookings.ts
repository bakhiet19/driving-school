import { BookingStatus } from "@prisma/client";
import { Router } from "express";
import { HttpError } from "../errors";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole } from "../middleware/requireAuth";
import z from "zod";
import { Prisma } from "@prisma/client";


const createBookingSchema = z.object({
    availabilityId: z.number().int().positive(),
});


export const bookingsRouter = Router()

const bookingSelect = {
    id: true,
    status: true,
    createdAt: true,
    student: { select: { id: true, name: true } },
    availability: {
        select: {
            id: true,
            startsAt: true,
            endsAt: true,
            instructor: { select: { id: true, name: true } },
        },
    },
};


bookingsRouter.get('/', async (req, res) => {
    const { status } = await req.query
    if (status !== undefined && !Object.values(BookingStatus).includes(status as BookingStatus)) {
        throw new HttpError(400, "Invalid status");
    }

    const bookings = await prisma.booking.findMany({
        where: status ? { status: status as BookingStatus } : {},
        select: bookingSelect,
        orderBy: { availability: { startsAt: "asc" } },
    });

    res.json(bookings)
})

bookingsRouter.post("/", requireAuth, requireRole("STUDENT"), async (req, res) => {
    // 1) check the body
    const result = createBookingSchema.safeParse(req.body);
    if (!result.success) {
        throw new HttpError(400, "Invalid request data");
    }

    // 2) check the slot
    const slot = await prisma.availability.findUnique({
        where: { id: result.data.availabilityId },
    });
    if (!slot) {
        throw new HttpError(404, "Slot not found");
    }
    if (slot.startsAt <= new Date()) {
        throw new HttpError(400, "Slot is in the past");
    }

    // 3) create the booking (new part)
    try {
        const booking = await prisma.booking.create({
            data: {
                studentId: req.user!.userId,
                availabilityId: slot.id,
                status: "CONFIRMED",
            },
        });
        res.status(201).json(booking);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            throw new HttpError(409, "Slot already booked");
        }
        throw error;
    }
});

bookingsRouter.patch("/:id/cancel", requireAuth, requireRole("STUDENT"), async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid id");
    }

    const booking = await prisma.booking.findUnique({
        where: { id },
        include: { availability: true },
    });

    // same answer for "missing" and "not yours"
    if (!booking || booking.studentId !== req.user!.userId) {
        throw new HttpError(404, "Booking not found");
    }

    if (booking.status === "CANCELED") {
        throw new HttpError(409, "Booking already canceled");
    }

    const msLeft = booking.availability.startsAt.getTime() - Date.now();
    if (msLeft < 24 * 60 * 60 * 1000) {
        throw new HttpError(400, "Too late to cancel");
    }

    const updated = await prisma.booking.update({
        where: { id },
        data: { status: "CANCELED" },
    });

    res.json(updated);
});