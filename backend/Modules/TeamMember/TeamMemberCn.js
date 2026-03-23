import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import TeamMember from "./TeamMemberMd.js";
import Team from "../Team/TeamMd.js";
export const getAllTeamMember = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(TeamMember, req.query, req.role)
    .addManualFilters()
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "userId" }, { path: "teamId" }]);
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const getOneTeamMember = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(TeamMember, req.query, req.role)
    .addManualFilters({ _id: req.params.id })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "userId" }, { path: "teamId" }]);
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const updateTeamMember = catchAsync(async (req, res, next) => {
  const teamMember = await TeamMember.findByIdAndUpdate(req.params, req.body, {
    runValidators: true,
    new: true,
  });

  return res.status(200).json({
    success: true,
    message: "update team member successfully",
    data: teamMember,
  });
});

export const createTeamMember = catchAsync(async (req, res, next) => {
  const team = await Team.findById(req.body.teamId);
  let checkRole = "member";
  if (req.body.userId.toString() == team.createdBy.toString()) {
    checkRole = "director";
  }
  const findBefore = await TeamMember.findOne({
    userId: req.body.userId,
    teamId: req.body.teamId,
  });
  let teamMember;
  if (findBefore) {
    teamMember = "user before exist";
  } else {
    teamMember = await TeamMember.create({ ...req.body, role: checkRole });
  }

  return res.status(200).json({
    success: true,
    message: findBefore
      ? "user before exist"
      : "teamMember create successfully",
    data: findBefore ? [] : teamMember,
  });
});
export const removeTeamMember = catchAsync(async (req, res, next) => {
  const teamMember = await Team.findByIdAndDelete(req.params.id);
  return res.status(200).json({
    success: true,
    message: "delete teamMember successfully",
    data: teamMember,
  });
});
