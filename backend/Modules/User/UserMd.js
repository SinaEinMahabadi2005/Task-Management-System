import mongoose from "mongoose";
const userShema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required"],
    unique: [true, "name is Unique"],
  },
  email: {
    type: String,
    required: [true, "email is required"],
    unique: [true, "email is Unique"],
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "invalid email",
    ],
  },
  password:{
    type:String ,
     required: [true, "password is required"],
    //  match:[/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"invalid password"]
  } ,
  role:{
    type:String ,
    enum:["user","admin","superAdmin"] ,
    default:"user"
  } ,
  profilePic:{
    type:String ,
    default:""
  }
},{timestamps:true});
const User=mongoose.model("User",userShema)
export default User