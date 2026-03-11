import mongoose from "mongoose";
const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Team name is required"],
  },
  description: {
    type: String,
    default: "",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  teamProfile: {
    type: String,
    default: "",
  },
},{timestamps:true});
const Team=mongoose.model("Team",teamSchema)
export default Team