import { Router } from "express";
import {
  createNotification,
  getAllNotification,
  getOneNotification,
  removeNotification,
  updateNotification,
} from "./NotificationCn.js";
const NotificationRouter = Router();
NotificationRouter.route("/").get(getAllNotification).post(createNotification);
NotificationRouter
  .route("/:id")
  .get(getOneNotification)
  .patch(updateNotification)
  .delete(removeNotification);
  export default NotificationRouter
