import express from "express";
import "dotenv/config";
import userRouter from "./routes/user.js";
import cors from "cors";
import accountRouter from "./routes/account.js"


const app=express();
app.use(cors());
app.use(express.json());


app.use("/api/v1/user",userRouter);
app.use("/api/v1/account",accountRouter);

const port=process.env.PORT;

app.listen(port,()=>{
     console.log(`http-server running on ${port}`)
});



