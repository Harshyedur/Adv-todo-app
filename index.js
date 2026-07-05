const bcrypt = require("bcrypt")
const express = require("express")
const {UserModel , TodoModel} = require("./db");
const {auth , secret } = require("./auth")
const mongoose = require("mongoose");
const JWT =  require("jsonwebtoken");
const app = express();
const {z} = require("zod");
mongoose.connect("mongodb+srv://harshyedur:p7UEvoYSraQ4Yihp@cluster0.kxehgpq.mongodb.net/todo-app-database")
app.use(express.json())

app.post("/signup",async function(req,res){
const zodvalidations = z.object({
    email : z.string().min(3).email(),
    name :z.string().min(3).max(30),
password: z.string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Must include uppercase letter")
  .regex(/[a-z]/, "Must include lowercase letter")
  .regex(/[0-9]/, "Must include number")
  .regex(/[!@#$%^&*]/, "Must include special character")})

  const safeparse = zodvalidations.safeParse(req.body)

  if(!safeparse.success) {
    res.json({
        message : "Incorrect Format",
        error : safeparse.error
    })
    return
  }

 const email = req.body.email;
 const password = req.body.password;
 const name = req.body.name;

 
const passworhashed = await bcrypt.hash(password , 5)

await UserModel.create({
    email: email,
    password : passworhashed,
    name:name
 });
 res.json({
    message: "You signed up sucessfully"
 })
})

app.post("/signin", async function(req,res){
    const email = req.body.email;
    const password = req.body.password;

   const  user =  await UserModel.findOne({
        email:email,
    });

    if (!user) {
    return res.status(403).json({
        message: "Invalid email or password"
    });
}
const passwordmatch = await bcrypt.compare(password , user.password)
    if(passwordmatch){
        const token = JWT.sign({
            id : user._id.toString(),
         },secret)

         res.json({
            message: token
         })
         }else{
            res.status(403).json({
                message : "token invaild"
            })
    }
     

})

app.post("/todo",auth, async function(req,res){
const userid = req.userid;
const title = req.body.title;
const done = req.body.done
await TodoModel.create({ 
    userid,
    title ,
    done 
})
res.json({
        message : "todo created"
    })
});  

app.get("/todos", auth ,async function(req,res){
   const userid = req.userid ;
    const todo = await TodoModel.find({
        userid
    }) 
    res.json({
        message: todo
    })
})

app.listen(3000);