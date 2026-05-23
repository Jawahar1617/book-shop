import React from "react";

function AboutPage() {
  return (
    <div style={styles.container}>
      <h1>About Book CMS</h1>

      <p>
        Welcome to the Book CMS platform. This application helps users
        publish, manage, view, and buy books online.
      </p>

      <div style={styles.card}>
        <h2>Features</h2>

        <ul>
          <li>📚 Publish Books</li>
          <li>🛒 Buy Books</li>
          <li>👤 User Profiles</li>
          <li>📖 View All Books</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    color: "white",
    background: "#121212",
    minHeight: "100vh",
  },

  card: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
  },
};

export default AboutPage;