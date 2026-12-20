const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = {};

const authenticated = express.Router();

// Login
authenticated.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }
  if (users[username] === password) {
    req.session.user = username;
    return res.status(200).json({ message: "Login successful", username: username });
  }
  return res.status(403).json({ message: "Invalid credentials" });
});

// Add or update review
authenticated.put("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review;
  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }
  if (!review) {
    return res.status(400).json({ message: "Review is required" });
  }
  const user = req.session.user;
  if (books[isbn].reviews[user]) {
    books[isbn].reviews[user] = review;
    return res.status(200).json({ message: "Review updated", reviews: books[isbn].reviews });
  }
  books[isbn].reviews[user] = review;
  return res.status(201).json({ message: "Review added", reviews: books[isbn].reviews });
});

// Delete review
authenticated.delete("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const user = req.session.user;
  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }
  if (books[isbn].reviews[user]) {
    delete books[isbn].reviews[user];
    return res.status(200).json({ message: "Review deleted", reviews: books[isbn].reviews });
  }
  return res.status(404).json({ message: "Review not found" });
});

module.exports.authenticated = authenticated;
module.exports.users = users;
module.exports.isValid = (username, password) => users[username] === password;   