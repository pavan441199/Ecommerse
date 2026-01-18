


const express = require("express");
const router = express.Router();

const { getFilteredProductsController } = require("../../controllers/shop-controller/product");
const { getProductDetailsController } = require("../../controllers/shop-controller/product");

router.get("/get", getFilteredProductsController);
router.get("/get/:id", getProductDetailsController);

module.exports = router;
