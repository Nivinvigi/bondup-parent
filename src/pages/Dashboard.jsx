import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase/config";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  // Wait for Firebase to load the logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        loadChildren(currentUser.uid);
      } else {
        // If no user, redirect to login
        window.location.href = "/login";
      }
    });

    return () => unsubscribe();
  }, []);

  const loadChildren = (parentId) => {
    const q = query(
      collection(db, "children"),
      where("parentId", "==", parentId)
    );

    onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setChildren(list);
      setLoading(false);
    });
  };

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Children</h2>

      <button onClick={() => (window.location.href = "/add-child")}>
        Add Child
      </button>

      <div style={{ marginTop: "20px" }}>
        {children.length === 0 && <p>No children added yet.</p>}

        {children.map((child) => (
          <div
            key={child.id}
            style={{
              border: "1px solid #aaa",
              padding: "10px",
              marginBottom: "12px",
              borderRadius: "8px",
            }}
          >
            <h3>
              {child.name} (Age {child.age})
            </h3>
            <p>
              <b>Skill:</b> {child.skill}
            </p>
            <p>
              <b>Interests:</b> {child.interests.join(", ")}
            </p>

            <button
              onClick={() =>
                (window.location.href = `/child/${child.id}`)
              }
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
