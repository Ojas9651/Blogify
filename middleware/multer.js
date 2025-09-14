const express = require('express');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file,cb)=> {
        return cb(null, "./uploads");
    },
    filename: (req, file, cb)=> {
        return cb(null, `${Date.now()}_${file.originalname}`);
    }
});

const upload = multer({storage});

app.set('view engine', 'ejs');
app.set('views', './views');

app.get("/upload", (req, res)=>{
    res.render("homepage");
});

app.post("/upload", upload.single("filename"), (req, res)=> {
    console.log("File Uploaded");
    res.end("File Uploaded");
})

app.listen(PORT, ()=>{
    console.log("Server Started at port 8000");
});