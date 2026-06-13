const express = require("express");
const router= express.Router();
const{addbooks,getallbooks,getbookbyid,updatebook,deletebookbyid}= require("../Controllers/bookController");

router.post("/",addbooks);
router.get("/",getallbooks);
router.get("/:id",getbookbyid);
router.patch("/:id",updatebook);
router.delete("/:id",deletebookbyid);
module.exports= router;