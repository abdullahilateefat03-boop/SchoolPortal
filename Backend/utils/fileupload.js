// utils/fileupload.js
const multer = require("multer");
const path = require("path");

// Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "passport") cb(null, "uploads/passports");
    else if (file.fieldname === "cv") cb(null, "uploads/cvs");
    else cb(new Error("Unexpected field"), false);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  if (file.fieldname === "passport" && file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else if (
    file.fieldname === "cv" &&
    (file.mimetype === "application/pdf" ||
      file.mimetype ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.mimetype === "application/msword")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type"), false);
  }
};

const uploadLecturerFiles = multer({ storage, fileFilter });

module.exports = uploadLecturerFiles;
