const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4 : uuidv4 } =require('uuid');
const methodOverride = require('method-override');

app.use(methodOverride('_method'));


 

app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static( path.join(__dirname, "public")));




let posts = [{
    id:uuidv4(),
    username:"Nir Gupta",
    content:"I am insterested in web dev"

},{
     id:uuidv4(),
    username:"alex gupta",
    content:"I am a disco dancer"

},{
     id:uuidv4(),
    username:"Niraj Gupta",
    content:"wanna be a data scientist"

}
];

app.get("/posts", (req, res) =>{
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req, res) =>{
    res.render("new.ejs");
});

app.post("/posts", (req, res) =>{
    
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("/posts");
});

app.get("/posts/:id",(req, res) =>{
   let {id} = req.params;
   let post = posts.find((p) => id === p.id);
   res.render("show.ejs",{post});
});

app.patch("/posts/:id",(req, res) =>{
    let {id} = req.params;
    let newCnt = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newCnt;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req, res) =>{
   let {id} = req.params;
   let post = posts.find((p) => id === p.id);
   res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req, res) =>{
   let {id} = req.params;
  posts = posts.filter((p) => id !== p.id);
   console.log(`delete post${posts}`);
   res.redirect("/posts");
});

app.listen(port, () =>{
    console.log(`app is listening on port ${port}`);
});