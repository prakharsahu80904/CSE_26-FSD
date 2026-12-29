const request = require("supertest");
const app = require("../app");
const productStore = require("../models/productStore");

beforeEach(() => {
    productStore.resetStore();
});

describe("Product Management REST API", () => {
    describe("GET /api/health", () => {
        test("returns server health status", async () => {
            const res = await request(app).get("/api/health");
            expect(res.status).toBe(200);
            expect(res.body).toEqual({ success: true, status: "ok" });
        });
    });

    describe("GET /api/products", () => {
        test("returns all seeded products", async () => {
            const res = await request(app).get("/api/products");
            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.count).toBe(5);
            expect(Array.isArray(res.body.data)).toBe(true);
        });

        test("searches products by name, SKU, or description (case-insensitive)", async () => {
            const byName = await request(app).get("/api/products?q=keyboard");
            expect(byName.status).toBe(200);
            expect(byName.body.count).toBe(1);
            expect(byName.body.data[0].sku).toBe("ELEC-101");

            const bySku = await request(app).get("/api/products?q=aud-412");
            expect(bySku.status).toBe(200);
            expect(bySku.body.count).toBe(1);

            const byDesc = await request(app).get("/api/products?q=hdmi");
            expect(byDesc.status).toBe(200);
            expect(byDesc.body.count).toBe(1);
        });

        test("filters products by category query param (case-insensitive)", async () => {
            const res = await request(app).get("/api/products?category=accessories");
            expect(res.status).toBe(200);
            expect(res.body.count).toBe(2);
            expect(res.body.data.every((p) => p.category === "Accessories")).toBe(true);
        });

        test("combines search and category filter together", async () => {
            const res = await request(app).get("/api/products?category=Accessories&q=stand");
            expect(res.status).toBe(200);
            expect(res.body.count).toBe(1);
            expect(res.body.data[0].name).toBe("Ergonomic Laptop Stand");
        });

        test("returns empty array when no products match", async () => {
            const res = await request(app).get("/api/products?q=nonexistent-item-xyz");
            expect(res.status).toBe(200);
            expect(res.body.count).toBe(0);
            expect(res.body.data).toEqual([]);
        });
    });

    describe("GET /api/products/categories & /category/:category", () => {
        test("returns sorted distinct categories", async () => {
            const res = await request(app).get("/api/products/categories");
            expect(res.status).toBe(200);
            expect(res.body.data).toEqual(["Accessories", "Audio", "Electronics", "Office"]);
        });

        test("filters products by category path param", async () => {
            const res = await request(app).get("/api/products/category/Office");
            expect(res.status).toBe(200);
            expect(res.body.category).toBe("Office");
            expect(res.body.count).toBe(1);
        });
    });

    describe("GET /api/products/:id", () => {
        test("returns a single product for a valid ID", async () => {
            const res = await request(app).get("/api/products/1");
            expect(res.status).toBe(200);
            expect(res.body.data.id).toBe(1);
            expect(res.body.data.sku).toBe("ELEC-101");
        });

        test("returns 404 when product ID does not exist", async () => {
            const res = await request(app).get("/api/products/999");
            expect(res.status).toBe(404);
            expect(res.body.success).toBe(false);
        });

        test("returns 400 for invalid non-numeric ID", async () => {
            const res = await request(app).get("/api/products/abc");
            expect(res.status).toBe(400);
            expect(res.body.success).toBe(false);
        });

        test("returns 400 for zero or negative ID", async () => {
            const resZero = await request(app).get("/api/products/0");
            const resNeg = await request(app).get("/api/products/-5");
            expect(resZero.status).toBe(400);
            expect(resNeg.status).toBe(400);
        });
    });

    describe("POST /api/products", () => {
        test("creates a new product with normalized SKU and returns 201", async () => {
            const res = await request(app)
                .post("/api/products")
                .send({
                    sku: " peri-900 ",
                    name: "Wireless Mouse",
                    category: "Accessories",
                    price: 899.5,
                    stock: 40,
                    description: "Lightweight optical wireless mouse."
                });

            expect(res.status).toBe(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data.id).toBe(6);
            expect(res.body.data.sku).toBe("PERI-900");
            expect(res.body.data.price).toBe(899.5);
            expect(res.body.data.stock).toBe(40);
        });

        test("rejects duplicate SKU with 409", async () => {
            const res = await request(app)
                .post("/api/products")
                .send({
                    sku: "elec-101",
                    name: "Duplicate Item",
                    category: "Electronics",
                    price: 1000,
                    stock: 5
                });

            expect(res.status).toBe(409);
            expect(res.body.success).toBe(false);
        });

        test("returns 400 with field-level details on invalid payload", async () => {
            const res = await request(app)
                .post("/api/products")
                .send({
                    sku: "x",
                    name: "A",
                    category: "",
                    price: -10,
                    stock: 2.5
                });

            expect(res.status).toBe(400);
            expect(res.body.details).toHaveProperty("sku");
            expect(res.body.details).toHaveProperty("name");
            expect(res.body.details).toHaveProperty("category");
            expect(res.body.details).toHaveProperty("price");
            expect(res.body.details).toHaveProperty("stock");
        });

        test("returns 400 for malformed JSON body", async () => {
            const res = await request(app)
                .post("/api/products")
                .set("Content-Type", "application/json")
                .send("{ invalid-json ");

            expect(res.status).toBe(400);
            expect(res.body.error).toMatch(/Malformed JSON/i);
        });
    });

    describe("PUT /api/products/:id", () => {
        test("updates an existing product while keeping its ID", async () => {
            const res = await request(app)
                .put("/api/products/2")
                .send({
                    sku: "ACC-204",
                    name: "Pro Laptop Stand",
                    category: "Accessories",
                    price: 1499,
                    stock: 20,
                    description: "Updated aluminum stand."
                });

            expect(res.status).toBe(200);
            expect(res.body.data.id).toBe(2);
            expect(res.body.data.name).toBe("Pro Laptop Stand");
            expect(res.body.data.price).toBe(1499);
        });

        test("returns 409 when updating SKU to one used by another product", async () => {
            const res = await request(app)
                .put("/api/products/2")
                .send({
                    sku: "ELEC-101",
                    name: "Conflict Item",
                    category: "Accessories",
                    price: 1200,
                    stock: 10
                });

            expect(res.status).toBe(409);
        });

        test("returns 404 when updating a missing product", async () => {
            const res = await request(app)
                .put("/api/products/999")
                .send({
                    sku: "NEW-999",
                    name: "Ghost Product",
                    category: "Office",
                    price: 500,
                    stock: 2
                });

            expect(res.status).toBe(404);
        });
    });

    describe("DELETE /api/products/:id", () => {
        test("deletes an existing product and removes it from future reads", async () => {
            const delRes = await request(app).delete("/api/products/3");
            expect(delRes.status).toBe(200);
            expect(delRes.body.data.id).toBe(3);

            const getRes = await request(app).get("/api/products/3");
            expect(getRes.status).toBe(404);

            const listRes = await request(app).get("/api/products");
            expect(listRes.body.count).toBe(4);
        });

        test("returns 404 when deleting a non-existent product", async () => {
            const res = await request(app).delete("/api/products/999");
            expect(res.status).toBe(404);
        });
    });

    describe("Error handling for unknown routes", () => {
        test("returns 404 JSON for unknown API route", async () => {
            const res = await request(app).get("/api/unknown-endpoint");
            expect(res.status).toBe(404);
            expect(res.body.success).toBe(false);
        });
    });
});
