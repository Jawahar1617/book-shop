import React from "react";

function BuyBooksPage() {
  return (
    <div style={styles.container}>
      <h1>Buy Books</h1>

      <div style={styles.card}>
        <h2>Atomic Habits</h2>

        <p>Price: ₹499</p>

        <button style={styles.button}>Buy Now</button>
      </div>

      <div style={styles.card}>
        <h2>Rich Dad Poor Dad</h2>

        <p>Price: ₹399</p>

        <button style={styles.button}>Buy Now</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#121212",
    minHeight: "100vh",
    color: "white",
  },

  card: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
  },

  button: {
    padding: "10px 20px",
    border: "none",
    background: "#6c5ce7",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default BuyBooksPage;