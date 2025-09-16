const {Router} =require('express')
const User=require("../models/user")
const router=Router();

router.get("/signin",(req,res)=>{
    res.render("signin")
})

router.get("/signup",(req,res)=>{
    res.render("signup")
})


router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const token = await User.matchPasswordAndGenerateToken(email, password);

    return res
      .cookie("token", token, { httpOnly: true })
      .redirect("/");
  } catch (error) {
    if (res.headersSent) return; // ✅ stop duplicate send
    return res.render("signin", { error: "Incorrect Email or Password" });
  }
});

router.get("/logout",(req,res)=>{
    res.clearCookie("token").redirect("/")
})

router.post("/signup", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    await User.create({ fullname, email, password });
    return res.redirect("/user/signin");
  } catch (err) {
    if (res.headersSent) return; 
    return res.render("signup", { error: "Email already exists" });
  }
});



module.exports=router;