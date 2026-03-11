import { Router } from "express";
import { changePassword, getAllUser, getOneUser, updateUser } from "./UserCn.js";
import isAdmin from "../../Middlewares/isAdmin.js";
import isLogin from "../../Middlewares/isLogin.js";
const userRouter=Router()
userRouter.route("/").get(isAdmin,getAllUser)
userRouter.route("/:id").get(isLogin,getOneUser).patch(isLogin,updateUser)
userRouter.route("/change-password").patch(isLogin,changePassword)
export default userRouter