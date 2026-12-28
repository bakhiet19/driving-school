import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { hashPassword, verifyPassword } from "../lib/password";
import { HttpError } from "../errors";
import { Prisma } from "@prisma/client";
import jwt from "jsonwebtoken";
import { requireAuth } from "../middleware/requireAuth";


export const authRouter = Router();

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(72),
    name: z.string().min(1),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

const changePasswordSchema = z.object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8).max(72),
});

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
};

const createBookingSchema = z.object({
    body: z.object({ availabilityId: z.number().int().positive() })
})


authRouter.post("/register", async (req, res) => {
    const body = registerSchema.safeParse(req.body);

    if (!body.success) {
        throw new HttpError(400, "Invalid request data");
    }

    const { email, password, name } = body.data;

    const findUser = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (findUser) {
        throw new HttpError(409, "Email already exists");
    }

    const hashedPassword = await hashPassword(password);

    try {
        const user = await prisma.user.create({
            data: { name, email, passwordHash: hashedPassword },
            select: { id: true, email: true, name: true, role: true }
        });
        return res.status(201).json(user);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            throw new HttpError(409, "Email already exists");
        }
        throw error;
    }
});


authRouter.post("/login", async (req, res) => {
    const body = loginSchema.safeParse(req.body)

    if (!body.success) {
        throw new HttpError(400, "Invalid request data");
    }

    const { email, password } = body.data;
    const findUser = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (!findUser) {
        throw new HttpError(401, "Invalid email or password");
    }

    const verify = await verifyPassword(password, findUser.passwordHash);
    if (!verify) {
        throw new HttpError(401, "Invalid email or password");
    }

    const token = jwt.sign(
        {
            userId: findUser.id,
            role: findUser.role
        },
        process.env.JWT_SECRET!,
        {
            expiresIn: "1h"
        }
    );

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 1000
    });

    return res.json({
        id: findUser.id,
        email: findUser.email,
        name: findUser.name,
        role: findUser.role
    });

    // 1) safeParse لـ req.body، وإذا فشل: 400
    // 2) findUnique بالإيميل
    // 3) إذا ما في مستخدم: 401 "Invalid email or password"
    // 4) verifyPassword(password, user.passwordHash)، وإذا false: نفس الـ 401
    // 5) jwt.sign({ userId, role }, process.env.JWT_SECRET, { expiresIn: "1h" })
    // 6) res.cookie("token", token, { httpOnly, sameSite, secure, maxAge })
    // 7) رد بـ id, email, name, role (بدون passwordHash)
});


authRouter.post('/logout', async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    });
    return res.status(204).send()
})

authRouter.get("/me", requireAuth, async (req, res) => {

    const user = await prisma.user.findUnique({
        where: {
            id: req.user?.userId
        },
        select: {
            id: true,
            email: true,
            name: true,
            role: true
        }
    })

    if (!user) {
        throw new HttpError(401, 'User not Found')
    }

    return res.json(user)

    // 1) دوّر على المستخدم بـ prisma.user.findUnique حسب req.user!.userId
    //    وبـ select: id, email, name, role فقط (بدون passwordHash)
    // 2) إذا ما لقيته: ارمي HttpError 401
    // 3) رد بالمستخدم: res.json(user)
});


authRouter.patch("/password", requireAuth, async (req, res) => {
    const body = changePasswordSchema.safeParse(req.body);
    if (!body.success) {
        throw new HttpError(400, "Invalid request data");
    }

    const { currentPassword, newPassword } = body.data;

    const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
    });
    if (!user) {
        throw new HttpError(401, "User not found");
    }

    const verify = await verifyPassword(currentPassword, user.passwordHash)
    if (!verify) {
        throw new HttpError(400, "Current password is incorrect")
    }

    if (currentPassword === newPassword) {
        throw new HttpError(400, "New password must be different");
    }


    const newHashPassword = await hashPassword(newPassword)

    await prisma.user.update({
        where: {
            id: req.user!.userId
        },
        data: {
            passwordHash: newHashPassword,
            mustChangePassword: false
        }
    })
    res.status(200).json({
        message: "Password changed successfully"
    });

});