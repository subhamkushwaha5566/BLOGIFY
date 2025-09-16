require('dotenv').config()

const express=require('express');
const path=require('path')
const mongoose=require('mongoose')
const cookieParser=require('cookie-parser')

const Blog=require('./models/blog')

const userRoute=require("./routes/user");
const blogRoute=require("./routes/blog");

const { checkForAuthenticationCookie } = require('./middlewares/authentication');

const app=express();
const PORT=process.env.PORT || 5000;

 mongoose.connect(process.env.MONGO_URL).then(e => console.log(`mongodb connected`))

app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(checkForAuthenticationCookie("token"))
app.use(express.static(path.resolve("./public/images")))

app.set("view engine","ejs")
app.set("views",path.resolve("./views"))

app.get("/",async (req , res)=>{
    const allBlogs=await (await Blog.find({}));
    res.render("home" ,{
        user:req.user,
        blogs:allBlogs,
    })
})

app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});


app.use("/user",userRoute)
app.use("/blog",blogRoute)

app.listen(PORT ,()=> console.log(`Server is live at ${PORT}`))