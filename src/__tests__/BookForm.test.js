import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookForm from '../components/BookForm';

test('renders form fields', () => {
  render(<BookForm onAddBook={() => {}} />);
  expect(screen.getByPlaceholderText(/Title/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Author/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Price/i)).toBeInTheDocument();
});

test('calls onAddBook with form data', () => {
  const mockAddBook = jest.fn();
  render(<BookForm onAddBook={mockAddBook} />);

  fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: 'Test Book' } });
  fireEvent.change(screen.getByPlaceholderText(/Author/i), { target: { value: 'Test Author' } });
  fireEvent.change(screen.getByPlaceholderText(/Price/i), { target: { value: '12.99' } });
  fireEvent.click(screen.getByText(/Add Book/i));

  expect(mockAddBook).toHaveBeenCalledWith({
    title: 'Test Book',
    author: 'Test Author',
    price: 12.99,
    available: true,
  });
});

test('clears form after submission', () => {
  render(<BookForm onAddBook={() => {}} />);

  const titleInput = screen.getByPlaceholderText(/Title/i);
  fireEvent.change(titleInput, { target: { value: 'Test' } });
  fireEvent.change(screen.getByPlaceholderText(/Author/i), { target: { value: 'Author' } });
  fireEvent.change(screen.getByPlaceholderText(/Price/i), { target: { value: '5' } });
  fireEvent.click(screen.getByText(/Add Book/i));

  expect(titleInput.value).toBe('');
});

test('does not submit with empty fields', () => {
  const mockAddBook = jest.fn();
  render(<BookForm onAddBook={mockAddBook} />);
  fireEvent.click(screen.getByText(/Add Book/i));
  expect(mockAddBook).not.toHaveBeenCalled();
});
