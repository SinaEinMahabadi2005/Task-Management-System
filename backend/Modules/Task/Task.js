import { Router } from "express";
import {
  createTask,
  getAllTask,
  getOneTask,
  removeTask,
  updateTask,
} from "./TaskCn.js";
const TaskRouter = Router();
TaskRouter.route("/").get(getAllTask).post(createTask);
TaskRouter
  .route("/:id")
  .get(getOneTask)
  .patch(updateTask)
  .delete(removeTask);
  export default TaskRouter
