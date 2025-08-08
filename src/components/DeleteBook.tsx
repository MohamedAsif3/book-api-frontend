import React from "react";
import { type BookDto } from "../types/BookDto";

interface DeleteBookProps {
  isOpen: boolean;
  book: BookDto;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteBook: React.FC<DeleteBookProps> = ({ isOpen, book, onCancel, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-md shadow-md w-96">
        <h2 className="text-lg font-bold mb-4">Confirm Deletion</h2>
        <p>Are you sure you want to delete <strong>{book.title}</strong>?</p>
        <div className="flex justify-end mt-6 space-x-4">
          <button
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-md"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
