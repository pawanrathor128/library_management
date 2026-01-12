const express = require("express");
const router = express.Router();
const {getAllBooks, getAuthors, addBook, getBookById, updateBook, deleteBook, searchBooks} = require("../controller/book.controller");

router.get("/getallbooks", getAllBooks);
router.get("/getauthors",getAuthors);
router.post("/addbooks",addBook);
router.get("/getbookbyid/:id",getBookById);
router.put("/updatebooks/:id",updateBook);
router.delete("/deletebooks/:id",deleteBook);
router.get("/search", searchBooks);
 
module.exports = router;
