const axios = require('axios');

const API_URL = 'http://localhost:5000';

// 1. async/await
const getAllBooks = async () => {
  try {
    const response = await axios.get(`${API_URL}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 2. Promise callbacks (.then/.catch)
const getBooksByISBN = (isbn) => {
  return axios.get(`${API_URL}/isbn/${encodeURIComponent(isbn)}`)
    .then(response => response.data)
    .catch(error => { throw error; });
};

// 3. async/await
const getBooksByAuthor = async (author) => {
  try {
    const response = await axios.get(`${API_URL}/author/${encodeURIComponent(author)}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 4. Promise callbacks (.then/.catch)
const getBooksByTitle = (title) => {
  return axios.get(`${API_URL}/title/${encodeURIComponent(title)}`)
    .then(response => response.data)
    .catch(error => { throw error; });
};

module.exports = { getAllBooks, getBooksByISBN, getBooksByAuthor, getBooksByTitle };   