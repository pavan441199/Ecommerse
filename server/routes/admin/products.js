

const express = require("express");
const router = express.Router();
const { handleProductController, handleAddProductController, handleAllProductsController, handleUpdateProductController, handleDeleteProductController } = require("../../controllers/admin-controllers/products");
const {uploadImage}  = require("../../helpers/clodinary");

router.post("/upload-image", uploadImage.single("my_file"), handleProductController);
router.post("/add-product", handleAddProductController);
router.get("/all-products", handleAllProductsController);
router.put("/update-product/:id", handleUpdateProductController);
router.delete("/delete-product/:id", handleDeleteProductController);



module.exports = router;
