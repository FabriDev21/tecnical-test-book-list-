//creamos el titulo

const container = document.getElementById("app");
const title = document.createElement("h1");
title.textContent = "meet your favorite books";

container.insertAdjacentElement("afterbegin", title);

//const bookRef = fetch('books.json')

//crear un libro (crearlo como funcion con parametros)\
function createBook(cover, bookTitle, pages, synopsis) {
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
  container.appendChild(coverEl);
  container.appendChild(titleEl);
  container.appendChild(pagesEl);
  container.appendChild(synopsisEl);

  return bookList;
}

//crear contenedor para libros

const bookContainer = document.getElementById("bookContainer");
const bookList = createBook(
  "./img/33.jpg",
  "the lord of the rings",
  600,
  "The Lord of the Rings is an epic fantasy novel by J.R.R. Tolkien that follows the journey of a young hobbit, Frodo Baggins, who inherits a powerful and dangerous ring. Joined by a fellowship of companions, he must travel across Middle-earth to destroy the One Ring in the fires of Mount Doom, while the dark lord Sauron seeks to reclaim it and conquer the world."
);

container.append(bookContainer);
bookContainer.append(bookList);

//hacer fecth de los libros y mostrarlos con la funcion book
//agregar libros al contenedor
