import mongoose from "mongoose";

const managerSchema = new mongoose.Schema(
  {
    UserName: {
      type: String,
      required: [true, "UserName is required"],
      unique: true,
      trim: true,
      minlength: [3, "UserName must contain at least 3 characters"],
      maxlength: [40, "UserName must contain at most 40 characters"],
    },
    Password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must contain at least 8 characters"],
      select: false,
    },
    ProfileImage: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Manager = mongoose.model("Manager", managerSchema);
export default Manager;
