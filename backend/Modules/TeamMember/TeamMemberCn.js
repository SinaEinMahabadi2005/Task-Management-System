import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import TeamMember from "./TeamMemberMd.js";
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
  const teamMember = await TeamMember.create(req.body);
  return res.status(200).json({
    success: true,
    message: "teamMember create successfully",
    data: teamMember,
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
