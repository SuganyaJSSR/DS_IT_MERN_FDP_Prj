const mdb = require("mongoose");
const registerSchema = mdb.Schema({
  uname:String,
  eid: String,
  pwd: String,
  dob: Date,
  gender: String,
  mno: Number,
  addr: String,
});
const register_schema = mdb.model("register", registerSchema);
module.exports = register_schema;
