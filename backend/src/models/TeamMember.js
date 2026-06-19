const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema(
  {
    name:            { type: String, required: [true, "Name is required"], trim: true },
    designation:     { type: String, trim: true, default: "" },
    department:      { type: String, trim: true, default: "" },
    photo:           { type: String, trim: true, default: "" },
    photoPublicId:   { type: String, trim: true, default: "" },
    bio:             { type: String, trim: true, default: "" },
    email:           { type: String, trim: true, lowercase: true, default: "" },
    phone:           { type: String, trim: true, default: "" },
    linkedin:        { type: String, trim: true, default: "" },
    order:           { type: Number, default: 0 },
    isActive:        { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TeamMember", teamMemberSchema);
