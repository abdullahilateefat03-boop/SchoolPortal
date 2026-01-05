const Department = require("../../models/department.model");
const Faculty = require("../../models/faculty.model");

/* ===============================
   CREATE DEPARTMENT
================================ */
exports.createDepartment = async (req, res) => {
  try {
    const { name, facultyId, maxLevel } = req.body;

    if (!name || !facultyId) {
      return res.status(400).json({
        message: "Department name and faculty are required",
      });
    }

    const faculty = await Faculty.findById(facultyId);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    const exists = await Department.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "Department already exists" });
    }

    const department = await Department.create({
      name,
      faculty: facultyId,
      maxLevel: maxLevel || 400,
    });

    // attach department to faculty
    faculty.departments.push(department._id);
    await faculty.save();

    res.status(201).json({
      message: "Department created successfully",
      department,
    });
  } catch (err) {
    console.error("CREATE DEPARTMENT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   GET ALL DEPARTMENTS
================================ */
exports.getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find().populate(
      "faculty",
      "name"
    );

    res.json({ departments });
  } catch (err) {
    console.error("GET DEPARTMENTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   UPDATE DEPARTMENT
================================ */
exports.updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, maxLevel } = req.body;

    const department = await Department.findById(id);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    if (name) department.name = name;
    if (maxLevel) department.maxLevel = maxLevel;

    await department.save();

    res.json({
      message: "Department updated successfully",
      department,
    });
  } catch (err) {
    console.error("UPDATE DEPARTMENT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   DELETE DEPARTMENT
================================ */
exports.deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    const department = await Department.findById(id);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    // remove from faculty
    await Faculty.findByIdAndUpdate(department.faculty, {
      $pull: { departments: department._id },
    });

    await department.deleteOne();

    res.json({ message: "Department deleted successfully" });
  } catch (err) {
    console.error("DELETE DEPARTMENT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
