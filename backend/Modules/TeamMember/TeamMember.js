import { Router } from "express";
import {
  createTeamMember,
  getAllTeamMember,
  getOneTeamMember,
  removeTeamMember,
  updateTeamMember,
} from "./TeamMemberCn.js";
const teamMemberRouter = Router();
teamMemberRouter.route("/").get(getAllTeamMember).post(createTeamMember);
teamMemberRouter
  .route("/:id")
  .get(getOneTeamMember)
  .patch(updateTeamMember)
  .delete(removeTeamMember);
  export default teamMemberRouter
