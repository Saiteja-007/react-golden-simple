import React, { Component } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import Header from './components/Header';

// BREAKING: Class components with legacy patterns
// React 18 works with class components but StrictMode
// will double-mount in dev mode (behavioral change)
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      books: [
        { id: 1, title: 'Pride and Prejudice', author: 'Jane Austen', price: 8.99, available: true },
        { id: 2, title: 'Oliver Twist', author: 'Charles Dickens', price: 9.99, available: true },
        { id: 3, title: 'War and Peace', author: 'Leo Tolstoy', price: 14.99, available: false },
      ],
      searchTerm: '',
    };
  }

  addBook = (book) => {
    this.setState(prevState => ({
      books: [...prevState.books, { ...book, id: Date.now() }]
    }));
  };

  removeBook = (id) => {
    this.setState(prevState => ({
      books: prevState.books.filter(book => book.id !== id)
    }));
  };

  toggleAvailability = (id) => {
    // BREAKING: In React 18 with automatic batching, this behaves differently
    // In React 17, updates inside setTimeout are NOT batched
    // In React 18, ALL updates are automatically batched
    setTimeout(() => {
      this.setState(prevState => ({
        books: prevState.books.map(book =>
          book.id === id ? { ...book, available: !book.available } : book
        )
      }));
    }, 0);
  };

  setSearchTerm = (term) => {
    this.setState({ searchTerm: term });
  };

  getFilteredBooks = () => {
    const { books, searchTerm } = this.state;
    if (!searchTerm) return books;
    return books.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  render() {
    return (
      <div className="app">
        <Header
          bookCount={this.state.books.length}
          onSearch={this.setSearchTerm}
        />
        <main>
          <BookForm onAddBook={this.addBook} />
          <BookList
            books={this.getFilteredBooks()}
            onRemove={this.removeBook}
            onToggle={this.toggleAvailability}
          />
        </main>
      </div>
    );
  }
}

export default App;
