const db = require("../config/db");

async function getAllAuthors(req, res) {
  try {
    const [result] = await db.query(
      "SELECT auth_id, name, email, country FROM authers"
    );

    res.status(200).json({
      message: "All Authors fetched successfully",
      data: result,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "server error",
    });
  }
}

async function addAuthor(req, res) {
  try {
    console.log(req.body);
    const { name, email, country } = req.body;
    console.log(name, email, country);

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    await db.query(
      "INSERT INTO authers (name, email, country) VALUES (?, ?, ?)",
      [name, email, country]
    );

    res.json({ message: "Author added successfully" });
  } catch (err) {
    console.error("DB error", err);

    res.status(500).json({
      success: false,
      message: err.message,
      code: err.code,
    });
  }
}

async function getAuthorById(req, res) {
  try {
    const [result] = await db.query("SELECT * FROM authers WHERE auth_id = ?", [
      req.params.id,
    ]);

    res.json(result[0]);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "server error",
    });
  }
}

async function updateAuthor(req, res) {
  try {
    const { name, email, country } = req.body;
    const autherid = req.params.id;

    await db.query(
      `UPDATE authers 
       SET name = ?, email = ?, country = ?
       WHERE auth_id = ?`,
      [name, email, country, autherid]
    );

    res.json({
      success: true,
      message: "Author detail updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

async function deleteAuthor(req, res) {
  try {
    console.log("re aayi");
    console.log(req.params.id);

    await db.query("DELETE FROM Books WHERE auth_id = ?", [req.params.id]);

    await db.query("DELETE FROM authers WHERE auth_id = ?", [req.params.id]);

    res.json({
      success: true,
      message: "Author deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "something is wrong",
    });
  }
}

async function getBooksByAuthor(req, res) {
  try {
    const [result] = await db.query(
      `
      SELECT 
        b.book_id,
        b.title,
        b.publication_year,
        b.price
      FROM Books b
      WHERE b.auth_id = ?
      `,
      [req.params.id]
    );

    res.json({
      success: true,
      message: "all Books fetched successfully",
      data: result,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch books" });
  }
}

module.exports = {
  getAllAuthors,
  addAuthor,
  getAuthorById,
  updateAuthor,
  deleteAuthor,
  getBooksByAuthor,
};
