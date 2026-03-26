import React, { Component } from 'react';

class BookForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      author: '',
      price: '',
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const { title, author, price } = this.state;
    if (!title || !author || !price) return;

    this.props.onAddBook({
      title,
      author,
      price: parseFloat(price),
      available: true,
    });

    this.setState({ title: '', author: '', price: '' });
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Add a Book</h2>
        <input
          name="title"
          value={this.state.title}
          onChange={this.handleChange}
          placeholder="Title"
        />
        <input
          name="author"
          value={this.state.author}
          onChange={this.handleChange}
          placeholder="Author"
        />
        <input
          name="price"
          type="number"
          step="0.01"
          value={this.state.price}
          onChange={this.handleChange}
          placeholder="Price"
        />
        <button type="submit">Add Book</button>
      </form>
    );
  }
}

export default BookForm;
