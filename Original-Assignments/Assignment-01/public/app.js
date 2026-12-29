const API_BASE = "/api/products";

const elements = {
    tableBody: document.getElementById("productTableBody"),
    emptyState: document.getElementById("emptyState"),
    resultsMeta: document.getElementById("resultsMeta"),
    searchInput: document.getElementById("searchInput"),
    categoryFilter: document.getElementById("categoryFilter"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    openAddBtn: document.getElementById("openAddBtn"),
    statCount: document.getElementById("statCount"),
    statCategories: document.getElementById("statCategories"),
    statUnits: document.getElementById("statUnits"),
    statValue: document.getElementById("statValue"),
    productModal: document.getElementById("productModal"),
    modalTitle: document.getElementById("modalTitle"),
    productForm: document.getElementById("productForm"),
    productId: document.getElementById("productId"),
    skuInput: document.getElementById("skuInput"),
    categoryInput: document.getElementById("categoryInput"),
    nameInput: document.getElementById("nameInput"),
    priceInput: document.getElementById("priceInput"),
    stockInput: document.getElementById("stockInput"),
    descriptionInput: document.getElementById("descriptionInput"),
    formAlert: document.getElementById("formAlert"),
    saveProductBtn: document.getElementById("saveProductBtn"),
    viewModal: document.getElementById("viewModal"),
    viewDetails: document.getElementById("viewDetails"),
    deleteModal: document.getElementById("deleteModal"),
    deleteProductName: document.getElementById("deleteProductName"),
    confirmDeleteBtn: document.getElementById("confirmDeleteBtn"),
    toastStack: document.getElementById("toastStack")
};

let pendingDeleteId = null;
let searchTimer = null;

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(amount);
}

function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    elements.toastStack.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

function openModal(modal) {
    modal.classList.remove("hidden");
}

function closeModal(modal) {
    modal.classList.add("hidden");
}

function clearFormErrors() {
    elements.formAlert.classList.add("hidden");
    elements.formAlert.textContent = "";
    document.querySelectorAll(".field-error").forEach((el) => {
        el.textContent = "";
    });
}

function applyFieldErrors(details = {}) {
    Object.entries(details).forEach(([field, message]) => {
        const target = document.querySelector(`[data-error="${field}"]`);
        if (target) {
            target.textContent = message;
        }
    });
}

async function fetchCategories() {
    const previous = elements.categoryFilter.value;
    const response = await fetch(`${API_BASE}/categories`);
    const payload = await response.json();
    if (!response.ok) {
        return;
    }

    elements.categoryFilter.innerHTML = "";
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "All Categories";
    elements.categoryFilter.appendChild(defaultOpt);

    payload.data.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        elements.categoryFilter.appendChild(option);
    });

    if (payload.data.includes(previous)) {
        elements.categoryFilter.value = previous;
    }

    elements.statCategories.textContent = String(payload.data.length);
}

function updateStats(products) {
    elements.statCount.textContent = String(products.length);
    const totalUnits = products.reduce((sum, item) => sum + item.stock, 0);
    const totalValue = products.reduce((sum, item) => sum + item.price * item.stock, 0);
    elements.statUnits.textContent = totalUnits.toLocaleString("en-IN");
    elements.statValue.textContent = formatCurrency(totalValue);
}

function buildActionButton(label, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.addEventListener("click", onClick);
    return button;
}

function renderProducts(products) {
    elements.tableBody.innerHTML = "";
    updateStats(products);

    if (products.length === 0) {
        elements.emptyState.classList.remove("hidden");
        elements.resultsMeta.textContent = "0 products";
        return;
    }

    elements.emptyState.classList.add("hidden");
    elements.resultsMeta.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;

    products.forEach((product) => {
        const row = document.createElement("tr");

        const skuCell = document.createElement("td");
        const skuPill = document.createElement("span");
        skuPill.className = "sku-pill";
        skuPill.textContent = product.sku;
        skuCell.appendChild(skuPill);

        const nameCell = document.createElement("td");
        const titleEl = document.createElement("div");
        titleEl.className = "product-title";
        titleEl.textContent = product.name;
        nameCell.appendChild(titleEl);
        if (product.description) {
            const descEl = document.createElement("span");
            descEl.className = "product-desc";
            descEl.textContent = product.description;
            nameCell.appendChild(descEl);
        }

        const catCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = "cat-badge";
        badge.textContent = product.category;
        catCell.appendChild(badge);

        const priceCell = document.createElement("td");
        priceCell.className = "num";
        priceCell.textContent = formatCurrency(product.price);

        const stockCell = document.createElement("td");
        stockCell.className = "num";
        if (product.stock === 0) {
            stockCell.classList.add("stock-zero");
        } else if (product.stock <= 5) {
            stockCell.classList.add("stock-low");
        }
        stockCell.textContent = String(product.stock);

        const actionsCell = document.createElement("td");
        actionsCell.className = "actions-col";
        actionsCell.appendChild(
            buildActionButton("View", "btn btn-ghost btn-sm", () => handleView(product.id))
        );
        actionsCell.appendChild(
            buildActionButton("Edit", "btn btn-ghost btn-sm", () => handleOpenEdit(product.id))
        );
        actionsCell.appendChild(
            buildActionButton("Delete", "btn btn-danger btn-sm", () => handleOpenDelete(product))
        );

        row.append(skuCell, nameCell, catCell, priceCell, stockCell, actionsCell);
        elements.tableBody.appendChild(row);
    });
}

