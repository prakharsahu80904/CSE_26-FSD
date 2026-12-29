const express = require("express");
const productController = require("../controllers/productController");
const {
    validateIdParam,
    validateProductPayload
} = require("../middleware/validateProduct");

const router = express.Router();

// Static routes must precede dynamic /:id routes
router.get("/categories", productController.listCategories);
router.get("/category/:category", productController.filterByCategory);

// Core CRUD & query routes
router.get("/", productController.listProducts);
router.get("/:id", validateIdParam, productController.getProduct);
router.post("/", validateProductPayload, productController.createProduct);
router.put("/:id", validateIdParam, validateProductPayload, productController.updateProduct);
router.delete("/:id", validateIdParam, productController.deleteProduct);

module.exports = router;
