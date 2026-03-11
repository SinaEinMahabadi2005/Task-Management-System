import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
  {
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: [true,"team id is required"],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true,"user id is required"],
    },
    role: {
      type: String,
      enum: ["team_admin", "member"],
      default: "member",
    },
  },
  {
    timestamps: true,
  },
);

const TeamMember = mongoose.model("TeamMember", teamMemberSchema);
export default TeamMember