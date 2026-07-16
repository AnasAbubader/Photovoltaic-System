// userApis

const deleteuser = require("./userSchema/userApis/deleteuser");
const edituser = require("./userSchema/userApis/edituser");
const getuserdetails = require("./userSchema/userApis/getuserdetails");
const login = require("./userSchema/userApis/login");
const Signup = require("./userSchema/userApis/signup");

// projectApis

const editproject = require("./userSchema/projectApis/editproject");
const getallprojects = require("./userSchema/projectApis/getallprojects");

// productApis
const getallproducts = require("./userSchema/productApis/getallproducts");

module.exports = {
  Signup,
  login,
  getuserdetails,
  edituser,
  deleteuser,
  editproject,
  getallprojects,
  getallproducts,
};
