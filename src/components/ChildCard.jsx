import React from "react";

export default function ChildCard({ child }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>{child.name}</h3>
      <p>Age: {child.age}</p>
      <p>Favorite Color: {child.favColor}</p>
      <p>Nickname: {child.nickName}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "16px",
    borderRadius: "10px",
    width: "220px",
    background: "#fafafa",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.05)",
    margin: "10px",
  },
  name: {
    marginBottom: "10px",
  },
};
