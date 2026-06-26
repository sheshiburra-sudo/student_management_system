import React, { useState, useEffect } from "react";
import "./App.css";
import Form from "./components/Form";
import Table from "./components/Table";

function App() {
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // Add User
  const addUser = (user) => {
    const updatedUsers = [...users, user];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  // Delete User
  const deleteUser = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  // Edit User
  const editUser = (index) => {
    setEditIndex(index);
  };

  // Update User
  const updateUser = (user) => {
    const updatedUsers = [...users];
    updatedUsers[editIndex] = user;
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setEditIndex(null);
  };

  return (
    <div className="container">
      <h1>React Local Storage CRUD</h1>

      <Form
        addUser={addUser}
        updateUser={updateUser}
        editUser={editIndex !== null ? users[editIndex] : null}
      />

      <Table
        users={users}
        editUser={editUser}
        deleteUser={deleteUser}
      />
    </div>
  );
}

export default App;