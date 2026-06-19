const mongoose = require("mongoose");

const mediaFileSchema = new mongoose.Schema(
  {
    name:      { type: String, trim: true, default: "" },
    url:       { type: String, required: true, trim: true },
    publicId:  { type: String, trim: true, default: "" },
    type:      { type: String, enum: ["image", "pdf", "video", "download"], required: true },
    folder:    { type: String, trim: true, default: "" },
    mimeType:  { type: String, trim: true, default: "" },
    size:      { type: Number, default: 0 },
    // for videos: embed URL or YouTube/Vimeo link
    thumbnail: { type: String, trim: true, default: "" },
    altText:   { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MediaFile", mediaFileSchema);
