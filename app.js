import express  from 'express'
import { config } from 'dotenv'
import cors from "cors"
import { sendEmail } from './utils/sendEmail.js';

const app=express();
const router = express.Router();

config({path:"./config.env"})

app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:["POST"],
    credentials:true
}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

router.post("/send/mail",async(req,resp)=>{
 const {name,email,message}=req.body;
 if(!name || !email ||!message){
    return resp.status(400).json({
        success:false,
        message:"Please provide all details"
    });

 }
 try{
    await sendEmail({
        email:"ROHIT.SI24@outlook.com",
        subject:"GYM WEBSITE CONTACT",
        message,
        userEmail:email,
    });
    resp.status(200).json({
        success:true,
        message:"Message Sent SUCCESSFULLY"
    });

  }catch(error){
 resp.status(500).json({
    success:false,
     message:"internal server error"
  
  })
}
});

app.use(router);

app.listen(process.env.PORT,()=>{
    console.log(`Server is Listening at port ${process.env.PORT}`)

})