import { BookingStatus } from "@prisma/client";
import { Router } from "express";
import { HttpError } from "../errors";
import { prisma } from "../lib/prisma";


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