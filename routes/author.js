const express = require("express");
const router = express.Router();
const {addAuthor,getAllAuthors,getAuthorById,updateAuthor,deleteAuthor,getBooksByAuthor} = require("../controller/author.controller");
console.log("author route loaded");


router.post("/addauthors", addAuthor);
router.put("/updateauthors/:id", updateAuthor);
router.get("/getallauthors", getAllAuthors);
router.get("/getbyidauthors/:id", getAuthorById);
router.delete("/deleteauthors/:id", deleteAuthor);
router.get("/getbookauthors/:id/books", getBooksByAuthor);

module.exports = router;
 