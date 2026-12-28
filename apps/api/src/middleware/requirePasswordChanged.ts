import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { HttpError } from "../errors";

export async function requirePasswordChanged(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const user = await prisma.user.findUnique({
        where: {
            id: req.user!.userId
        },
        select: {
            mustChangePassword: true
        }
    });

    // User not found
    if (!user) {
        throw new HttpError(401, "User not found");
    }

    // Password change required
    if (user.mustChangePassword) {
        throw new HttpError(403, "Password change required");
    }

    next();
}