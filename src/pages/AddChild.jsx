import React, { useState } from "react";
import { db, auth } from "../firebase/config";
import { addDoc, collection } from "firebase/firestore";

const AddChild = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [skill, setSkill] = useState("");
  const [interests, setInterests] = useState("");

  const handleSubmit = async (e) => {
    console.log("Submitting child form...");

    e.preventDefault();

    const parent = auth.currentUser;

    if (!parent) {
      alert("You must be logged in");
      return;
    }

    await addDoc(collection(db, "children"), {
      parentId: parent.uid,
      name,
      age,
      skill,
      interests: interests.split(",").map((i) => i.trim()),
      createdAt: new Date(),
    });

    alert("Child Added!");
    window.location.href = "/dashboard";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Child</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Child Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        /><br /><br />

        <input
          type="text"
          placeholder="Skill (e.g. Football, Drawing)"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        /><br /><br />

        <input
          type="text"
          placeholder="Interests (comma separated)"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
        /><br /><br />

        <button type="submit">Save</button>
      </form>

      <button style={{ marginTop: "10px" }}
        onClick={() => (window.location.href = "/dashboard")}
      >
        Go Back
      </button>
    </div>
  );
};

export default AddChild;
