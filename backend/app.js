import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import { catchError } from "vanta-api";
import { exportValidationData } from "./Middlewares/ExportValidation.js";

import rateLimit from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import { swaggerSpace } from "./Utils/Swagger.js";
import authRouter from "./Modules/Auth/Auth.js";
import userRouter from "./Modules/User/User.js";
import teamRouter from "./Modules/Team/Team.js";
import teamMemberRouter from "./Modules/TeamMember/TeamMember.js";
import TaskRouter from "./Modules/Task/Task.js";
import Task from "./Modules/Task/TaskMd.js";
import cron from "node-cron"
import NotificationRouter from "./Modules/Notification/Notification.js";
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again after 15 minutes",
});

const app = express();
const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
// app.use(limiter);
app.use("/upload", express.static(`${__dirname}/Public`));
app.use(exportValidationData);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpace));
cron.schedule('0 0 * * *', async () => {
  const tasks = await Task.find({
    dueDate: { $gte: new Date(), $lte: new Date(Date.now() + 24 * 60 * 60 * 1000) }
  });
  for(let task of tasks){
     await Notification.create({
      userId: task.assignedTo.userId, 
      taskId: task._id,
      message: "Task coming soon expired"
    });
  }
});
//Route
app.use("/api/auth",authRouter)
app.use("/api/users",userRouter)
app.use("/api/teams",teamRouter)
app.use("/api/team-members",teamMemberRouter)
app.use("/api/tasks",TaskRouter)
app.use("/api/notifications",NotificationRouter)


app.use((req, res, next) => {
  return res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});
app.use(catchError);
export default app;
