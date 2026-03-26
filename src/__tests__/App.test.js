import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

test('renders bookstore header', () => {
  render(<App />);
  expect(screen.getByText(/Bookstore/i)).toBeInTheDocument();
});

test('displays initial books', () => {
  render(<App />);
  expect(screen.getByText(/Pride and Prejudice/i)).toBeInTheDocument();
  expect(screen.getByText(/Oliver Twist/i)).toBeInTheDocument();
  expect(screen.getByText(/War and Peace/i)).toBeInTheDocument();
});

test('shows book count in header', () => {
  render(<App />);
  expect(screen.getByText(/3 books/i)).toBeInTheDocument();
});

test('can search books', () => {
  render(<App />);
  const searchInput = screen.getByPlaceholderText(/Search books/i);
  fireEvent.change(searchInput, { target: { value: 'Austen' } });
  expect(screen.getByText(/Pride and Prejudice/i)).toBeInTheDocument();
  expect(screen.queryByText(/Oliver Twist/i)).not.toBeInTheDocument();
});

test('can remove a book', () => {
  render(<App />);
  const removeButtons = screen.getAllByText(/Remove/i);
  fireEvent.click(removeButtons[0]);
  expect(screen.queryByText(/Pride and Prejudice/i)).not.toBeInTheDocument();
  expect(screen.getByText(/2 books/i)).toBeInTheDocument();
});

test('can add a book', () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: 'Emma' } });
  fireEvent.change(screen.getByPlaceholderText(/Author/i), { target: { value: 'Jane Austen' } });
  fireEvent.change(screen.getByPlaceholderText(/Price/i), { target: { value: '7.99' } });
  fireEvent.click(screen.getByText(/Add Book/i));
  expect(screen.getByText(/Emma/i)).toBeInTheDocument();
  expect(screen.getByText(/4 books/i)).toBeInTheDocument();
});

test('shows availability status', () => {
  render(<App />);
  expect(screen.getAllByText(/Available/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Unavailable/i)).toBeInTheDocument();
});