async function loadProducts() {
    try {
        const params = new URLSearchParams();
        const search = elements.searchInput.value.trim();
        const category = elements.categoryFilter.value;

        if (search) params.set("q", search);
        if (category) params.set("category", category);

        const query = params.toString() ? `?${params.toString()}` : "";
        const response = await fetch(`${API_BASE}${query}`);
        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.error || "Unable to fetch products.");
        }

        renderProducts(payload.data);
    } catch (error) {
        elements.resultsMeta.textContent = "Failed to load";
        showToast(error.message || "Network error while loading products.", "error");
    }
}

async function handleView(id) {
    try {
        const response = await fetch(`${API_BASE}/${id}`);
        const payload = await response.json();
        if (!response.ok) {
            throw new Error(payload.error || "Could not load product details.");
        }

        const p = payload.data;
        const rows = [
            ["ID", String(p.id)],
            ["SKU", p.sku],
            ["Name", p.name],
            ["Category", p.category],
            ["Price", formatCurrency(p.price)],
            ["Stock", String(p.stock)],
            ["Description", p.description || "—"],
            ["Created", new Date(p.createdAt).toLocaleString("en-IN")],
            ["Updated", new Date(p.updatedAt).toLocaleString("en-IN")]
        ];

        elements.viewDetails.innerHTML = "";
        rows.forEach(([label, value]) => {
            const wrapper = document.createElement("div");
            wrapper.className = "detail-row";
            const dt = document.createElement("dt");
            dt.textContent = label;
            const dd = document.createElement("dd");
            dd.textContent = value;
            wrapper.append(dt, dd);
            elements.viewDetails.appendChild(wrapper);
        });

        openModal(elements.viewModal);
    } catch (error) {
        showToast(error.message, "error");
    }
}

function handleOpenAdd() {
    clearFormErrors();
    elements.productForm.reset();
    elements.productId.value = "";
    elements.modalTitle.textContent = "Add Product";
    elements.saveProductBtn.textContent = "Add Product";
    openModal(elements.productModal);
    elements.skuInput.focus();
}

async function handleOpenEdit(id) {
    try {
        const response = await fetch(`${API_BASE}/${id}`);
        const payload = await response.json();
        if (!response.ok) {
            throw new Error(payload.error || "Unable to fetch product.");
        }

        const p = payload.data;
        clearFormErrors();
        elements.productId.value = String(p.id);
        elements.skuInput.value = p.sku;
        elements.categoryInput.value = p.category;
        elements.nameInput.value = p.name;
        elements.priceInput.value = String(p.price);
        elements.stockInput.value = String(p.stock);
        elements.descriptionInput.value = p.description || "";
        elements.modalTitle.textContent = `Edit Product (#${p.id})`;
        elements.saveProductBtn.textContent = "Save Changes";
        openModal(elements.productModal);
    } catch (error) {
        showToast(error.message, "error");
    }
}

function handleOpenDelete(product) {
    pendingDeleteId = product.id;
    elements.deleteProductName.textContent = `${product.name} (${product.sku})`;
    openModal(elements.deleteModal);
}

async function handleFormSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const id = elements.productId.value;
    const body = {
        sku: elements.skuInput.value,
        name: elements.nameInput.value,
        category: elements.categoryInput.value,
        price: elements.priceInput.value,
        stock: elements.stockInput.value,
        description: elements.descriptionInput.value
    };

    try {
        const response = await fetch(id ? `${API_BASE}/${id}` : API_BASE, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
        const payload = await response.json();

        if (!response.ok) {
            if (payload.details) {
                applyFieldErrors(payload.details);
            }
            elements.formAlert.textContent = payload.error || "Could not save product.";
            elements.formAlert.classList.remove("hidden");
            return;
        }

        closeModal(elements.productModal);
        showToast(payload.message || "Product saved.");
        await fetchCategories();
        await loadProducts();
    } catch (error) {
        elements.formAlert.textContent = "Network error. Please try again.";
        elements.formAlert.classList.remove("hidden");
    }
}

async function handleConfirmDelete() {
    if (!pendingDeleteId) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/${pendingDeleteId}`, {
            method: "DELETE"
        });
        const payload = await response.json();
        if (!response.ok) {
            throw new Error(payload.error || "Delete failed.");
        }

        pendingDeleteId = null;
        closeModal(elements.deleteModal);
        showToast(payload.message || "Product deleted.");
        await fetchCategories();
        await loadProducts();
    } catch (error) {
        showToast(error.message, "error");
    }
}

elements.openAddBtn.addEventListener("click", handleOpenAdd);
elements.productForm.addEventListener("submit", handleFormSubmit);
elements.confirmDeleteBtn.addEventListener("click", handleConfirmDelete);

elements.searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadProducts, 200);
});

elements.categoryFilter.addEventListener("change", loadProducts);

elements.resetFiltersBtn.addEventListener("click", () => {
    elements.searchInput.value = "";
    elements.categoryFilter.value = "";
    loadProducts();
});

document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.close);
        if (modal) closeModal(modal);
    });
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) closeModal(backdrop);
    });
});

(async function init() {
    await fetchCategories();
    await loadProducts();
})();
