import express from "express";
import userRouter from "./Route/User.Route.js";
import taskRouter from "./Route/Task.Route.js";

const app = express();

app.use(express.json()) //middleware

app.use("/api/user",userRouter);
app.use("/api/task",taskRouter);

export default app;