const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    /* ======================
       COMMON FIELDS
    ====================== */
    role: {
      type: String,
      enum: ["STUDENT", "LECTURER", "SUB_ADMIN", "MAIN_ADMIN"],
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    /* ======================
       STUDENT DETAILS
    ====================== */
    studentDetails: {
      firstName: String,
      surname: String,
      middleName: String,
      phone: String,
      passport: String,

      modeOfStudy: String,
      modeOfEntry: String,

      admissionStatus: {
        type: String,
        enum: ["Under review", "Accepted", "Rejected"],
        default: "Under review",
      },

      faculty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },

      department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
      },

      programme: String,

      matricNo: {
        type: String,
        unique: true,
        sparse: true,
      },

      portalCategory: {
        type: String,
        default: "Undergraduate",
      },

      currentSession: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Session",
      },

      courses: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Course",
        },
      ],

      hasPaid: {
        type: Boolean,
        default: false,
      },

      paymentStatus: {
        type: String,
        enum: ["paid", "unpaid"],
        default: "unpaid",
      },

      deferments: [
        {
          session: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Session",
          },
          approved: Boolean,
          reason: String,
        },
      ],

      probation: [
        {
          session: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Session",
          },
          cgpa: Number,
        },
      ],

      withdrawn: {
        status: {
          type: Boolean,
          default: false,
        },
        reason: String,
      },
    },

    /* ======================
       LECTURER DETAILS
    ====================== */
    lecturerDetails: {
      firstName: String,
      surname: String,
      middleName: String,
      phone: String,
      passport: String,

      highestQualification: {
        type: String,
        enum: [
          "OND",
          "HND",
          "B.Sc",
          "B.A",
          "B.Ed",
          "B.Eng",
          "PGD",
          "M.Sc",
          "M.A",
          "M.Ed",
          "MBA",
          "M.Eng",
          "Ph.D",
          "Ed.D",
        ],
      },

      academicTitle: {
        type: String,
        enum: [
          "Assistant Lecturer",
          "Lecturer III",
          "Lecturer II",
          "Lecturer I",
          "Senior Lecturer",
          "Principal Lecturer",
          "Associate Professor",
          "Professor",
        ],
      },

      professionalTitle: {
        type: String,
        enum: ["Dr.", "Prof.", "Engr.", "Barr.", "Pharm.", "Arch."],
      },

      honorific: {
        type: String,
        enum: ["Mr", "Mrs", "Ms", "Miss"],
      },

      
      faculty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },

      department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
      },

      staffId: {
        type: String,
        unique: true,
        sparse: true,
      },

      cv: String,
      yearsOfExperience: Number,

      portfolioStatus: {
        type: String,
        enum: ["Under review", "Accepted", "Rejected"],
        default: "Under review",
      },
    },


    assignedSessions: [
      {
        session: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Session",
        },
        role: {
          type: String,
          default: "Lecturer",
        },
        courseIds: [
          {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
          },
        ],
      },
    ],

    /* ======================
       ADMIN DETAILS
    ====================== */
    adminDetails: {
    
      subAdminsCreated: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],
    },

    /* ======================
       SYSTEM FLAGS
    ====================== */
    idGenerated: {
      type: Boolean,
      default: false,
    },

    isApproved: {
      type: Boolean,
      default: false,
    },

  },
  { timestamps: true }
);




module.exports = mongoose.model("User", userSchema);
