const mongoose = require("mongoose")
const Schema = mongoose.Schema;


const UsreSignup = new Schema({
  firstname: String,
  LastName: String,
  Email: String,
  MobileNo:String,
  password:String

});
 
const  User = mongoose.model('user', UsreSignup);
module.exports = User

