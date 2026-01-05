const Faculty = require("../../models/faculty.model");
const Department = require("../../models/department.model");

/* ===============================
   CREATE FACULTY
================================ */
exports.createFaculty = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Faculty name is required" });
    }

    const exists = await Faculty.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "Faculty already exists" });
    }

    const faculty = await Faculty.create({ name });

    res.status(201).json({
      message: "Faculty created successfully",
      faculty,
    });
  } catch (err) {
    console.error("CREATE FACULTY ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   GET ALL FACULTIES
================================ */
exports.getAllFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.find().populate("departments", "name");

    res.json({ faculties });
  } catch (err) {
    console.error("GET FACULTIES ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   UPDATE FACULTY
================================ */
exports.updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    if (name) faculty.name = name;

    await faculty.save();

    res.json({
      message: "Faculty updated successfully",
      faculty,
    });
  } catch (err) {cd 
    console.error("UPDATE FACULTY ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   DELETE FACULTY
================================ */
exports.deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;

    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    // ❗ Prevent delete if departments exist
    const departments = await Department.find({ faculty: id });
    if (departments.length > 0) {
      return res.status(400).json({
        message: "Cannot delete faculty with existing departments",
      });
    }

    await faculty.deleteOne();

    res.json({ message: "Faculty deleted successfully" });
  } catch (err) {
    console.error("DELETE FACULTY ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
