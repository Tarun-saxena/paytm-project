import  mongoose from "mongoose";

const dbUrl = process.env.DATABASE_URL;
console.log(dbUrl);

mongoose
  .connect(dbUrl)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Could not connect to DB", err));

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    minlength: 3,
    maxlength: 30,
  },
  password: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
});

const accountSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
        
    },
    balance:{
        type:Number,
        required:true
    }

});

const User = mongoose.model("User", userSchema);
const Account=mongoose.model("Account",accountSchema);

export  {User ,Account};