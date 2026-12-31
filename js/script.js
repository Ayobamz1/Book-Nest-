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

// DELETE MODAL
let deleteModal = document.getElementById("delete-modal");
let cancelDelete = document.getElementById("cancel-delete");
let confirmDelete = document.getElementById("confirm-delete");

let selectedBookId = null;

const addBook = () => {
  let newBook = {
    id: Date.now(),
    title: bookTitle.value,
    author: bookAuthor.value,
    genre: bookGenre.value,
    year: bookYear.value,
    cover: bookCover.value,
    status: bookStatus.value,
  };

  books.push(newBook);

  localStorage.setItem("books", JSON.stringify(books));

  addBookForm.reset();

  filterBooks();
};

addBookForm.onsubmit = (event) => {
  event.preventDefault();
  addBook();
};

// const displayBooks = () => {
//   booksGrid.innerHTML = "";

//   if (books.length === 0) {
//     emptyState.style.display = "block";
//   } else {
//     emptyState.style.display = "none";

//     books.forEach((book) => {
//       booksGrid.innerHTML += `
//         <div class="book-card">
//           <h3>${book.title}</h3>
//           <p>${book.author}</p>
//           <p>${book.genre}</p>
//           <p>${book.year}</p>
//           <p>${book.status}</p>
//         </div>`;

//       let bookCard = document.createElement("div");

//       bookCard.classList.add("book-card");

//       bookCard.innerHTML = `
//         <h3>${book.title}</h3>
//         <p>${book.author}</p>
//         <p>${book.genre}</p>
//         <p>${book.year}</p>
//         <p>${book.status}</p>`;

//         booksGrid.appendChild(bookCard);
//     });
//   }
// };

const updateStatistics = () => {
  totalBooks.textContent = books.length;
  availableBooks.textContent = books.filter(
    (book) => book.status === "Available",
  ).length;
  borrowedBooks.textContent = books.filter(
    (book) => book.status === "Borrowed",
  ).length;
};

const displayBooks = (bookList = books) => {
  booksGrid.innerHTML = "";

  if (bookList.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";

    bookList.forEach((book) => {
      let coverHTML = "";

      if (book.cover) {
        coverHTML = `
          <img src="${book.cover}" alt="${book.title} cover"
          class="book-cover">`;
      } else {
        coverHTML = `
          <div class="book-cover-placeholder">
            <span>${book.title}</span>
            <small>BOOKNEST</small>
          </div>`;
      }

      booksGrid.innerHTML += `
        <div class="book-card">

          <div class="book-cover-wrapper">
            ${coverHTML}
          </div>

          <div class="book-info">

            <span class="book-category">
              ${book.genre}
            </span>

            <h3>${book.title}</h3>

            <p class="book-author">
              By ${book.author}
            </p>

            <p class="book-year">
              Published: ${book.year}
            </p>

            <div class="book-actions">

              <span class="book-status ${
                book.status === "Available"
                  ? "status-available"
                  : "status-borrowed"
              }">
                ${book.status}
              </span>

              <button class="status-btn" onclick="changeBookStatus(${book.id})">
                Change Status
              </button>

              <button class="delete-btn" onclick="deleteBook(${book.id})">
                Delete
              </button>
            </div>
          </div>
        </div>`;
    });
  }

  updateStatistics();
};
displayBooks();

const changeBookStatus = (id) => {
  let selectedBook = books.find((book) => book.id === id);

  if (!selectedBook) {
    return;
  }

  if (selectedBook.status === "Available") {
    selectedBook.status = "Borrowed";
  } else {
    selectedBook.status = "Available";
  }

  localStorage.setItem("books", JSON.stringify(books));

  filterBooks();
};

// const deleteBook = (id) => {
//   let confirmDelete = confirm("Are you sure you wanna delte this.");

//   if (confirmDelete) {
//     books = books.filter((book) => book.id !== id);

//     localStorage.setItem("books", JSON.stringify(books));

//     displayBooks();
//   }
// };

const deleteBook = (id) => {
  selectedBookId = id;

  deleteModal.style.display = "flex";
};

cancelDelete.onclick = () => {
  deleteModal.style.display = "none";
  selectedBookId = null;
};

confirmDelete.onclick = () => {
  books = books.filter((book) => book.id !== selectedBookId);

  localStorage.setItem("books", JSON.stringify(books));

  deleteModal.style.display = "none";

  selectedBookId = null;

  filterBooks();
};

const filterBooks = () => {
  let searchValue = searchInput.value.toLowerCase();
  let selectedGenre = genreFilter.value;
  let selectedStatus = statusFilter.value;

  let filteredBooks = books.filter((book) => {
    let matchesSearch =
      book.title.toLowerCase().includes(searchValue) ||
      book.author.toLowerCase().includes(searchValue);

    let matchesGenre = selectedGenre === "all" || book.genre === selectedGenre;

    let matchesStatus =
      selectedStatus === "all" || book.status === selectedStatus;

    return matchesSearch && matchesGenre && matchesStatus;
  });

  displayBooks(filteredBooks);
};

searchInput.oninput = filterBooks;
genreFilter.onchange = filterBooks;
statusFilter.onchange = filterBooks;

// MOBILE SIDEBAR
let menuToggle = document.getElementById("menu-toggle");
let sidebar = document.querySelector(".sidebar");
let sidebarOverlay = document.getElementById("sidebar-overlay");
let sidebarClose = document.getElementById("sidebar-close");

if (menuToggle && sidebar && sidebarOverlay && sidebarClose) {

  const closeSidebar = () => {
    sidebar.classList.remove("show-sidebar");
    sidebarOverlay.classList.remove("show-overlay");
    document.body.classList.remove("menu-open");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  };

  menuToggle.onclick = () => {
    let isOpen = sidebar.classList.toggle("show-sidebar");

    sidebarOverlay.classList.toggle("show-overlay");
    document.body.classList.toggle("menu-open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  };

  sidebarClose.onclick = closeSidebar;

  sidebarOverlay.onclick = closeSidebar;

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.onclick = closeSidebar;
  });

  document.onclick = (event) => {
    if (
      sidebar.classList.contains("show-sidebar") &&
      !sidebar.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeSidebar();
    }
  };
}
