import { Router } from "express";
import { changePassword, getAllUser, getOneUser, updateUser } from "./UserCn.js";
import isAdmin from "../../Middlewares/isAdmin.js";
import isLogin from "../../Middlewares/isLogin.js";
import upload from "../../Utils/uploadFile.js";
const userRouter=Router()
userRouter.route("/").get(getAllUser)
userRouter.route("/:id").get(isLogin,getOneUser).patch(isLogin,upload.single("file"),updateUser)
userRouter.route("/change-password").patch(isLogin,changePassword)
export default userRouter