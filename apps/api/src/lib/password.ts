import bcrypt from "bcrypt";
import { randomBytes } from "node:crypto";


const SALT_ROUNDS = 10;


export async function hashPassword(plain: string): Promise<string> {
    const salt = await bcrypt.genSalt(SALT_ROUNDS)
    const hash = await bcrypt.hash(plain, salt)
    return hash
}


export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(plain, hash)
}

export function generatePassword(): string {
    return randomBytes(9).toString("base64url");
}