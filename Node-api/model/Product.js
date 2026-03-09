const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productcreate = new Schema({
	mainimage: String,
	hoverimage: String,
	cat : String,
	price: Number,
	titel: String,
});

const PRODUCT = mongoose.model("Product", productcreate);
module.exports = PRODUCT;
