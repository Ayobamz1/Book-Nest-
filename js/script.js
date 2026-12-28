let books = JSON.parse(localStorage.getItem("books")) || [];

// FORM ELEMENTS
let addBookForm = document.getElementById("add-book-form");
let bookTitle = document.getElementById("book-title");
let bookAuthor = document.getElementById("book-author");
let bookGenre = document.getElementById("book-genre");
let bookYear = document.getElementById("book-year");
let bookCover = document.getElementById("book-cover");
let bookStatus = document.getElementById("book-status");

// BOOK DISPLAY
let booksGrid = document.getElementById("books-grid");
let emptyState = document.getElementById("empty-state");

// DASHBOARD STATISTICS
let totalBooks = document.getElementById("total-books");
let availableBooks = document.getElementById("available-books");
let borrowedBooks = document.getElementById("borrowed-books");

// SEARCH AND FILTERS
let searchInput = document.getElementById("search-input");
let genreFilter = document.getElementById("genre-filter");
let statusFilter = document.getElementById("status-filter");

const addBook = () => {
    let newBook = {
        id: Date.now(),
        title: bookTitle.value,
        author: bookAuthor.value,
        genre: bookGenre.value,
        year: bookYear.value,
        cover: bookCover.value,
        status: bookStatus.value
    }

    books.push(newBook);

    localStorage.setItem("books", JSON.stringify(books));

    addBookForm.reset();
};

addBookForm.onsubmit = (event) => {
    event.preventDefault();
    addBook();
}

