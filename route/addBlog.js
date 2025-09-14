const express = require('express');
const multer = require('multer');
const path = require('path');
const User = require("../model/user");
const Blog = require("../model/blogSchema");

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.resolve('./public/uploads/'));
    },
    filename: function (req, file, cb) {
      const fileName = `${Date.now()}-${file.originalname}`;
      cb(null, fileName);
    }
  });
  
const upload = multer({ storage: storage });

router.get("/", async (req, res)=>{
    res.render("addBlog", {
        user: req.user
    })
});

router.post("/add-blog", upload.single("coverImage") , async (req, res)=>{
 const {title, body} = req.body;
    const blog = await Blog.create({
        title,
        body,
        createdBy: req.user,
        coverImageURL: `uploads/${req.file.filename}`
    });
    res.render("addBlog", {
        user: req.user
    });
 res.redirect("/");
});

module.exports = router;