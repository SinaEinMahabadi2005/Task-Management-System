import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Team from "./TeamMd.js";
export const getAllTeam = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(Team, req.query, req.role)
    .addManualFilters(req.role == "superAdmin" || req.role=="admin" ? {} : { createdBy: req.userId })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({ path: "createdBy" });
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const getOneTeam = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(Team, req.query, req.role)
    .addManualFilters(
      req.role == "superAdmin"
        ? { _id: req.params.id }
        : { $and: [{ _id: req.params.id }, { createdBy: req.userId }] },
    )
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({ path: "createdBy" });
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const updateTeam = catchAsync(async (req, res, next) => {
  const { createdBy = null, ...otherData } = req.body;
  const team = await Team.findById(req.params.id);
  if (team.createdBy.toString() != req.userId.toString()) {
    return next(new HandleERROR("only creator can change team", 400));
  }
  await Team.findByIdAndUpdate(req.params.id, otherData, {
    runValidators: true,
    new: true,
  });
  return res.status(200).json({
    success: true,
    message: "update team successfully",
    data: team,
  });
});

export const createTeam = catchAsync(async (req, res, next) => {
  const { file } = req;
  console.log(file)
  const team = await Team.create({
    createdBy: req.userId,
    teamProfile: file.filename,
    ...req.body,
  });
  return res.status(200).json({
    success: true,
    message: "team create successfully",
    data: team,
  });
});
export const removeTeam = catchAsync(async (req, res, next) => {
  const team = await Team.findById(req.params.id);
  if (team.createdBy.toString() != req.userId.toString()) {
    return next(new HandleERROR("only creator can change team", 400));
  }
  await Team.findByIdAndDelete(req.params.id);
  return res.status(200).json({
    success: true,
    message: "delete team successfully",
    data: team,
  });
});
