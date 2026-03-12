import { catchAsync, HandleERROR } from "vanta-api";
import User from "../User/UserMd.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register = catchAsync(async (req, res, next) => {
  const { name = null, email = null, password = null } = req.body;
  if (!name) {
    return next(new HandleERROR("Name is required", 400));
  }
  if (!email) {
    return next(new HandleERROR("Email is required", 400));
  }
  if (!password) {
    return next(new HandleERROR("Password is required", 400));
  }
  const user = await User.find({ $and: [{ email }, { name }] });
  if (user) {
    return next(
      new HandleERROR(
        "This user with this email or name is exist please login",
        400,
      ),
    );
  }
  const hashPassword = bcrypt.hashSync(password, 10);
  const newUser = await User.create({ name, email, password: hashPassword });
  return res.status(200).json({
    success: true,
    message: "register successfully please login",
    data: newUser,
  });
});
export const login = catchAsync(async (req, res, next) => {
  const { email = null, password = null } = req.body;
  if (!email) {
    return next(new HandleERROR("Email is required", 400));
  }
  if (!password) {
    return next(new HandleERROR("Password is required", 400));
  }
  const user = await User.find({ email });
  if (!user) {
    return next(new HandleERROR("This User Doesn't Exist", 400));
  }

  const checkPassword = bcrypt.compareSync(password, user.password);
  if (!checkPassword) {
    return next(new HandleERROR("Email Or Password incorrect", 400));
  }
  const token = jwt.sign(
    { _id: user._id, role: user.role },
    process.env.JWT_SECRET,
  );
  return res.status(200).json({
    success: true,
    message: "login successfully ...",
    token,
    data: user,
  });
});
