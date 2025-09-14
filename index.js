const express = require('express');
const path = require("path");
const router = require("./route/user");
const addBlogRouter = require("./route/addBlog");
const { databaseConnection } = require('./connection');
const cookieParser= require('cookie-parser');
const {checkAuthentication} = require('./middleware/user');

const app = express();
const PORT = 8000;

databaseConnection("mongodb://localhost:27017/blogging_application").then(()=> {
    console.log("Database Connected");
}).catch((err)=> {
    console.log(err);
});

app.use(express.urlencoded({extended: false}));
app.use("/user", router);
app.use(cookieParser());
app.use(checkAuthentication('token'));


app.set("view engine", "ejs");
app.set("views", path.resolve("view"));

app.get("/", (req, res)=> {
    res.render("homepage", {
        user: req.user
    });
});

app.get("/logout", (req, res)=> {
    res.clearCookie("token").redirect("/user/signin");
});

app.use("/add-new-blog", addBlogRouter);


app.listen(8000, ()=>{
    console.log(`Server started at PORT - ${PORT}`);
});