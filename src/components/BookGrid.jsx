import { useState } from "react";
import BookCard from "./BookCard.jsx";
import AddCard from "./AddCard.jsx";
import Modal from "./Modal.jsx";
import books from "../../data/books.json";

export default function BookGrid() {
  // Initialize books with selected property set to false
  const [booksList, setBooksList] = useState(
    books.map((book) => ({ ...book, selected: false }))
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = (bookData) => {
    // Add new book with selected: false
    const newBook = {
      ...bookData,
      selected: false,
    };
    setBooksList([...booksList, newBook]);
    setIsModalOpen(false);
  };

  const handleDeleteClick = () => {
    // Delete the selected book
    setBooksList(booksList.filter((book) => !book.selected));
  };

  const handleUpdateClick = () => {
    // No-op for now
  };

  const handleBookClick = (bookId) => {
    setBooksList(
      booksList.map((book) => {
        const currentBookId = book.isbn13 ?? book.title;
        if (currentBookId === bookId) {
          // Toggle the clicked book's selected state
          return { ...book, selected: !book.selected };
        } else {
          // Deselect all other books (only one can be selected at a time)
          return { ...book, selected: false };
        }
      })
    );
  };

  return (
    <main className="content">
      <div className="grid">
        {/* Add button = its own column in the grid */}
        <AddCard onClick={handleAddClick} />
        
        {/* Update and Delete buttons */}
        <button onClick={handleUpdateClick}>Update</button>
        <button onClick={handleDeleteClick}>Delete</button>

        {/* Render list from books.json */}
        {booksList.map((book, i) => {
          const bookId = book.isbn13 ?? i;
          return (
            <BookCard
              key={bookId}
              book={book}
              isSelected={book.selected}
              onClick={() => handleBookClick(bookId)}
            />
          );
        })}
      </div>
      <Modal isOpen={isModalOpen} onClose={handleModalClose} onSubmit={handleModalSubmit} />
    </main>
  );
}
