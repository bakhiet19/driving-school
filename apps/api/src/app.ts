import express from "express";
import { instructorsRouter } from "./instructors";
import { errorHandler } from "./middleware/errorHandler";
import { bookingsRouter } from "./routes/bookings";
import { notFound } from "./middleware/notFound";
import { availabilityRouter } from "./routes/availability";
import { authRouter } from "./routes/auth";
import cookieParser from "cookie-parser";
import cors from "cors";
import { adminRouter } from "./routes/admin";


const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    return res.status(200).json({ status: "ok" });
});

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use(cookieParser());

app.use("/instructors", instructorsRouter);

app.use("/bookings", bookingsRouter);

app.use("/availability", availabilityRouter);

app.use('/auth', authRouter)

app.use("/admin", adminRouter)

app.use(notFound);

app.use(errorHandler);

export default app;