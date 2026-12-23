import "dotenv/config";
import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "./app";

describe("bookings protection", () => {
    it("returns 401 without login", async () => {
        const res = await request(app).get("/bookings");

        expect(res.status).toBe(401);
    });
});