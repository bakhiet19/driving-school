import { Router } from "express";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { generatePassword, hashPassword } from "../lib/password";
import { HttpError } from "../errors";
import { requireAuth, requireRole } from "../middleware/requireAuth";


export const adminRouter = Router();

const createInstructorSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1),
});

adminRouter.post("/instructors", requireAuth, requireRole("ADMIN"), async (req, res) => {
    const result = createInstructorSchema.safeParse(req.body);
    if (!result.success) {
        throw new HttpError(400, "Invalid request data");
    }

    const { name, email } = result.data;
    const temporaryPassword = generatePassword();
    const passwordHash = await hashPassword(temporaryPassword);

    try {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash,
                role: "INSTRUCTOR",
                mustChangePassword: true,
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                mustChangePassword: true,
            },
        });

        return res.status(201).json({ ...user, temporaryPassword });
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            throw new HttpError(409, "Email already exists");
        }
        throw error;
    }
});