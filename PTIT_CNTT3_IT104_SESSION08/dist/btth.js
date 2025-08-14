class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find((book) => book.id === id);
    }
    remove(id) {
        this.books = this.books.filter((book) => {
            book.id != id;
        });
    }
    updateBook(id, newBook) {
        const index = this.books.findIndex((book) => book.id == id);
        if (index !== -1) {
            this.books[index] = newBook;
        }
    }
    listBooks() {
        return this.books;
    }
    findBooksByTitleOrAuthor(randomInput) {
        this.books = this.books.filter((book) => book.title == randomInput || book.author == randomInput);
    }
    findBooksByYear(year) {
        return this.books.filter((book) => book.year == year);
    }
}
const library = new Library();
const book1 = new Book(0, "sach1", "Nguyen Van A", 2025);
const book2 = new Book(1, "sach2", "Nguyen Van B", 2023);
const book3 = new Book(2, "sach3", "Nguyen Van C", 2024);
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
console.log(library.listBooks());
