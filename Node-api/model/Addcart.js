const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const cartcreate = new Schema({
	cartitem: String,
	EMPID: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Signup",
	},
});

const CART = mongoose.model("Addcart", cartcreate);
module.exports = CART;
