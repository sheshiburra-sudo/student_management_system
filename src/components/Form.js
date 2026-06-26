import React, { useState, useEffect } from "react";

function Form({ addUser, updateUser, editUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Load data into form when Edit is clicked
  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [editUser]);

  // Save or Update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "") {
      alert("Please enter Name and Email");
      return;
    }

    const user = {
      name,
      email,
    };

    if (editUser) {
      updateUser(user);
    } else {
      addUser(user);
    }

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">
        {editUser ? "Update" : "Save"}
      </button>

    </form>
  );
}

export default Form;