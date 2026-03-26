import React, { Component } from 'react';

class BookList extends Component {
  componentWillUnmount() {
    // Modal cleanup handled by React 18 automatic unmounting
  }

  // BREAKING: setState on unmounted component
  // React 17 warns about this, React 18 removes the warning
  // but the pattern is still incorrect
  handleAsyncUpdate = (bookId) => {
    setTimeout(() => {
      this.setState({ lastUpdated: bookId });
    }, 1000);
  };

  constructor(props) {
    super(props);
    this.state = { lastUpdated: null };
  }

  render() {
    const { books, onRemove, onToggle } = this.props;

    if (books.length === 0) {
      return <p>No books found.</p>;
    }

    return (
      <div className="book-list">
        <h2>Books</h2>
        <ul>
          {books.map(book => (
            <li key={book.id} className={book.available ? 'available' : 'unavailable'}>
              <strong>{book.title}</strong> by {book.author}
              <span> - ${book.price.toFixed(2)}</span>
              <span> [{book.available ? 'Available' : 'Unavailable'}]</span>
              <button onClick={() => onToggle(book.id)}>Toggle</button>
              <button onClick={() => onRemove(book.id)}>Remove</button>
            </li>
          ))}
        </ul>
        <div id="book-modal"></div>
      </div>
    );
  }
}

export default BookList;
