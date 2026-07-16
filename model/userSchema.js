const mongoose = require("mongoose");
const { projectSchema } = require("./projectSchema");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    address: { type: String, trim: true, default: "" },
    country: { type: String, trim: true, default: "" },
    projects: { type: [projectSchema], default: [] },
  },
  { timestamps: true }
);

const UserModel = mongoose.model("User", userSchema);

module.exports = UserModel;
