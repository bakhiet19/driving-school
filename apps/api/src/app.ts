import express from "express";
import { instructorsRouter } from "./instructors";
import { errorHandler } from "./middleware/errorHandler";
import { bookingsRouter } from "./routes/bookings";
// import { instructorsRouter } from "./routes/instructors";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    return res.status(200).json({ status: "ok" });
});

app.use("/instructors", instructorsRouter);

app.use("/bookings", bookingsRouter);

app.use(errorHandler);

export default app;