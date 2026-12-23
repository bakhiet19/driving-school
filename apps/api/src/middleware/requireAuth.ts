
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "../errors";
import type { Role } from "@prisma/client";

// type TokenPayload = {
//     userId: number;
//     role: Role;
// };

export function requireAuth(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const token = req.cookies.token;

    if (!token) {
        throw new HttpError(401, "Unauthorized");
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        );

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "number" ||
            typeof decoded.role !== "string"
        ) {
            throw new Error("Invalid token payload");
        }

        req.user = {
            userId: decoded.userId,
            role: decoded.role as Role
        };

        next();

    } catch {
        throw new HttpError(401, "Invalid or expired token");
    }
}


export function requireRole(...roles: Role[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw new HttpError(401, 'Unauthorized')
        }
        if (!roles.includes(req.user.role)) {
            throw new HttpError(403, 'forbidden')
        }
        next()
    };
}