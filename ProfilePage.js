import React from "react";

function ProfilePage() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          style={styles.image}
        />

        <h1>Jawahar</h1>

        <p>Email: jawahar@gmail.com</p>

        <p>Role: Book Publisher</p>

        <button style={styles.button}>Edit Profile</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#121212",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "#1f1f1f",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    color: "white",
    width: "300px",
  },

  image: {
    width: "100px",
    marginBottom: "20px",
  },

  button: {
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    background: "#00cec9",
    color: "white",
    cursor: "pointer",
  },
};

export default ProfilePage;