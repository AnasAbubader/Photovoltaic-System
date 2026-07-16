const express = require("express");
const { body, validationResult } = require("express-validator");
const {
  Signup,
  login,
  getuserdetails,
  edituser,
  deleteuser,
  editproject,
  getallprojects,
  getallproducts,
} = require("../controller");
const authToken = require("../middleware/middleware");
const nodemailer = require("nodemailer");
const UserModel = require("../model/userSchema");
const router = express.Router();

const senderEmail = process.env.EMAIL_SENDER || "Anasabubader@gmail.com";
const emailService = process.env.EMAIL_SERVICE || "gmail";

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const signupValidation = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("name").notEmpty().withMessage("Name is required"),
  validateRequest,
];

const loginValidation = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password is required"),
  validateRequest,
];

const editUserValidation = [
  body("email").optional().isEmail().withMessage("Email must be valid"),
  body("name").optional().isString(),
  body("address").optional().isString(),
  body("country").optional().isString(),
  validateRequest,
];

const sendMailValidation = [
  body("title").notEmpty(),
  body("powerpeak").notEmpty(),
  body("electricity").notEmpty(),
  body("area").notEmpty(),
  body("lat").notEmpty(),
  body("lon").notEmpty(),
  body("tilt").notEmpty(),
  body("status").notEmpty(),
  validateRequest,
];

const sendMailHandler = async (req, res) => {
  try {
    const transporter = nodemailer.createTransport({
      service: emailService,
      auth: {
        user: senderEmail,
        pass: process.env.PASS,
      },
    });

    const { id } = req.body.decoded;
    const data = await UserModel.findById(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }

    const mailOptions = {
      from: senderEmail,
      to: data.email,
      subject: "Photovoltaic System Report",
      html: `<p>
            <b>Title: </b>
            ${req.body.title}
            <br />
            <b>
              Power Peak:
             </b>
            ${req.body.powerpeak}
            <br />
            <b>
              Electricity:
             </b>
            ${req.body.electricity}
            <br />
            <b>
              Orientation:
             </b>
            ${req.body.orientation}
            <br />
            <b>Area: </b>
            ${req.body.area}
            <br />
            <b>
              Latitude:
             </b>
            ${req.body.lat}
            <br />
            <b>
              Longitude:
             </b>
            ${req.body.lon}
            <br />
            <b>Tilt: </b>
            ${req.body.tilt}
            <br />
            <b>Date: </b>
            ${req.body.date?.toString()}
            <br />
            <b>
              Status:
             </b>
            ${req.body.status}
          </p>`,
    };

    const info = await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "success", data: info });
  } catch (error) {
    console.error("Send mail error:", error);
    res.status(500).json({ message: "Unable to send mail" });
  }
};

// get
router.get("/", (req, res) => {
  res.send("<h1>Anas Backend</h1>");
});
router.get("/api/getuserdetails", authToken, getuserdetails);
router.get("/api/getuserdetails/:id", authToken, getuserdetails);
router.get("/api/getallprojects", authToken, getallprojects);
router.get("/api/getallprojects/:id", authToken, getallprojects);
router.get("/api/getallproducts", getallproducts);

// post
router.post("/api/signup", signupValidation, Signup);
router.post("/api/login", loginValidation, login);
router.post("/api/sendmail", authToken, sendMailValidation, sendMailHandler);
router.post("/api/sendmail/:id", authToken, sendMailValidation, sendMailHandler);

// put
router.put("/api/edituser", authToken, editUserValidation, edituser);
router.put("/api/edituser/:id", authToken, editUserValidation, edituser);
router.put("/api/editproject", authToken, editproject);
router.put("/api/editproject/:id", authToken, editproject);

// delete
router.delete("/api/deleteuser", authToken, deleteuser);
router.delete("/api/deleteuser/:id", authToken, deleteuser);

module.exports = router;
