const productStore = require("../models/productStore");

function listProducts(req, res) {
    const search = typeof req.query.q === "string" ? req.query.q : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const items = productStore.findAll({ search, category });

    return res.status(200).json({
        success: true,
        count: items.length,
        data: items
    });
}

function listCategories(req, res) {
    const categories = productStore.getCategories();

    return res.status(200).json({
        success: true,
        count: categories.length,
        data: categories
    });
}

function filterByCategory(req, res) {
    const rawCategory = req.params.category ? req.params.category.trim() : "";
    if (!rawCategory) {
        return res.status(400).json({
            success: false,
            error: "Category name cannot be empty."
        });
    }

    const items = productStore.findAll({ category: rawCategory });

    return res.status(200).json({
        success: true,
        category: rawCategory,
        count: items.length,
        data: items
    });
}

function getProduct(req, res) {
    const product = productStore.findById(req.productId);
    if (!product) {
        return res.status(404).json({
            success: false,
            error: `Product with ID ${req.productId} not found.`
        });
    }

    return res.status(200).json({
        success: true,
        data: product
    });
}

function createProduct(req, res) {
    const existing = productStore.findBySku(req.validatedProduct.sku);
    if (existing) {
        return res.status(409).json({
            success: false,
            error: `A product with SKU "${req.validatedProduct.sku}" already exists.`
        });
    }

    const created = productStore.create(req.validatedProduct);

    return res.status(201).json({
        success: true,
        message: "Product added successfully.",
        data: created
    });
}

function updateProduct(req, res) {
    const existing = productStore.findById(req.productId);
    if (!existing) {
        return res.status(404).json({
            success: false,
            error: `Product with ID ${req.productId} not found.`
        });
    }

    const skuConflict = productStore.findBySku(req.validatedProduct.sku, req.productId);
    if (skuConflict) {
        return res.status(409).json({
            success: false,
            error: `Another product already uses SKU "${req.validatedProduct.sku}".`
        });
    }

    const updated = productStore.update(req.productId, req.validatedProduct);

    return res.status(200).json({
        success: true,
        message: "Product updated successfully.",
        data: updated
    });
}

function deleteProduct(req, res) {
    const removed = productStore.remove(req.productId);
    if (!removed) {
        return res.status(404).json({
            success: false,
            error: `Product with ID ${req.productId} not found.`
        });
    }

    return res.status(200).json({
        success: true,
        message: "Product deleted successfully.",
        data: removed
    });
}

module.exports = {
    listProducts,
    listCategories,
    filterByCategory,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
};
