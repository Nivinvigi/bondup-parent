import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { Link } from "react-router-dom";
import ChildCard from "../components/ChildCard";
import { onAuthStateChanged } from "firebase/auth";

export default function Dashboard() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (!user) return; // not logged in

    const q = query(
      collection(db, "children"),
      where("parentId", "==", user.uid)
    );

    onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setChildren(list);
      setLoading(false);
    });
  });

  return () => unsubscribe();
}, []);


  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Children</h1>

      <Link to="/add-child">
        <button>Add Child</button>
      </Link>

      <div style={styles.grid}>
        {children.length > 0 ? (
          children.map((child) => <ChildCard key={child.id} child={child} />)
        ) : (
          <p>No children added yet.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    marginTop: "20px",
    display: "flex",
    flexWrap: "wrap",
  },
};
