import { Router } from "express";
import { createTeam, getAllTeam, getOneTeam, removeTeam, updateTeam } from "./TeamCn.js";
import isAdmin from "../../Middlewares/isAdmin.js";
import isLogin from "../../Middlewares/isLogin.js";
import upload from "../../Utils/uploadFile.js";
const teamRouter = Router();
teamRouter.route("/").get(isLogin,getAllTeam).post(isLogin,upload.single("file"), createTeam);
teamRouter
  .route("/:id")
  .get(isLogin, getOneTeam)
  .patch(isLogin,upload.single("file"), updateTeam)
  .delete(isLogin, removeTeam);
export default teamRouter