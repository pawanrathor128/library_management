const db = require("../config/db");

async function getAllBooks(req, res) {
  try {
    const [result] = await db.query(`
      SELECT 
        b.book_id,
        b.title,
        b.publication_year,
        b.price,
        a.name AS author_name
      FROM Books b
      JOIN authers a ON b.auth_id = a.auth_id
    `);

    res.json({
      success: true,
      data: result,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

async function getAuthors(req, res) {
  try {
    const [result] = await db.query("SELECT auth_id, name FROM authers");
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addBook(req, res) {
  try {
    const { title, auth_id, publication_year, price } = req.body;

    await db.query(
      `INSERT INTO Books (title, auth_id, publication_year, price)
       VALUES (?, ?, ?, ?)`,
      [title, auth_id, publication_year, price]
    );

    res.json({ success: true, message: "Book added successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

async function getBookById(req, res) {
  try {
    const [result] = await db.query("SELECT * FROM Books WHERE book_id = ?", [
      req.params.id,
    ]);

    res.json(result[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateBook(req, res) {
  try {
    const { title, auth_id, publication_year, price } = req.body;

    await db.query(
      `UPDATE Books 
       SET title=?, auth_id=?, publication_year=?, price=?
       WHERE book_id=?`,
      [title, auth_id, publication_year, price, req.params.id]
    );

    res.json({ success: true, message: "Book updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteBook(req, res) {
  try {
    await db.query("DELETE FROM Books WHERE book_id = ?", [req.params.id]);

    res.json({ success: true, message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function searchBooks(req, res) {
  try {
    const { keyword } = req.query;

    const [result] = await db.query(
      `
      SELECT 
        b.book_id,
        b.title,
        b.publication_year,
        b.price,
        a.name AS authorname
      FROM Books b
      JOIN authers a ON b.auth_id = a.auth_id
      WHERE b.title LIKE ? OR a.name LIKE ?
      `,
      [`%${keyword}%`, `%${keyword}%`]
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getAllBooks,
  getAuthors,
  addBook,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
};
