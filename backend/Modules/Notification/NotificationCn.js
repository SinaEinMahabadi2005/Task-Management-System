import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Notification from "./NotificationMd.js";
export const getAllNotification = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(Notification, req.query, req.role)
    .addManualFilters()
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "taskId" }, { path: "userId" }]);
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const getOneNotification = catchAsync(async (req, res, next) => {
  const feature = new ApiFeatures(Notification, req.query, req.role)
    .addManualFilters({ _id: req.params.id })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "taskId" }, { path: "userId" }]);
  const result = await feature.execute();
  return res.status(200).json(result);
});

export const updateNotification = catchAsync(async (req, res, next) => {
  const Notification = await Notification.findByIdAndUpdate(req.params, req.body, {
    runValidators: true,
    new: true,
  });

  return res.status(200).json({
    success: true,
    message: "update Notification successfully",
    data: Notification,
  });
});

export const createNotification = catchAsync(async (req, res, next) => {
  const Notification = await Notification.create(req.body);
  return res.status(200).json({
    success: true,
    message: "Notification create successfully",
    data: Notification,
  });
});
export const removeNotification = catchAsync(async (req, res, next) => {
  const Notification = await Team.findByIdAndDelete(req.params.id);
  return res.status(200).json({
    success: true,
    message: "delete Notification successfully",
    data: Notification,
  });
});
