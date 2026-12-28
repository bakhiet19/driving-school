import { BookingStatus } from "@prisma/client";
import { Router } from "express";
import { HttpError } from "../errors";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole } from "../middleware/requireAuth";
import z from "zod";
import { Prisma } from "@prisma/client";
import { requirePasswordChanged } from "../middleware/requirePasswordChanged";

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

function visibleTo(userId: number, role: string): Prisma.BookingWhereInput {
    if (role === "ADMIN") return {};
    if (role === "INSTRUCTOR") return { availability: { instructorId: userId } };
    return { studentId: userId };
}


bookingsRouter.get("/", requireAuth, requirePasswordChanged, async (req, res) => {
    const { status } = req.query;
    if (status !== undefined && !Object.values(BookingStatus).includes(status as BookingStatus)) {
        throw new HttpError(400, "Invalid status");
    }

    const bookings = await prisma.booking.findMany({
        where: {
            ...visibleTo(req.user!.userId, req.user!.role),
            ...(status ? { status: status as BookingStatus } : {}),
        },
        select: bookingSelect,
        orderBy: { availability: { startsAt: "asc" } },
    });

    res.json(bookings);
});

bookingsRouter.get("/:id", requireAuth, requirePasswordChanged, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid id");
    }

    const booking = await prisma.booking.findFirst({
        where: { id, ...visibleTo(req.user!.userId, req.user!.role) },
        select: bookingSelect,
    });

    if (!booking) {
        throw new HttpError(404, "Booking not found");
    }

    res.json(booking);
});

bookingsRouter.post("/", requireAuth, requirePasswordChanged, requireRole("STUDENT"), async (req, res) => {

    // 1) check the body
    const result = createBookingSchema.safeParse(req.body);
    if (!result.success) {
        throw new HttpError(400, "Invalid request data");
    }

    // 2) check the slot
    // 2) check the slot
    const slot = await prisma.availability.findUnique({
        where: { id: result.data.availabilityId },
    });
    if (!slot || slot.deletedAt) {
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
                status: "PENDING",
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

bookingsRouter.patch("/:id/cancel", requireAuth, requirePasswordChanged, requireRole("STUDENT"), async (req, res) => {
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

    if (booking.status !== "PENDING" && booking.status !== "CONFIRMED") {
        throw new HttpError(409, "Booking cannot be canceled");
    }

    const msLeft = booking.availability.startsAt.getTime() - Date.now();
    if (booking.status === "CONFIRMED" && msLeft < 24 * 60 * 60 * 1000) {
        throw new HttpError(400, "Too late to cancel");
    }

    const updated = await prisma.booking.update({
        where: { id },
        data: { status: "CANCELED" },
    });

    res.json(updated);
});


bookingsRouter.patch("/:id/reschedule", requireAuth, requirePasswordChanged, requireRole("STUDENT"), async (req, res) => {

    const id = Number(req.params.id);
    const result = createBookingSchema.safeParse(req.body);
    if (!Number.isInteger(id) || id <= 0 || !result.success) {
        throw new HttpError(400, "Invalid request data");
    }

    const booking = await prisma.booking.findFirst({
        where: { id, studentId: req.user!.userId },
        include: { availability: true },
    });
    if (!booking) throw new HttpError(404, "Booking not found");
    if (booking.status !== "PENDING" && booking.status !== "CONFIRMED") {
        throw new HttpError(409, "Booking is not active");
    }
    const msLeft = booking.availability.startsAt.getTime() - Date.now();
    if (booking.status === "CONFIRMED" && msLeft < 24 * 60 * 60 * 1000) {
        throw new HttpError(400, "Too late to reschedule");
    }

    const slot = await prisma.availability.findUnique({
        where: { id: result.data.availabilityId },
    });
    if (!slot || slot.deletedAt) throw new HttpError(404, "Slot not found");
    if (slot.id === booking.availability.id) throw new HttpError(400, "Same slot");
    if (slot.startsAt <= new Date()) throw new HttpError(400, "Slot is in the past");

    try {
        const newBooking = await prisma.$transaction(async (tx) => {
            // cancel the old one only if its status did not change meanwhile
            const canceled = await tx.booking.updateMany({
                where: { id, status: booking.status },
                data: { status: "CANCELED" },
            });
            if (canceled.count === 0) throw new HttpError(409, "Booking is not active");

            return tx.booking.create({
                data: { studentId: req.user!.userId, availabilityId: slot.id, status: "PENDING" },
            });
        });
        res.status(201).json(newBooking);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            throw new HttpError(409, "Slot already booked");
        }
        throw error;
    }
});


bookingsRouter.patch("/:id/confirm", requireAuth, requirePasswordChanged, requireRole("INSTRUCTOR"), async (req, res) => {

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid id");
    }

    // only bookings on my own slots
    const booking = await prisma.booking.findFirst({
        where: { id, availability: { instructorId: req.user!.userId } },
        include: { availability: true },
    });
    if (!booking) throw new HttpError(404, "Booking not found");

    if (booking.status !== "PENDING") throw new HttpError(409, "Booking is not pending");
    if (booking.availability.startsAt <= new Date()) throw new HttpError(400, "Slot is in the past");

    // change it only if it is still pending
    const updated = await prisma.booking.updateMany({
        where: { id, status: "PENDING" },
        data: { status: "CONFIRMED" },
    });
    if (updated.count === 0) throw new HttpError(409, "Booking is not pending");

    res.json({ id, status: "CONFIRMED" });
});


bookingsRouter.patch("/:id/reject", requireAuth, requirePasswordChanged, requireRole("INSTRUCTOR"), async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, "Invalid id");
    }

    // only bookings on my own slots
    const booking = await prisma.booking.findFirst({
        where: { id, availability: { instructorId: req.user!.userId } },
    });
    if (!booking) throw new HttpError(404, "Booking not found");
    if (booking.status !== "PENDING") throw new HttpError(409, "Booking is not pending");

    // change it only if it is still pending
    const updated = await prisma.booking.updateMany({
        where: { id, status: "PENDING" },
        data: { status: "REJECTED" },
    });
    if (updated.count === 0) throw new HttpError(409, "Booking is not pending");

    res.json({ id, status: "REJECTED" });
});