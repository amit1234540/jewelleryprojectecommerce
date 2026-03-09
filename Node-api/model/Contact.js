const mongoose = require("mongoose")
const Schema = mongoose.Schema;


const UsreSignup = new Schema({
  name: String,
  email: String,
  message: String
});
 
const  Contectdata = mongoose.model('contect', UsreSignup);
module.exports = Contectdata