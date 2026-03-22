import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Task from "./TaskMd.js";
export const getAllTask = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(Task, req.query, req.role)
    .addManualFilters()
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "assignedTo" }, { path: "teamId" }]);
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const getOneTask = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(Task, req.query, req.role)
    .addManualFilters({ _id: req.params.id })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "assignedTo" }, { path: "teamId" }]);
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const updateTask = catchAsync(async (req, res, next) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    runValidators: true,
    new: true,
  });

  return res.status(200).json({
    success: true,
    message: "update Task successfully",
    data: task,
  });
});

export const createTask = catchAsync(async (req, res, next) => {
  const task = await Task.create(req.body);
  return res.status(200).json({
    success: true,
    message: "Task create successfully",
    data: task,
  });
});
export const removeTask = catchAsync(async (req, res, next) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  return res.status(200).json({
    success: true,
    message: "delete Task successfully",
    data: task,
  });
});
