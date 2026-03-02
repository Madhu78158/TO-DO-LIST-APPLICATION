import express from "express";
import taskController from "../Controller/Task.Controller.js";

const taskRouter = express.Router();

taskRouter.post("/",taskController.createTask);
taskRouter.put("/:id",taskController.updateTask);
taskRouter.delete("/:id",taskController.deleteTask);

export default taskRouter;