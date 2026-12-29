const INITIAL_PRODUCTS = [
    {
        id: 1,
        sku: "ELEC-101",
        name: "Mechanical Keyboard",
        category: "Electronics",
        price: 3499,
        stock: 18,
        description: "Compact 75% wired mechanical keyboard with tactile switches.",
        createdAt: "2026-10-01T09:00:00.000Z",
        updatedAt: "2026-10-01T09:00:00.000Z"
    },
    {
        id: 2,
        sku: "ACC-204",
        name: "Ergonomic Laptop Stand",
        category: "Accessories",
        price: 1299,
        stock: 32,
        description: "Foldable aluminum laptop riser with six adjustable heights.",
        createdAt: "2026-10-02T10:30:00.000Z",
        updatedAt: "2026-10-02T10:30:00.000Z"
    },
    {
        id: 3,
        sku: "OFF-309",
        name: "LED Desk Lamp",
        category: "Office",
        price: 1599,
        stock: 14,
        description: "Dimmable study lamp with warm, neutral, and cool light modes.",
        createdAt: "2026-10-03T12:15:00.000Z",
        updatedAt: "2026-10-03T12:15:00.000Z"
    },
    {
        id: 4,
        sku: "AUD-412",
        name: "Wireless Over-Ear Headphones",
        category: "Audio",
        price: 4999,
        stock: 9,
        description: "Bluetooth headphones with 40-hour battery life and clear mic.",
        createdAt: "2026-10-04T15:45:00.000Z",
        updatedAt: "2026-10-04T15:45:00.000Z"
    },
    {
        id: 5,
        sku: "ACC-218",
        name: "USB-C Multiport Hub",
        category: "Accessories",
        price: 1899,
        stock: 25,
        description: "7-in-1 USB-C hub with HDMI, USB 3.0, SD reader, and PD charging.",
        createdAt: "2026-10-05T08:20:00.000Z",
        updatedAt: "2026-10-05T08:20:00.000Z"
    }
];

let products = INITIAL_PRODUCTS.map((item) => ({ ...item }));
let nextId = INITIAL_PRODUCTS.length + 1;

function clone(product) {
    return product ? { ...product } : null;
}

function findAll({ search, category } = {}) {
    let result = products;

    if (category && category.trim() !== "") {
        const target = category.trim().toLowerCase();
        result = result.filter((p) => p.category.toLowerCase() === target);
    }

    if (search && search.trim() !== "") {
        const term = search.trim().toLowerCase();
        result = result.filter(
            (p) =>
                p.name.toLowerCase().includes(term) ||
                p.sku.toLowerCase().includes(term) ||
                p.category.toLowerCase().includes(term) ||
                (p.description && p.description.toLowerCase().includes(term))
        );
    }

    return result.map(clone);
}

function findById(id) {
    const match = products.find((p) => p.id === id);
    return clone(match);
}

function findBySku(sku, excludeId = null) {
    const normalized = sku.trim().toLowerCase();
    const match = products.find(
        (p) => p.sku.toLowerCase() === normalized && p.id !== excludeId
    );
    return clone(match);
}

function getCategories() {
    const seen = new Map();
    for (const product of products) {
        const key = product.category.toLowerCase();
        if (!seen.has(key)) {
            seen.set(key, product.category);
        }
    }
    return Array.from(seen.values()).sort((a, b) => a.localeCompare(b));
}

function create({ sku, name, category, price, stock, description = "" }) {
    const now = new Date().toISOString();
    const product = {
        id: nextId++,
        sku,
        name,
        category,
        price,
        stock,
        description,
        createdAt: now,
        updatedAt: now
    };
    products.push(product);
    return clone(product);
}

function update(id, updates) {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
        return null;
    }

    const updated = {
        ...products[index],
        ...updates,
        id: products[index].id,
        createdAt: products[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    products[index] = updated;
    return clone(updated);
}

function remove(id) {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
        return null;
    }
    const [deleted] = products.splice(index, 1);
    return clone(deleted);
}

function resetStore() {
    products = INITIAL_PRODUCTS.map((item) => ({ ...item }));
    nextId = INITIAL_PRODUCTS.length + 1;
}

module.exports = {
    findAll,
    findById,
    findBySku,
    getCategories,
    create,
    update,
    remove,
    resetStore
};
