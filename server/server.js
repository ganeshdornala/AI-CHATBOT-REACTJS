import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app=express();
app.use(cors());
app.use(express.json());

const client=new OpenAI({apiKey: process.env.OPENAI_API_KEY});

app.get("/api/health",(req,res)=>res.json({ok:true}));

app.post("/api/chat",async(req,res)=>{
    try{
        const{
            model="gpt-4.1-mini",
            messages=[]
        }=req.body||{};
        const response=await client.responses.create({
            model,
            input:messages.map(({role,content})=>({role,content})),
        });
        const text=response.output_text??"(no output_text)";
        res.json({text});
    }catch(err){
        console.error(err);
        res.status(500).json({error:err?.message||"Unknown error"});
    }
});

const PORT=process.env.PORT||3001;
app.listen(PORT,()=>console.log(`API ready on http://localhost:${PORT}`));