import { useEffect, useState } from "react";
import { deleteBook, getAllBooks, updateBook } from "../services/book.service";
import { type BookDto } from "../types/BookDto";
import EditBook from "./EditBook";
import DeleteBook from "./DeleteBook";
// import DeleteBook from "./DeleteBook";

function Home() {
  const [books, setBooks] = useState<BookDto[]>([]);

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState<BookDto | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<BookDto | null>(null);

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = () => {
    getAllBooks()
      .then((response) => {
        console.log("response = ", response.data);
        setBooks(response.data);
      })
      .catch((error) => {
        console.log("error = ", error);
      });
  };

  const handleEdit = (book: BookDto) => {
    setBookToEdit(book);
    setIsEditDialogOpen(true);
  };

  const handleOnClose = () => {
    setBookToEdit(null);
    setIsEditDialogOpen(false);
  };

  const handleUpdateBook = (updatedBook: BookDto, bookCoverFile?: File) => {
    const submitData = new FormData();

    submitData.append("bookDtoJson", JSON.stringify(updatedBook));

    if (bookCoverFile) {
      submitData.append("file", bookCoverFile);
    }

    updateBook(submitData, updatedBook.isbn)
      .then((response) => {
        console.log("Update book response = ", response);
        getBooks();
        handleOnClose();
      })
      .catch((error) => {
        console.log("Error updating book : ", error);
      });
  };

  // const handleDelete = (book: BookDto) => {};
// ...

const handleDelete = (book: BookDto) => {
  setBookToDelete(book);
  setIsDeleteDialogOpen(true);
};

const handleCancelDelete = () => {
  setBookToDelete(null);
  setIsDeleteDialogOpen(false);
};

const handleConfirmDelete = () => {
  if (!bookToDelete) return;

  deleteBook(bookToDelete.isbn)
    .then(() => {
      console.log("Book deleted successfully");
      getBooks();
    })
    .catch((error) => {
      console.error("Error deleting book: ", error);
    })
    .finally(() => {
      setBookToDelete(null);
      setIsDeleteDialogOpen(false);
    });
};



  return (
    <>
      <h1 className="text-center mt-12 text-5xl font-extrabold text-gray-900 tracking-tight">
   List of Books
</h1>

<div className="container mx-auto px-6 py-16">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
    {books.map((book) => (
      <div
        key={book.isbn}
        className="bg-white/60 backdrop-blur-md border border-gray-200 shadow-lg rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 group"
      >
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition">
            {book.title}
          </h2>
          <p className="text-gray-600 mt-1 text-sm">
             <strong>Author:</strong> {book.author}
          </p>
          <p className="text-gray-600 text-sm">
             <strong>Price:</strong> ${book.price}
          </p>
        </div>

        <div className="flex mt-6 space-x-3">
          <button
            onClick={() => handleEdit(book)}
            className="flex-1 bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-sm py-2 rounded-xl shadow hover:scale-105 transition"
          >
             Edit
          </button>
          <button
            onClick={() => handleDelete(book)}
            className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm py-2 rounded-xl shadow hover:scale-105 transition"
          >
             Delete
          </button>
        </div>
      </div>
    ))}
  </div>
</div>




      {bookToEdit && (
        <EditBook
          book={bookToEdit}
          isOpen={isEditDialogOpen}
          onClose={handleOnClose}
          onSubmit={handleUpdateBook}
        />
      )}

      {/* {bookToDelete && <DeleteBook />}   */}
      {bookToDelete && (
  <DeleteBook
    isOpen={isDeleteDialogOpen}
    book={bookToDelete}
    onCancel={handleCancelDelete}
    onConfirm={handleConfirmDelete}
  />
)}

    </>
  );
}

export default Home;