import React from "react";

function ViewBooksPage() {
  const books = [
    {
      id: 1,
      title: "Harry Potter",
      author: "J.K Rowling",
    },

    {
      id: 2,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
    },

    {
      id: 3,
      title: "Atomic Habits",
      author: "James Clear",
    },
  ];

  return (
    <div style={styles.container}>
      <h1>Available Books</h1>

      <div style={styles.grid}>
        {books.map((book) => (
          <div key={book.id} style={styles.card}>
            <h2>{book.title}</h2>

            <p>{book.author}</p>

            <button style={styles.button}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#121212",
    minHeight: "100vh",
    color: "white",
    padding: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
    marginTop: "30px",
  },

  card: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "10px",
  },

  button: {
    marginTop: "10px",
    padding: "10px",
    border: "none",
    background: "#0984e3",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default ViewBooksPage;