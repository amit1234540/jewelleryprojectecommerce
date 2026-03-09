var express = require("express");
var router = express.Router();
var userController = require("../Controller/user");

const multer = require("multer");

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		if (file.fieldname === "mainimage") {
			cb(null, "./public/images/mainimage");
		} else if (file.fieldname === "hoverimage") {
			cb(null, "./public/images/hoverimage");
		}
	},
	filename: function (req, file, cb) {
		const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
		cb(null, file.fieldname + "-" + uniqueSuffix + file.originalname); 	
	},
});

const upload = multer({ storage: storage });

/* GET home page. */

// user API
router.post("/signup", userController.Signup);

router.post("/login", userController.Login);

router.post("/contectadd", userController.AddUser);

router.get("/allcontactshow", userController.AllUserShow);

// router.delete('/deletecontact', userController.DeleteUser);

// router.post('/updatecontact', userController.UpdateUser);

// add to cart

router.post("/cart/create", userController.secure, userController.cartcreate);
router.get("/cart/find", userController.secure, userController.cartfind);
router.delete("/cart/delete", userController.secure, userController.cartdelete);

// product API

router.post(
	"/PRODUCT/create",
	upload.fields([
		{ name: "mainimage", maxCount: 1 },
		{ name: "hoverimage", maxCount: 1 },
	]),
	userController.PRODUCTcreate
);

router.get("/PRODUCT/find",userController.PRODUCTfind);

router.get("/PRODUCT/findbyid",userController.PRODUCTfindbyid);

router.get("/PRODUCT/findbycat",userController.PRODUCTfindbycat);

router.delete('PRODUCT/deleteproduct',userController.DeletePRODUCT);

router.put('PRODUCT/updateproduct', userController.secure, userController.UpdatePRODUCT);


module.exports = router;

