const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
    throw new Error("JWT_SECRET is missing");
}

export const JWT_SECRET: string = jwtSecret;