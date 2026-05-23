import React, { useState } from "react";

function PublishBookPage() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
  });

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Book Published Successfully!");

    console.log(book);

    setBook({
      title: "",
      author: "",
      price: "",
    });
  };

  return (
    <div style={styles.container}>
      <h1>Publish Book</h1>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={book.author}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={book.price}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Publish
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    minHeight: "100vh",
    background: "#121212",
    color: "white",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "300px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
  },

  button: {
    padding: "12px",
    background: "#00b894",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default PublishBookPage;