const form = document.getElementById("bookForm");

const bookId = document.getElementById("bookId");
const title = document.getElementById("title");
const author = document.getElementById("author");
const year = document.getElementById("year");

const bookList = document.getElementById("bookList");

const message = document.getElementById("message");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");


// =====================================
// GET - Load all books
// =====================================

async function loadBooks() {

    try {

        const response = await fetch("/api/books");

        const books = await response.json();

        bookList.innerHTML = "";

        if (books.length === 0) {

            bookList.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;">
                        No books available
                    </td>
                </tr>
            `;

            return;
        }


        books.forEach(book => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${book.id}</td>

                <td>${book.title}</td>

                <td>${book.author}</td>

                <td>${book.year}</td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editBook(${book.id})">
                        ✏️ Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteBook(${book.id})">
                        🗑️ Delete
                    </button>

                </td>
            `;

            bookList.appendChild(row);

        });

    }

    catch (error) {

        showMessage(
            "Unable to load books",
            "error"
        );

    }
}


// =====================================
// POST / PUT - Add or Update Book
// =====================================

form.addEventListener("submit", async function (event) {

    event.preventDefault();


    const data = {

        title: title.value,

        author: author.value,

        year: year.value

    };


    const id = bookId.value;


    try {

        let response;


        // PUT
        if (id) {

            response = await fetch(`/api/books/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)

            });

        }

        // POST
        else {

            response = await fetch("/api/books", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)

            });

        }


        const result = await response.json();


        if (!response.ok) {

            showMessage(result.message, "error");

            return;
        }


        showMessage(result.message, "success");


        resetForm();

        loadBooks();

    }

    catch (error) {

        showMessage(
            "Something went wrong",
            "error"
        );

    }

});


// =====================================
// Edit Book
// =====================================

async function editBook(id) {

    try {

        const response = await fetch("/api/books");

        const books = await response.json();

        const book = books.find(b => b.id === id);


        if (!book) {

            showMessage(
                "Book not found",
                "error"
            );

            return;
        }


        bookId.value = book.id;

        title.value = book.title;

        author.value = book.author;

        year.value = book.year;


        formTitle.textContent = "Update Book";

        submitBtn.textContent = "Update Book";

        cancelBtn.style.display = "inline-block";


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    catch (error) {

        showMessage(
            "Unable to edit book",
            "error"
        );

    }
}


// =====================================
// DELETE - Delete Book
// =====================================

async function deleteBook(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this book?"
    );


    if (!confirmDelete) {
        return;
    }


    try {

        const response = await fetch(
            `/api/books/${id}`,
            {
                method: "DELETE"
            }
        );


        const result = await response.json();


        if (!response.ok) {

            showMessage(
                result.message,
                "error"
            );

            return;
        }


        showMessage(
            result.message,
            "success"
        );


        loadBooks();

    }

    catch (error) {

        showMessage(
            "Unable to delete book",
            "error"
        );

    }
}


// =====================================
// Cancel Edit
// =====================================

function cancelEdit() {

    resetForm();

}


// =====================================
// Reset Form
// =====================================

function resetForm() {

    form.reset();

    bookId.value = "";

    formTitle.textContent = "Add New Book";

    submitBtn.textContent = "Add Book";

    cancelBtn.style.display = "none";

}


// =====================================
// Show Message
// =====================================

function showMessage(text, type) {

    message.innerHTML = `
        <div class="${type}">
            ${text}
        </div>
    `;


    setTimeout(() => {

        message.innerHTML = "";

    }, 3000);

}


// =====================================
// Load books when page opens
// =====================================

loadBooks();