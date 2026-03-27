import express from "express"
import {sign} from 'jsonwebtoken'
import cookieParser  from 'cookie-parser'
import { auth } from "./middleware/auth";
import cors from "cors"
const app = express();
const PORT = 3001;
const JWTSECRET = "ijbdsjfgsu"

app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}))

// app.post('/signin',(req,res)=>{
//     const data = req.body;
//     const token = sign(data,JWTSECRET);
//     res.cookie('token',token);
//     res.json({success:true,token});
// })

app.post('/signup',(req,res)=>{
    try{
        const data = req.body;
        console.log(data.username)
        const token = sign({id:data.username},JWTSECRET);
        console.log(token)
        // res.json("ok")
        res.cookie('token',token).status(200).json({success:true,token});
    }catch(err){
        res.status(500).json({success:false,err});
    }
})


app.get('/user',auth,(req,res)=>{
    // const data = req;
    // console.log(req)

    res.status(200).json({msg:"ok"})
    console.log("okkkkkk")
})

app.listen(PORT,()=>{
    console.log("server is listen on port "+PORT)
})

echo "# cookies" >> README.md
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin git@github.com:harshal050/cookies.git
git push -u origin main