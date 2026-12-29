const SKU_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{1,23}$/;

function validateIdParam(req, res, next) {
    const rawId = req.params.id;
    if (!/^\d+$/.test(rawId)) {
        return res.status(400).json({
            success: false,
            error: "Invalid product ID. ID must be a positive integer."
        });
    }

    const parsed = Number(rawId);
    if (!Number.isSafeInteger(parsed) || parsed <= 0) {
        return res.status(400).json({
            success: false,
            error: "Invalid product ID. ID must be a positive integer."
        });
    }

    req.productId = parsed;
    return next();
}

function validateProductPayload(req, res, next) {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({
            success: false,
            error: "Request body must be a valid JSON object."
        });
    }

    const errors = {};

    const sku = typeof body.sku === "string" ? body.sku.trim().toUpperCase() : "";
    if (!sku) {
        errors.sku = "SKU is required.";
    } else if (!SKU_PATTERN.test(sku)) {
        errors.sku = "SKU must be 2-24 characters using letters, numbers, hyphens, or underscores.";
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name) {
        errors.name = "Product name is required.";
    } else if (name.length < 2 || name.length > 100) {
        errors.name = "Product name must be between 2 and 100 characters.";
    }

    const category = typeof body.category === "string" ? body.category.trim() : "";
    if (!category) {
        errors.category = "Category is required.";
    } else if (category.length < 2 || category.length > 50) {
        errors.category = "Category must be between 2 and 50 characters.";
    }

    const price = Number(body.price);
    if (body.price === undefined || body.price === null || body.price === "") {
        errors.price = "Price is required.";
    } else if (!Number.isFinite(price) || price <= 0) {
        errors.price = "Price must be a number greater than 0.";
    }

    const stock = Number(body.stock);
    if (body.stock === undefined || body.stock === null || body.stock === "") {
        errors.stock = "Stock quantity is required.";
    } else if (!Number.isInteger(stock) || stock < 0) {
        errors.stock = "Stock quantity must be a non-negative integer.";
    }

    let description = "";
    if (body.description !== undefined && body.description !== null) {
        if (typeof body.description !== "string") {
            errors.description = "Description must be text.";
        } else {
            description = body.description.trim();
            if (description.length > 400) {
                errors.description = "Description must not exceed 400 characters.";
            }
        }
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            error: "Validation failed.",
            details: errors
        });
    }

    req.validatedProduct = {
        sku,
        name,
        category,
        price: Number(price.toFixed(2)),
        stock,
        description
    };

    return next();
}

module.exports = {
    validateIdParam,
    validateProductPayload
};
