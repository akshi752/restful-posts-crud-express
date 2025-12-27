const express=require("express");
const app=express();
const path=require("path");
const port=8080;
const methodOverride=require("method-override");

// for overriding post and get request in forms
app.use(methodOverride('_method'))

// for creating universal unique identifiers (ids)
const{v4:uuidv4}=require("uuid");

//setting up paths
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"public")));

//middlewares for parsing data
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.listen(port,()=>{
console.log(`port ${port} is listening`);
});

let posts = [
  {
    username: "akshita",
    content: "Consistency is often discussed as the key to learning programming, but in reality, motivation fluctuates a lot during the journey. How do experienced developers stay disciplined on days when progress feels slow or self-doubt kicks in?",
    id: uuidv4()
  },
  {
    username: "rahul_dev",
    content: "Many students struggle with deciding whether they should focus heavily on data structures and algorithms or build projects alongside it. What approach has worked best for those who have successfully cracked internships or placements?",
    id: uuidv4()
  },
  {
    username: "neha_tech",
    content: "While learning backend development with Node.js and Express, beginners often follow tutorials but face issues when building independently. What are the most common mistakes learners make, and how can they avoid becoming overly dependent on tutorials?",
    id: uuidv4()
  },
  {
    username: "campuslife",
    content: "Managing college academics, internships, coding practice, and personal life can feel overwhelming for students. How do people create a balanced routine without experiencing burnout or losing focus on their long-term goals?",
    id: uuidv4()
  }
];

app.get("/posts",(req,res)=>{
res.render("index",{posts});
})
app.get("/posts/new",(req,res)=>{
    res.render("new");
})
app.post("/posts",(req,res)=>{
    let{username,content }=req.body;
    let id=uuidv4();
    posts.push({username,content,id});
    res.redirect("/posts");
})
app.get("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("show",{post});
})

app.get("/posts/:id/edit",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("edit",{post});
})

app.patch("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let newContent=req.body.content;
    let post=posts.find((p)=>id===p.id);
    post.content=newContent;
    res.redirect("/posts");
})
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");
})
