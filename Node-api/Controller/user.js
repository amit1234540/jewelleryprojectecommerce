var express = require("express");
var router = express.Router();
const User = require("../model/Signup");
const Contact = require("../model/Contact");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const CART = require("../model/Addcart");
const PRODUCT = require("../model/Product");

/* GET home page. */

exports.secure = async function (req, res, next) {
	try {
		// console.log(req.headers.token);
		let token = req.headers.token;
		if (!token) {
			throw new Error("Token is not found");
		}
		var decoded = jwt.verify(token, "niralihirani");
		// console.log(decoded);

		let checkUser = await User.findById(decoded.id);

		if (!checkUser) {
			throw new Error("User not found");
		}
		req.userId = decoded.id;
		req.body.user = decoded.id;
		next();
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.Signup = async function (req, res, next) {
	try {
		req.body.password = await bcrypt.hash(req.body.password, 10);
		let data = await User.create(req.body);

		let token = jwt.sign({ id: data._id }, "niralihirani");

		res.status(201).json({
			status: "success",
			message: "signup successfully",
			data: data,
			token,
		});
		console.log(data);
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.Login = async function (req, res, next) {
	try {
		let user = await User.findOne({ email: req.body.email });
		console.log(user);
		if (!user) {
			throw new Error("user not defined");
		}
		let checkpass = await bcrypt.compare(req.body.password, user.password);
		if (!checkpass) {
			throw new Error("password incorrect");
		}
		let token = jwt.sign({ id: user._id }, "niralihirani");
		res.status(200).json({
			status: "success",
			message: "login successful",
			data: user,
			token,
		});
		console.log(user);
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};




exports.AddUser = async function (req, res, next) {
	try {
		let data = await Contact.create(req.body);
		console.log(data);
		res.status(201).json({
			status: "success",
			message: "contact added successfully",
			data: data,
		});
		// console.log(data);
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.AllUserShow = async function (req, res, next) {
	try {
		let data = await Contact.create(req.body);
		res.status(201).json({
			status: "success",
			message: "all contact found",
			data: data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.cartcreate = async function (req, res, next) {
	try {
		let token = req.headers.token;
		var decoded = jwt.verify(token, "niralihirani");
		let checkUser = await User.findById(decoded.id);
		req.body.EMPID = checkUser.id;
		req.body.cartitem = req.query.id;
		let data = await CART.create(req.body);
		console.log(data);
		res.status(200).json({
			status: "success",
			message: "product add to cart successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.cartfind = async function (req, res, next) {
	try {
		let token = req.headers.token;
		var decoded = jwt.verify(token, "niralihirani");
		let checkUser = await User.findById(decoded.id);
		// req.body.EMPID = checkUser.id;
		let data = await CART.find({ EMPID: checkUser.id });
		res.status(200).json({
			status: "success",
			message: "product add to cart successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.cartdelete = async function (req, res, next) {
	try {
		await CART.findByIdAndDelete(req.query.id);
		res.status(200).json({
			status: "success",
			message: "cart data delete successfully",
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

// ======================================= product controlers =======================================

exports.PRODUCTcreate = async function (req, res, next) {
	try {
		req.body.hoverimage = req.files.hoverimage[0].filename;
		req.body.mainimage = req.files.mainimage[0].filename;

		const data = await PRODUCT.create(req.body);
		res.status(201).json({
			status: "success",
			message: "PRODUCT add successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.PRODUCTfind = async function (req, res, next) {
	try {
		const data = await PRODUCT.find({ user: req.body.user });
		res.status(200).json({
			status: "success",
			message: "PRODUCT find successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.PRODUCTfindbyid = async function (req, res, next) {
	try {
		const data = await PRODUCT.find({ _id: req.query.id });
		res.status(200).json({
			status: "success",
			message: "PRODUCT find successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.PRODUCTfindbycat = async function (req, res, next) {
	try {
		const data = await PRODUCT.find({ cat: req.query.id });
		res.status(200).json({
			status: "success",
			message: "PRODUCT find successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.DeletePRODUCT = async function (req, res, next) {
	try {
		let data = await PRODUCT.findByIdAndDelete(req.query.id);
		console.log(data);
		res.status(200).json({
			status: "success",
			message: "contact deleted",
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

exports.UpdatePRODUCT = async function (req, res, next) {
	try {
		await PRODUCT.findByIdAndUpdate(req.query.id, req.body);
		res.status(200).json({
			status: "success",
			message: "PRODUCT updated",
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};
