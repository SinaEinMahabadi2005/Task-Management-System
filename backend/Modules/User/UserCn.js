import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import User from "./UserMd.js";
import bcrypt from "bcryptjs";
export const getAllUser = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(User, req.query, req.role)
    .filter()
    .sort()
    .limitFields("name")
    .paginate()
    .populate();
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const getOneUser = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(User, req.query, req.role)
    .addManualFilters({ _id: req.params.id, _id: req.userId })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const updateUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  if (id.toString() != req.userId.toString() && req.role == "user") {
    return next(
      new HandleERROR("You don't have permission for update this user", 400),
    );
  }
  const { name = null, email = null, role = null } = req.body;
  const {file}=req
  console.log(file)
  const user = await User.findById(id);
  if (
    id.toString() != req.userId.toString() &&
    req.role == "admin" &&
    user.role == "admin"
  ) {
    return next(
      new HandleERROR("You don't have permission for update this admin", 400),
    );
  }
  if (req.role == "superAdmin") {
    user.role = role || user.role;
  }
  user.name = name || user.name;
  user.email = email || user.email;
  user.profilePic=file?.filename || user.profilePic
  await user.save();
  return res.status(200).json({
    success: true,
    message: "update user successfully",
    data: user,
  });
});

export const changePassword = catchAsync(async (req, res, next) => {
  const { oldPassword, newPassword } = req.body;
  if (!oldPassword || !newPassword) {
    return next(new HandleERROR("Password and new password is required", 400));
  }
  const user = await User.findById(req.userId);
  const checkPassword = bcrypt.compareSync(oldPassword, user.password);
  if (!checkPassword) {
    return next(new HandleERROR("old password incorrect", 400));
  }
  const newP=bcrypt.hashSync(newPassword,10)
  user.password = newP;
  await user.save();
  return res.status(200).json({
    success: true,
    message: "change password successfully",
    data: user,
  });
});
