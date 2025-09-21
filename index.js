//creamos el titulo

const container = document.getElementById("app");
const title = document.createElement("h1");
title.textContent = "meet your favorite books";

container.insertAdjacentElement("afterbegin", title);

//const bookRef = fetch('books.json')

//crear un libro (crearlo como funcion con parametros)\
function createBook(cover, bookTitle, pages, synopsis) {
  const bookContainer = document.createElement("div");
  const titleEl = document.createElement("h2");
  const pagesEl = document.createElement("span");
  const synopsisEl = document.createElement("p");
  const coverEl = document.createElement("img");

  //agrego contenido

  titleEl.textContent = bookTitle;
  pagesEl.textContent = `paginas:  ${pages}`;
  synopsisEl.textContent = synopsis;

  coverEl.src = cover;
  coverEl.style.width = "200px";
  coverEl.alt = bookTitle;

  //meto los datos al contenedor que ya declare
  bookContainer.appendChild(coverEl);
  bookContainer.appendChild(titleEl);
  bookContainer.appendChild(pagesEl);
  bookContainer.appendChild(synopsisEl);

  return bookContainer;
}

//crear contenedor para libros

/*
const bookList = createBook(
  "./img/33.jpg",
  "the lord of the rings",
  600,
  "The Lord of the Rings is an epic fantasy novel by J.R.R. Tolkien that follows the journey of a young hobbit, Frodo Baggins, who inherits a powerful and dangerous ring. Joined by a fellowship of companions, he must travel across Middle-earth to destroy the One Ring in the fires of Mount Doom, while the dark lord Sauron seeks to reclaim it and conquer the world."
);

container.append(bookDiv);
bookDiv.append(bookList);*/

//hacer fecth de los libros y mostrarlos con la funcion createBook()
//un metodo es una funcion dentro de un objeto
async function getBooks() {
  const response = await fetch("books.json");
  const data = await response.json();
  return data.library;
}
//agregar libros al contenedor

const bookDiv = document.getElementById("bookDiv");
async function insertBooks() {
  const books = await getBooks();
  for (let i = 0; i <= books.length; i++) {
    const bookFromFecth = books[i].book;
    const book = createBook(
      bookFromFecth.cover,
      bookFromFecth.title,
      bookFromFecth.pages,
      bookFromFecth.synopsis
    );
    bookDiv.appendChild(book);
  }
}

insertBooks();